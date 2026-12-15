import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
  Tag,
  X,
} from "lucide-react";
import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { usePersona } from "../../context/PersonaContext";
import { useReferral } from "../../context/ReferralContext";
import { portfolioData } from "../../data/portfolioData";
import { appendReferralToWhatsApp } from "../../utils/referral";
import { SectionEyebrow } from "../ui/SectionEyebrow";
import { WhatsAppIcon } from "../ui/SocialIcons";

type ContactViewKey = "showcase" | "technical";
type FormStatus = "idle" | "submitting" | "success" | "error";

export default function ContactSection() {
  const { view } = usePersona();
  const {
    referralCode,
    referralDiscountPercent,
    applyReferralCode,
    clearReferralCode,
  } = useReferral();
  const contactKey: ContactViewKey =
    view === "VIEW_SHOWCASE" ? "showcase" : "technical";
  const isShowcase = contactKey === "showcase";
  const activeReferralCode = isShowcase ? referralCode : null;
  const activeContact = portfolioData.contact[contactKey];

  const [isCopied, setIsCopied] = useState(false);
  const [isReferralInputOpen, setIsReferralInputOpen] = useState(false);
  const [referralDraft, setReferralDraft] = useState("");
  const [referralInputError, setReferralInputError] = useState("");
  const [selection, setSelection] = useState<{
    key: ContactViewKey;
    intent: string;
  }>({
    key: contactKey,
    intent: activeContact.defaultIntent,
  });
  const selectedIntent =
    selection.key === contactKey
      ? selection.intent
      : activeContact.defaultIntent;
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fallbackMailtoUrl, setFallbackMailtoUrl] = useState("");

  const phoneNumber = portfolioData.identity.phone;
  const cleanWhatsAppNumber = phoneNumber.replace(/\D/g, ""); // "201094005690"
  const whatsappUrl = `https://wa.me/${cleanWhatsAppNumber}?text=${encodeURIComponent(
    appendReferralToWhatsApp(activeContact.whatsappGreeting, activeReferralCode),
  )}`;

  const handleApplyReferral = () => {
    const saved = applyReferralCode(referralDraft);
    if (!saved) {
      setReferralInputError(
        "That referral code isn't recognized. Double-check the code you received.",
      );
      return;
    }
    setReferralDraft("");
    setReferralInputError("");
    setIsReferralInputOpen(false);
  };

  const handleReferralKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleApplyReferral();
    } else if (event.key === "Escape") {
      event.preventDefault();
      setIsReferralInputOpen(false);
      setReferralInputError("");
    }
  };

  const copyEmail = () => {
    void navigator.clipboard
      .writeText(portfolioData.identity.email)
      .then(() => {
        setIsCopied(true);
        window.setTimeout(() => setIsCopied(false), 2000);
      });
  };

  const buildMailtoUrl = (formData: FormData) => {
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const referralLine = activeReferralCode
      ? `\nReferral code: ${activeReferralCode}`
      : "";
    const subject = encodeURIComponent(
      `[${selectedIntent}] Inquiry from ${name || "Portfolio Visitor"}`,
    );
    const body = encodeURIComponent(
      `Hi Yousif,\n\n${message}\n\n---\nSender: ${name}\nEmail: ${email}\nTopic: ${selectedIntent}${referralLine}`,
    );

    return `mailto:${portfolioData.identity.email}?subject=${subject}&body=${body}`;
  };

  const handleSendMessage = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    setFallbackMailtoUrl("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    // Append metadata
    formData.append("topic", selectedIntent);

    const accessKey =
      (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim() ??
      "";

    if (!accessKey) {
      setStatus("error");
      setErrorMessage(
        "Direct form delivery is temporarily unavailable. You can retry or reach out directly using one of the options below.",
      );
      setFallbackMailtoUrl(buildMailtoUrl(formData));
      return;
    }

    formData.append("access_key", accessKey);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Non-OK response");
      }

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (data.success) {
        setStatus("success");
        setErrorMessage("");
        setFallbackMailtoUrl("");
        form.reset();
      } else {
        setStatus("error");
        setErrorMessage(
          data.message ||
            "Your message couldn't be delivered right now. Please retry or use one of the direct contact options below.",
        );
        setFallbackMailtoUrl(buildMailtoUrl(formData));
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "We couldn't reach the delivery service. Your message is still here — retry or use a direct option below.",
      );
      setFallbackMailtoUrl(buildMailtoUrl(formData));
    }
  };

  return (
    <section
      className="relative mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 sm:pb-20 sm:pt-6 md:px-10 md:pb-24 md:pt-8"
      id="contact"
    >
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="h-[300px] w-[300px] rounded-full dark:bg-accent/5 blur-2xl sm:h-[420px] sm:w-[650px] sm:blur-[140px]" />
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-surface/70 p-5 sm:rounded-3xl sm:p-8 sm:backdrop-blur-xl md:p-12 lg:rounded-[2.5rem] lg:p-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          {/* Left Column: Direct Channels & Verified Logistics */}
          <div className="flex flex-col justify-between">
            <div>
              <SectionEyebrow>Start a conversation</SectionEyebrow>

              <h2 className="mt-2 text-2xl font-bold tracking-tight text-text-base sm:mt-2.5 sm:text-4xl md:text-5xl">
                {activeContact.headline}
              </h2>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-text-muted sm:mt-5 sm:text-base">
                {activeContact.description}
              </p>

              {/* Status & Logistics Details */}
              <div className="mt-6 flex flex-col gap-2.5 text-xs text-text-muted sm:mt-8 sm:gap-3">
                <div className="flex items-center gap-2.5">
                  <Clock size={15} className="shrink-0 text-accent" />
                  <span>
                    Response time:{" "}
                    <strong className="text-text-base font-semibold">
                      within 24 hours
                    </strong>
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <MapPin size={15} className="shrink-0 text-accent" />
                  <span>Cairo (UTC+2) · Remote worldwide</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone size={15} className="shrink-0 text-accent" />
                  <a
                    href={`tel:${phoneNumber}`}
                    className="transition-colors hover:text-text-base"
                  >
                    {phoneNumber}
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Connect Actions: Copy Email, Call/WhatsApp, LinkedIn */}
            <div className="mt-8 flex flex-col gap-2.5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              {/* Primary Copy Email Button */}
              <button
                type="button"
                onClick={copyEmail}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-accent-contrast dark:shadow-[0_0_24px_rgba(217,184,255,0.25)] transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:w-auto sm:px-5 sm:py-3 sm:text-sm"
              >
                {isCopied ? <Check size={16} /> : <Copy size={16} />}
                <span>{isCopied ? "Email Copied!" : "Copy Email Address"}</span>
              </button>

              {/* Phone Direct Dial Button */}
              <a
                href={`tel:${phoneNumber}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface-elevated/70 px-4 py-2.5 text-xs font-medium text-text-base transition-colors hover:border-accent hover:text-accent sm:w-auto sm:px-5 sm:py-3 sm:text-sm"
              >
                <Phone size={15} />
                <span>Call Directly</span>
              </a>

              {/* WhatsApp Direct Chat Button */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface-elevated/70 px-4 py-2.5 text-xs font-medium text-text-base transition-colors hover:border-accent hover:text-accent sm:w-auto sm:px-5 sm:py-3 sm:text-sm"
              >
                <WhatsAppIcon className="h-4 w-4 text-accent transition-transform duration-200" />
                <span>WhatsApp</span>
                <ArrowUpRight
                  size={14}
                  className="text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </a>
            </div>
          </div>

          {/* Right Column: Locked Frame Dispatcher Container */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative flex min-h-[520px] flex-col justify-center rounded-2xl border border-border/90 bg-surface-elevated/40 p-4 sm:backdrop-blur-md sm:min-h-[550px] sm:rounded-3xl sm:p-6 md:p-8"
          >
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="my-auto flex h-full w-full flex-1 flex-col items-center justify-center p-4 text-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent">
                    <CheckCircle2 size={28} />
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-text-base">
                    Message Dispatched!
                  </h3>

                  <p className="mt-2 max-w-sm text-xs leading-relaxed text-text-muted sm:text-sm">
                    Thank you for reaching out. Your note has been delivered
                    directly to my inbox and I will respond within 24 hours.
                  </p>

                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-text-base transition-colors hover:border-accent hover:text-accent cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </motion.div>
              ) : (
                <form
                  ref={formRef}
                  key="contact-form"
                  className="grid gap-4 sm:gap-5"
                  onSubmit={handleSendMessage}
                >
                  {/* Web3Forms zero-friction honeypot */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    tabIndex={-1}
                    aria-hidden="true"
                    autoComplete="off"
                  />
                  {activeReferralCode && (
                    <input
                      type="hidden"
                      name="referral_code"
                      value={activeReferralCode}
                    />
                  )}
                  {/* Intent Filter Chips */}
                  <div>
                    <span id="inquiry-topic" className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted sm:text-xs sm:tracking-[0.2em]">
                      I&apos;m inquiring about
                    </span>
                    <div role="group" aria-labelledby="inquiry-topic" className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
                      {activeContact.intentTags.map((tag) => {
                        const isSelected = selectedIntent === tag;
                        return (
                          <button
                            key={tag}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() =>
                              setSelection({ key: contactKey, intent: tag })
                            }
                            className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors sm:px-3.5 sm:py-1.5 sm:text-xs ${
                              isSelected
                                ? "border-accent bg-accent text-accent-contrast shadow-sm"
                                : "border-border/80 bg-surface text-text-muted hover:border-border hover:text-text-base"
                            }`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email Fields */}
                  <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                    <label className="grid gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted sm:gap-2 sm:text-xs sm:tracking-[0.16em]">
                      Your Name
                      <input
                        name="name"
                        required
                        placeholder="Jane Doe"
                        className="w-full rounded-xl border border-border/80 bg-canvas/80 px-3.5 py-2.5 font-sans text-xs text-text-base placeholder:font-normal placeholder:tracking-normal placeholder:text-text-muted/40 outline-none transition-colors focus:border-accent focus:bg-canvas focus:ring-1 focus:ring-accent/40 sm:px-4 sm:py-3 sm:text-sm"
                      />
                    </label>

                    <label className="grid gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted sm:gap-2 sm:text-xs sm:tracking-[0.16em]">
                      Your Email
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="jane@company.com"
                        className="w-full rounded-xl border border-border/80 bg-canvas/80 px-3.5 py-2.5 font-sans text-xs text-text-base placeholder:font-normal placeholder:tracking-normal placeholder:text-text-muted/40 outline-none transition-colors focus:border-accent focus:bg-canvas focus:ring-1 focus:ring-accent/40 sm:px-4 sm:py-3 sm:text-sm"
                      />
                    </label>
                  </div>

                  {/* Message Field */}
                  <label className="grid gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted sm:gap-2 sm:text-xs sm:tracking-[0.16em]">
                    {activeContact.messageLabel}
                    <textarea
                      name="message"
                      required
                      rows={4}
                      placeholder={activeContact.messagePlaceholder}
                      className="w-full resize-none rounded-xl border border-border/80 bg-canvas/80 p-3 font-sans text-xs text-text-base placeholder:font-normal placeholder:tracking-normal placeholder:text-text-muted/40 outline-none transition-colors focus:border-accent focus:bg-canvas focus:ring-1 focus:ring-accent/40 sm:p-4 sm:text-sm"
                    />
                  </label>

                  {/* Client-View Referral Code Fallback / Applied Indicator */}
                  {isShowcase && (
                    <div className="text-xs">
                      {activeReferralCode && referralDiscountPercent !== null ? (
                        <div className="flex items-center justify-between gap-2 py-0.5">
                          <span className="inline-flex min-w-0 items-center gap-1.5 text-text-muted">
                            <Tag
                              size={12}
                              className="shrink-0 text-accent"
                              aria-hidden="true"
                            />
                            <strong className="font-mono font-semibold text-accent">
                              {activeReferralCode}
                            </strong>
                            <span aria-hidden="true">·</span>
                            <span>{referralDiscountPercent}% off</span>
                          </span>
                          <button
                            type="button"
                            onClick={clearReferralCode}
                            aria-label="Remove referral code"
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-surface-elevated hover:text-text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                          >
                            <X size={13} aria-hidden="true" />
                          </button>
                        </div>
                      ) : isReferralInputOpen ? (
                        <div className="grid gap-1.5">
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={referralDraft}
                              onChange={(event) => {
                                setReferralDraft(event.target.value);
                                if (referralInputError) {
                                  setReferralInputError("");
                                }
                              }}
                              onKeyDown={handleReferralKeyDown}
                              maxLength={20}
                              placeholder="Enter referral code"
                              aria-label="Referral code"
                              className="min-w-0 flex-1 rounded-xl border border-border/80 bg-canvas/80 px-3 py-2 font-mono text-xs uppercase text-text-base placeholder:font-sans placeholder:normal-case placeholder:text-text-muted/50 outline-none transition-colors focus:border-accent focus:bg-canvas focus:ring-1 focus:ring-accent/40"
                            />
                            <button
                              type="button"
                              onClick={handleApplyReferral}
                              className="rounded-xl border border-accent/40 bg-accent/10 px-3 py-2 text-xs font-semibold text-accent transition-colors hover:border-accent hover:bg-accent hover:text-accent-contrast focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                            >
                              Apply
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setIsReferralInputOpen(false);
                                setReferralDraft("");
                                setReferralInputError("");
                              }}
                              aria-label="Close referral code input"
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-surface text-text-muted transition-colors hover:border-border hover:text-text-base cursor-pointer"
                            >
                              <X size={14} aria-hidden="true" />
                            </button>
                          </div>
                          {referralInputError && (
                            <p className="text-[11px] text-red-500 dark:text-red-400">
                              {referralInputError}
                            </p>
                          )}
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setIsReferralInputOpen(true)}
                          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-text-muted transition-colors hover:text-accent focus:outline-none focus-visible:underline cursor-pointer"
                        >
                          <Tag size={12} aria-hidden="true" />
                          <span>Have a referral code?</span>
                        </button>
                      )}
                    </div>
                  )}

                  {/* Honest Inline Error Banner */}
                  {status === "error" && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-500/40 bg-red-500/10 p-3.5 text-xs text-text-base sm:p-4"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle
                          size={16}
                          className="mt-0.5 shrink-0 text-red-500 dark:text-red-400"
                          aria-hidden="true"
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-text-base">
                            Couldn&apos;t send message
                          </p>
                          <p className="mt-1 leading-relaxed text-text-muted">
                            {errorMessage}
                          </p>
                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => formRef.current?.requestSubmit()}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[11px] font-semibold text-text-base transition-colors hover:border-accent hover:text-accent cursor-pointer"
                            >
                              <RotateCcw size={12} aria-hidden="true" />
                              <span>Retry</span>
                            </button>
                            <button
                              type="button"
                              onClick={copyEmail}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[11px] font-medium text-text-base transition-colors hover:border-accent hover:text-accent cursor-pointer"
                            >
                              {isCopied ? (
                                <Check size={12} aria-hidden="true" />
                              ) : (
                                <Copy size={12} aria-hidden="true" />
                              )}
                              <span>
                                {isCopied ? "Email Copied!" : "Copy Email"}
                              </span>
                            </button>
                            <a
                              href={whatsappUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[11px] font-medium text-text-base transition-colors hover:border-accent hover:text-accent"
                            >
                              <WhatsAppIcon className="h-3 w-3 text-accent" />
                              <span>WhatsApp</span>
                            </a>
                            {fallbackMailtoUrl && (
                              <a
                                href={fallbackMailtoUrl}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[11px] font-medium text-text-base transition-colors hover:border-accent hover:text-accent"
                              >
                                <Mail size={12} aria-hidden="true" />
                                <span>Open Email Client</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent py-3 text-xs font-semibold text-accent-contrast dark:shadow-[0_0_24px_rgba(217,184,255,0.3)] transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-70 sm:py-3.5 sm:text-sm cursor-pointer"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send
                          size={14}
                          className="transition-transform group-hover:translate-x-1 sm:size-[15px]"
                        />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[10px] text-text-muted sm:text-[11px]">
                    Direct inbox dispatch. No spam, immediate confirmation.
                  </p>
                </form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
