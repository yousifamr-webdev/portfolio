import { AnimatePresence, motion, type Variants } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Images,
  RotateCcw,
  X,
  ZoomIn,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "../../context/LanguageContext";
import { getHomepageUiCopy } from "../../data/uiCopy";

interface ProjectGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectTitle: string;
  images: string[];
  initialIndex?: number;
}

interface TransformState {
  scale: number;
  x: number;
  y: number;
}

const MIN_SCALE = 1;
const MAX_SCALE = 5;
const DOUBLE_TAP_SCALE = 2.5;
const DEFAULT_TRANSFORM: TransformState = { scale: 1, x: 0, y: 0 };

const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
    scale: 0.97,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.28,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
    scale: 0.97,
    transition: { duration: 0.2, ease: "easeIn" },
  }),
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function ProjectGalleryModal({
  isOpen,
  onClose,
  projectTitle,
  images,
  initialIndex = 0,
}: ProjectGalleryModalProps) {
  const { language } = useLanguage();
  const copy = getHomepageUiCopy(language).galleryModal;
  const [[currentIndex, direction], setPage] = useState([initialIndex, 0]);
  const [transform, setTransformState] =
    useState<TransformState>(DEFAULT_TRANSFORM);
  const [isInteracting, setIsInteracting] = useState(false);
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 });
  const [imgNaturalSize, setImgNaturalSize] = useState({
    width: 0,
    height: 0,
  });

  const stageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const imgNaturalSizeRef = useRef({ width: 0, height: 0 });
  const transformRef = useRef<TransformState>(DEFAULT_TRANSFORM);
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchStateRef = useRef<{
    lastDist: number;
    lastMidX: number;
    lastMidY: number;
  } | null>(null);
  const singlePointerRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    startTime: number;
    movedDist: number;
    startedOnImage: boolean;
    mode: "pan" | "swipe" | "idle";
  } | null>(null);
  const lastTapRef = useRef<{ time: number; x: number; y: number }>({
    time: 0,
    x: 0,
    y: 0,
  });
  const suppressBackdropClickRef = useRef(false);
  const wasPinchingRef = useRef(false);

  const commitTransform = useCallback((next: TransformState) => {
    transformRef.current = next;
    setTransformState(next);
  }, []);

  const resetZoom = useCallback(() => {
    commitTransform(DEFAULT_TRANSFORM);
  }, [commitTransform]);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setPage([initialIndex, 0]);
      setSwipeOffset(0);
      resetZoom();
    }
  }, [isOpen, initialIndex, resetZoom]);

  const updateNaturalSize = useCallback((width: number, height: number) => {
    if (
      imgNaturalSizeRef.current.width === width &&
      imgNaturalSizeRef.current.height === height
    ) {
      return;
    }
    imgNaturalSizeRef.current = { width, height };
    setImgNaturalSize({ width, height });
  }, []);

  const setImgNode = useCallback(
    (node: HTMLImageElement | null) => {
      imgRef.current = node;
      if (node && node.complete && node.naturalWidth > 0) {
        updateNaturalSize(node.naturalWidth, node.naturalHeight);
      }
    },
    [updateNaturalSize],
  );

  // Reset swipe offset & sync cached natural size on slide change
  useEffect(() => {
    setSwipeOffset(0);
    const node = imgRef.current;
    if (node && node.complete && node.naturalWidth > 0) {
      updateNaturalSize(node.naturalWidth, node.naturalHeight);
    } else {
      updateNaturalSize(0, 0);
    }
  }, [currentIndex, isOpen, updateNaturalSize]);

  // Observe central display stage size for accurate pan bounds
  useEffect(() => {
    if (!isOpen) return;
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const updateSize = () => {
      const rect = stageEl.getBoundingClientRect();
      setStageSize({ width: rect.width, height: rect.height });
    };

    updateSize();
    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(updateSize);
    observer.observe(stageEl);
    return () => observer.disconnect();
  }, [isOpen]);

  // Lock body scroll when gallery is active
  useEffect(() => {
    if (!isOpen) return;
    const originalStyle = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, [isOpen]);

  const getVisualImageSize = useCallback(() => {
    const stageW = stageSize.width;
    const stageH = stageSize.height;
    if (!stageW || !stageH) return { width: 0, height: 0 };

    let naturalW = imgNaturalSize.width;
    let naturalH = imgNaturalSize.height;
    if (!naturalW || !naturalH) {
      naturalW = imgRef.current?.offsetWidth ?? 0;
      naturalH = imgRef.current?.offsetHeight ?? 0;
    }
    if (!naturalW || !naturalH) return { width: 0, height: 0 };

    const fitRatio = Math.min(1, stageW / naturalW, stageH / naturalH);
    return {
      width: naturalW * fitRatio,
      height: naturalH * fitRatio,
    };
  }, [
    stageSize.width,
    stageSize.height,
    imgNaturalSize.width,
    imgNaturalSize.height,
  ]);

  const clampPan = useCallback(
    (x: number, y: number, scale: number) => {
      if (scale <= MIN_SCALE) return { x: 0, y: 0 };
      const { width: visW, height: visH } = getVisualImageSize();
      if (!visW || !visH || !stageSize.width || !stageSize.height) {
        return { x, y };
      }
      const maxX = Math.max(0, (visW * scale - stageSize.width) / 2);
      const maxY = Math.max(0, (visH * scale - stageSize.height) / 2);
      return {
        x: clamp(x, -maxX, maxX),
        y: clamp(y, -maxY, maxY),
      };
    },
    [getVisualImageSize, stageSize.width, stageSize.height],
  );

  // Re-clamp pan whenever stage dimensions change (e.g. native device rotation)
  useEffect(() => {
    const current = transformRef.current;
    if (current.scale <= MIN_SCALE) return;
    const clamped = clampPan(current.x, current.y, current.scale);
    if (clamped.x !== current.x || clamped.y !== current.y) {
      commitTransform({ scale: current.scale, x: clamped.x, y: clamped.y });
    }
  }, [clampPan, commitTransform]);

  const zoomAtPoint = useCallback(
    (nextScaleRaw: number, clientX?: number, clientY?: number) => {
      const nextScale = clamp(nextScaleRaw, MIN_SCALE, MAX_SCALE);
      if (nextScale <= MIN_SCALE + 0.005) {
        commitTransform(DEFAULT_TRANSFORM);
        return;
      }

      const prev = transformRef.current;
      const stageEl = stageRef.current;
      let nextX = prev.x;
      let nextY = prev.y;

      if (stageEl && clientX !== undefined && clientY !== undefined) {
        const rect = stageEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = clientX - centerX;
        const dy = clientY - centerY;
        const ratio = nextScale / prev.scale;
        nextX = dx - ratio * (dx - prev.x);
        nextY = dy - ratio * (dy - prev.y);
      } else {
        const ratio = nextScale / prev.scale;
        nextX = prev.x * ratio;
        nextY = prev.y * ratio;
      }

      const clamped = clampPan(nextX, nextY, nextScale);
      commitTransform({ scale: nextScale, x: clamped.x, y: clamped.y });
    },
    [clampPan, commitTransform],
  );

  const paginate = useCallback(
    (newDirection: number) => {
      resetZoom();
      setSwipeOffset(0);
      setPage(([prev]) => {
        const next = prev + newDirection;
        if (next < 0) return [images.length - 1, newDirection];
        if (next >= images.length) return [0, newDirection];
        return [next, newDirection];
      });
    },
    [images.length, resetZoom],
  );

  const goToIndex = useCallback(
    (index: number) => {
      if (index === currentIndex) return;
      resetZoom();
      setSwipeOffset(0);
      setPage([index, index > currentIndex ? 1 : -1]);
    },
    [currentIndex, resetZoom],
  );

  // Keyboard navigation & zoom shortcuts
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        paginate(-1);
      } else if (e.key === "ArrowRight") {
        paginate(1);
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        zoomAtPoint(transformRef.current.scale + 0.5);
      } else if (e.key === "-" || e.key === "_") {
        e.preventDefault();
        zoomAtPoint(transformRef.current.scale - 0.5);
      } else if (e.key === "0") {
        e.preventDefault();
        resetZoom();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, paginate, zoomAtPoint, resetZoom]);

  // Direct mouse-wheel & trackpad pinch zoom anchored at cursor
  useEffect(() => {
    if (!isOpen) return;
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 16;
      else if (e.deltaMode === 2) delta *= 100;

      const sensitivity = e.ctrlKey ? 0.008 : 0.0025;
      const factor = Math.exp(-delta * sensitivity);
      const nextScale = transformRef.current.scale * factor;
      zoomAtPoint(nextScale, e.clientX, e.clientY);
    };

    stageEl.addEventListener("wheel", handleWheel, { passive: false });
    return () => stageEl.removeEventListener("wheel", handleWheel);
  }, [isOpen, zoomAtPoint]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture(e.pointerId);

    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 1) {
      suppressBackdropClickRef.current = false;
      wasPinchingRef.current = false;
      const startedOnImage =
        e.target === imgRef.current ||
        Boolean(imgRef.current && imgRef.current.contains(e.target as Node));

      const isZoomed = transformRef.current.scale > MIN_SCALE + 0.01;
      singlePointerRef.current = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        lastY: e.clientY,
        startTime: performance.now(),
        movedDist: 0,
        startedOnImage,
        mode: isZoomed
          ? "pan"
          : startedOnImage && images.length > 1
            ? "swipe"
            : "idle",
      };
      setIsInteracting(true);
    } else if (pointersRef.current.size === 2) {
      wasPinchingRef.current = true;
      suppressBackdropClickRef.current = true;
      singlePointerRef.current = null;
      setSwipeOffset(0);
      setIsInteracting(true);

      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      pinchStateRef.current = {
        lastDist: Math.max(dist, 1),
        lastMidX: (pts[0].x + pts[1].x) / 2,
        lastMidY: (pts[0].y + pts[1].y) / 2,
      };
    }
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2 && pinchStateRef.current) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.max(
        Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y),
        1,
      );
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;

      const { lastDist, lastMidX, lastMidY } = pinchStateRef.current;
      const prev = transformRef.current;
      const nextScale = clamp(
        prev.scale * (dist / lastDist),
        MIN_SCALE,
        MAX_SCALE,
      );

      // Apply two-finger pan delta first, then anchor zoom at new midpoint
      const pannedX = prev.x + (midX - lastMidX);
      const pannedY = prev.y + (midY - lastMidY);

      const stageEl = stageRef.current;
      let nextX = pannedX;
      let nextY = pannedY;
      if (stageEl) {
        const rect = stageEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = midX - centerX;
        const dy = midY - centerY;
        const ratio = nextScale / prev.scale;
        nextX = dx - ratio * (dx - pannedX);
        nextY = dy - ratio * (dy - pannedY);
      }

      const clamped = clampPan(nextX, nextY, nextScale);
      commitTransform({
        scale: nextScale,
        x: nextScale <= MIN_SCALE + 0.005 ? 0 : clamped.x,
        y: nextScale <= MIN_SCALE + 0.005 ? 0 : clamped.y,
      });

      pinchStateRef.current = {
        lastDist: dist,
        lastMidX: midX,
        lastMidY: midY,
      };
      return;
    }

    const single = singlePointerRef.current;
    if (!single || single.pointerId !== e.pointerId) return;

    const dx = e.clientX - single.lastX;
    const dy = e.clientY - single.lastY;
    single.movedDist += Math.hypot(dx, dy);
    single.lastX = e.clientX;
    single.lastY = e.clientY;

    if (single.movedDist >= 6) {
      suppressBackdropClickRef.current = true;
    }

    if (single.mode === "pan") {
      const prev = transformRef.current;
      const clamped = clampPan(prev.x + dx, prev.y + dy, prev.scale);
      commitTransform({ scale: prev.scale, x: clamped.x, y: clamped.y });
    } else if (single.mode === "swipe") {
      const totalDx = e.clientX - single.startX;
      if (Math.abs(totalDx) > 6) {
        setSwipeOffset(totalDx);
      }
    }
  };

  const finishPointer = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    pointersRef.current.delete(e.pointerId);

    if (pointersRef.current.size < 2) {
      pinchStateRef.current = null;
    }

    const single = singlePointerRef.current;
    if (single && single.pointerId === e.pointerId) {
      if (single.mode === "swipe") {
        const totalDx = e.clientX - single.startX;
        const elapsed = Math.max(performance.now() - single.startTime, 1);
        const velocityX = (totalDx / elapsed) * 1000;
        if (totalDx < -50 || velocityX < -300) {
          paginate(1);
        } else if (totalDx > 50 || velocityX > 300) {
          paginate(-1);
        } else {
          setSwipeOffset(0);
        }
      }

      // Tap / click detection (no drag & no pinch)
      if (single.movedDist < 6 && !wasPinchingRef.current) {
        if (single.startedOnImage) {
          suppressBackdropClickRef.current = true;
          const now = performance.now();
          const lastTap = lastTapRef.current;
          const tapDist = Math.hypot(
            e.clientX - lastTap.x,
            e.clientY - lastTap.y,
          );
          if (now - lastTap.time < 280 && tapDist < 32) {
            // Double-tap / double-click toggles 1x <-> 2.5x at tap point
            lastTapRef.current = { time: 0, x: 0, y: 0 };
            if (transformRef.current.scale > MIN_SCALE + 0.05) {
              resetZoom();
            } else {
              zoomAtPoint(DOUBLE_TAP_SCALE, e.clientX, e.clientY);
            }
          } else {
            lastTapRef.current = {
              time: now,
              x: e.clientX,
              y: e.clientY,
            };
          }
        }
      }

      singlePointerRef.current = null;
    }

    if (pointersRef.current.size === 0) {
      setIsInteracting(false);
    }
  };

  if (!isOpen || images.length === 0 || typeof document === "undefined") {
    return null;
  }

  const isZoomed = transform.scale > MIN_SCALE + 0.01;
  const zoomPercent = Math.round(transform.scale * 100);
  const sliderProgress =
    ((transform.scale - MIN_SCALE) / (MAX_SCALE - MIN_SCALE)) * 100;

  const imageConstraintStyle = {
    maxWidth: stageSize.width ? `${stageSize.width}px` : "100%",
    maxHeight: stageSize.height ? `${stageSize.height}px` : "100%",
  };

  return createPortal(
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={copy.dialogAriaLabel(projectTitle)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{ backgroundColor: "var(--bg-canvas-backdrop)" }}
        onClick={() => {
          if (suppressBackdropClickRef.current) {
            suppressBackdropClickRef.current = false;
            return;
          }
          onClose();
        }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-between gap-2 py-3 px-0 backdrop-blur-md sm:gap-3 sm:p-6 md:p-8 cursor-default"
      >
        {/* Top Header Bar */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex w-full max-w-6xl shrink-0 items-center justify-between gap-2 px-4 sm:px-0 cursor-default"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold tracking-tight sm:text-base flex h-10 w-full px-4 items-center justify-center rounded-3xl border border-border bg-surface text-text-base shadow-md gap-2">
                <Images size={13} className="text-accent" />
                {projectTitle}
              </h3>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.closeAriaLabel}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text-base shadow-md transition-colors hover:border-accent hover:bg-surface-elevated cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Central Display Stage */}
        <div className="relative flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center overflow-hidden px-2 sm:px-0">
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishPointer}
            onPointerCancel={finishPointer}
            className={`relative flex h-full w-full items-center justify-center overflow-hidden touch-none select-none ${
              isZoomed
                ? isInteracting
                  ? "cursor-grabbing"
                  : "cursor-grab"
                : "cursor-default"
            }`}
          >
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="flex h-full w-full items-center justify-center"
              >
                <div
                  style={{
                    transform: `translate3d(${swipeOffset}px, 0, 0)`,
                    transition: isInteracting
                      ? "none"
                      : "transform 220ms cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  className="flex h-full w-full items-center justify-center"
                >
                  <div
                    style={{
                      transform: `translate3d(${transform.x}px, ${transform.y}px, 0) scale(${transform.scale})`,
                      transition: isInteracting
                        ? "none"
                        : "transform 220ms cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                    className="flex items-center justify-center will-change-transform"
                  >
                    <img
                      ref={setImgNode}
                      src={images[currentIndex]}
                      alt={copy.screenshotAlt(projectTitle, currentIndex + 1)}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      onLoad={(e) => {
                        const target = e.currentTarget;
                        updateNaturalSize(
                          target.naturalWidth,
                          target.naturalHeight,
                        );
                      }}
                      style={imageConstraintStyle}
                      className="h-auto w-auto select-none rounded-xl border border-border object-contain shadow-2xl sm:rounded-2xl"
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Floating Zoom Slider HUD */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="z-20 flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5 shadow-lg cursor-default"
        >
          <ZoomIn
            size={15}
            className="shrink-0 text-accent"
            aria-hidden="true"
          />
          <input
            type="range"
            dir="ltr"
            min={MIN_SCALE}
            max={MAX_SCALE}
            step={0.05}
            value={transform.scale}
            aria-label={copy.zoomLevelAriaLabel}
            onChange={(e) => {
              const nextScale = parseFloat(e.target.value);
              zoomAtPoint(nextScale);
            }}
            style={{
              background: `linear-gradient(to right, var(--accent) ${sliderProgress}%, var(--border-color) ${sliderProgress}%)`,
            }}
            className="gallery-zoom-slider w-28 sm:w-40"
          />
          <button
            type="button"
            onClick={resetZoom}
            disabled={!isZoomed}
            aria-label={
              isZoomed
                ? copy.resetZoomAriaLabel
                : copy.zoomAtAriaLabel(zoomPercent)
            }
            className={`inline-flex min-w-[3.75rem] items-center justify-center gap-1 rounded-full border px-2 py-0.5 font-mono text-xs transition-colors ${
              isZoomed
                ? "border-accent bg-surface-elevated text-accent hover:bg-accent hover:text-accent-contrast cursor-pointer"
                : "border-transparent text-text-muted cursor-default"
            }`}
          >
            <span>{zoomPercent}%</span>
            {isZoomed && <RotateCcw size={11} aria-hidden="true" />}
          </button>
        </div>

        {/* Bottom Thumbnail Strip & Navigation (Desktop) */}
        {images.length > 1 && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="hidden max-w-full shrink-0 items-center justify-center gap-3 sm:flex cursor-default"
          >
            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label={copy.previousImageAriaLabel}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-accent shadow-lg transition-[transform,border-color,background-color] hover:scale-105 hover:border-accent hover:bg-surface-elevated cursor-pointer"
            >
              <ChevronLeft size={20} className="rtl:rotate-180" />
            </button>

            <div className="flex min-w-0 gap-2 overflow-x-auto rounded-2xl border border-border bg-surface p-2 shadow-lg">
              {images.map((img, index) => {
                const isActive = index === currentIndex;
                return (
                  <button
                    key={img}
                    type="button"
                    aria-label={copy.viewScreenshotAriaLabel(
                      projectTitle,
                      index + 1,
                    )}
                    onClick={() => goToIndex(index)}
                    className={`relative aspect-[16/10] h-12 shrink-0 overflow-hidden rounded-lg border transition-[transform,opacity,border-color,ring-color] sm:h-14 cursor-pointer ${
                      isActive
                        ? "border-accent ring-2 ring-accent scale-105"
                        : "border-border opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={copy.thumbnailAlt(projectTitle, index + 1)}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label={copy.nextImageAriaLabel}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-accent shadow-lg transition-[transform,border-color,background-color] hover:scale-105 hover:border-accent hover:bg-surface-elevated cursor-pointer"
            >
              <ChevronRight size={20} className="rtl:rotate-180" />
            </button>
          </div>
        )}

        {/* Bottom Pagination Bar (Mobile) */}
        {images.length > 1 && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full shrink-0 items-center justify-between px-4 sm:hidden"
          >
            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label={copy.previousImageAriaLabel}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-accent shadow-md cursor-pointer"
            >
              <ChevronLeft size={20} className="rtl:rotate-180" />
            </button>
            <div
              className="flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-2 shadow-md"
              aria-label={copy.paginationAriaLabel}
            >
              {images.map((img, index) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => goToIndex(index)}
                  aria-label={copy.goToImageAriaLabel(index + 1)}
                  aria-current={index === currentIndex ? "true" : undefined}
                  className={`h-2 rounded-full transition-[width,background-color] cursor-pointer ${
                    index === currentIndex
                      ? "w-6 bg-accent"
                      : "w-2 bg-text-muted"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label={copy.nextImageAriaLabel}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-accent shadow-md cursor-pointer"
            >
              <ChevronRight size={20} className="rtl:rotate-180" />
            </button>
          </div>
        )}
      </motion.div>
    </AnimatePresence>,
    document.body,
  );
}
