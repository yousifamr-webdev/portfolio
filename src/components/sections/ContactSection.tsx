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
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { useLanguage, type Language } from "../../context/LanguageContext";
import { usePersona } from "../../context/PersonaContext";
import { useReferral } from "../../context/ReferralContext";
import { getPortfolioData } from "../../data/portfolioData";
import { getHomepageUiCopy } from "../../data/uiCopy";
import { appendReferralToWhatsApp } from "../../utils/referral";
import { SectionEyebrow } from "../ui/SectionEyebrow";
import { WhatsAppIcon } from "../ui/SocialIcons";

type ContactViewKey = "showcase" | "technical";
type FormStatus = "idle" | "submitting" | "success" | "error";

export default function ContactSection() {
  const { language } = useLanguage();
  const { view } = usePersona();
  const data = getPortfolioData(language);
  const copy = getHomepageUiCopy(language).contact;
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
  const activeContact = data.contact[contactKey];

  const [isCopied, setIsCopied] = useState(false);
  const [isReferralInputOpen, setIsReferralInputOpen] = useState(false);
  const [referralDraft, setReferralDraft] = useState("");
  const [referralInputError, setReferralInputError] = useState("");
  const [isValidatingReferral, setIsValidatingReferral] = useState(false);
  const [selection, setSelection] = useState<{
    key: ContactViewKey;
    language: Language;
    intent: string;
  }>({
    key: contactKey,
    language,
    intent: activeContact.defaultIntent,
  });
  const selectedIntent =
    selection.key === contactKey && selection.language === language
      ? selection.intent
      : activeContact.defaultIntent;

  useEffect(() => {
    const handleSelectIntent = (event: Event) => {
      const customEvent = event as CustomEvent<{ intent?: string }>;
      const nextIntent = customEvent.detail?.intent;
      if (!nextIntent) return;

      setSelection({
        key: contactKey,
        language,
        intent: nextIntent,
      });
    };

    window.addEventListener("select-contact-intent", handleSelectIntent);
    return () =>
      window.removeEventListener("select-contact-intent", handleSelectIntent);
  }, [contactKey, language]);
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fallbackMailtoUrl, setFallbackMailtoUrl] = useState("");

  const phoneNumber = data.identity.phone;
  const cleanWhatsAppNumber = phoneNumber.replace(/\D/g, ""); // "201094005690"
  const whatsappUrl = `https://wa.me/${cleanWhatsAppNumber}?text=${encodeURIComponent(
    appendReferralToWhatsApp(
      activeContact.whatsappGreeting,
      activeReferralCode,
      language,
    ),
  )}`;

  const handleApplyReferral = async () => {
    if (isValidatingReferral) return;
    setIsValidatingReferral(true);
    setReferralInputError("");

    try {
      const result = await applyReferralCode(referralDraft);
      if (!result.ok) {
        setReferralInputError(
          result.reason === "network"
            ? copy.referralNetworkError
            : copy.invalidReferralError,
        );
        return;
      }
      setReferralDraft("");
      setReferralInputError("");
      setIsReferralInputOpen(false);
    } finally {
      setIsValidatingReferral(false);
    }
  };

  const handleReferralKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      void handleApplyReferral();
    } else if (event.key === "Escape") {
      event.preventDefault();
      setIsReferralInputOpen(false);
      setReferralInputError("");
    }
  };

  const copyEmail = () => {
    void navigator.clipboard
      .writeText(data.identity.email)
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

    return `mailto:${data.identity.email}?subject=${subject}&body=${body}`;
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
      setErrorMessage(copy.errorUnavailable);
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

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (result.success) {
        setStatus("success");
        setErrorMessage("");
        setFallbackMailtoUrl("");
        form.reset();
      } else {
        setStatus("error");
        setErrorMessage(result.message || copy.errorDeliveryFailed);
        setFallbackMailtoUrl(buildMailtoUrl(formData));
      }
    } catch {
      setStatus("error");
      setErrorMessage(copy.errorNetwork);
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
              <SectionEyebrow>{copy.eyebrow}</SectionEyebrow>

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
                    {copy.responseTimeLabel}{" "}
                    <strong className="text-text-base font-semibold">
                      {copy.responseTimeValue}
                    </strong>
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <MapPin size={15} className="shrink-0 text-accent" />
                  <span>{copy.locationLine}</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone size={15} className="shrink-0 text-accent" />
                  <a
                    dir="ltr"
                    href={`tel:${phoneNumber}`}
                    className="transition-colors hover:text-text-base"
                  >
                    {phoneNumber}
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Connect Actions: WhatsApp primary for Client/Curious, Copy Email primary for Recruiter */}
            <div className="mt-8 flex flex-col gap-2.5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              {(() => {
                const primaryCtaClass =
                  "group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-accent-contrast dark:shadow-[0_0_24px_rgba(217,184,255,0.25)] transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:w-auto sm:px-5 sm:py-3 sm:text-sm";
                const secondaryCtaClass =
                  "group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface-elevated/70 px-4 py-2.5 text-xs font-medium text-text-base transition-colors hover:border-accent hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:w-auto sm:px-5 sm:py-3 sm:text-sm";

                const copyEmailButton = (
                  <button
                    key="copy-email"
                    type="button"
                    onClick={copyEmail}
                    className={isShowcase ? secondaryCtaClass : primaryCtaClass}
                  >
                    {isCopied ? <Check size={16} /> : <Copy size={16} />}
                    <span>
                      {isCopied ? copy.emailCopiedCta : copy.copyEmailCta}
                    </span>
                  </button>
                );

                const callButton = (
                  <a
                    key="call"
                    href={`tel:${phoneNumber}`}
                    className={secondaryCtaClass}
                  >
                    <Phone size={15} />
                    <span>{copy.callDirectlyCta}</span>
                  </a>
                );

                const whatsappButton = (
                  <a
                    key="whatsapp"
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={isShowcase ? primaryCtaClass : secondaryCtaClass}
                  >
                    <WhatsAppIcon
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isShowcase ? "text-accent-contrast" : "text-accent"
                      }`}
                    />
                    <span>{copy.whatsappCta}</span>
                    <ArrowUpRight
                      size={14}
                      className={`transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 ${
                        isShowcase
                          ? "text-accent-contrast"
                          : "text-text-muted group-hover:text-accent"
                      }`}
                    />
                  </a>
                );

                return isShowcase
                  ? [whatsappButton, copyEmailButton, callButton]
                  : [copyEmailButton, callButton, whatsappButton];
              })()}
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
                    {copy.successTitle}
                  </h3>

                  <p className="mt-2 max-w-sm text-xs leading-relaxed text-text-muted sm:text-sm">
                    {copy.successBody}
                  </p>

                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-text-base transition-colors hover:border-accent hover:text-accent cursor-pointer"
                  >
                    {copy.sendAnotherCta}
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
                      {copy.inquiringAbout}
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
                              setSelection({
                                key: contactKey,
                                language,
                                intent: tag,
                              })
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
                      {copy.nameLabel}
                      <input
                        name="name"
                        required
                        placeholder={copy.namePlaceholder}
                        className="w-full rounded-xl border border-border/80 bg-canvas/80 px-3.5 py-2.5 font-sans text-xs text-text-base placeholder:font-normal placeholder:tracking-normal placeholder:text-text-muted/40 outline-none transition-colors focus:border-accent focus:bg-canvas focus:ring-1 focus:ring-accent/40 sm:px-4 sm:py-3 sm:text-sm"
                      />
                    </label>

                    <label className="grid gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted sm:gap-2 sm:text-xs sm:tracking-[0.16em]">
                      {copy.emailLabel}
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder={copy.emailPlaceholder}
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
                            <strong
                              dir="ltr"
                              className="font-mono font-semibold text-accent"
                            >
                              {activeReferralCode}
                            </strong>
                            <span aria-hidden="true">·</span>
                            <span>
                              {copy.referralOffLabel(referralDiscountPercent)}
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={clearReferralCode}
                            aria-label={copy.removeReferralAriaLabel}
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
                              disabled={isValidatingReferral}
                              maxLength={20}
                              placeholder={copy.referralPlaceholder}
                              aria-label={copy.referralAriaLabel}
                              className="min-w-0 flex-1 rounded-xl border border-border/80 bg-canvas/80 px-3 py-2 font-mono text-xs uppercase text-text-base placeholder:font-sans placeholder:normal-case placeholder:text-text-muted/50 outline-none transition-colors focus:border-accent focus:bg-canvas focus:ring-1 focus:ring-accent/40 disabled:opacity-60"
                            />
                            <button
                              type="button"
                              onClick={() => void handleApplyReferral()}
                              disabled={isValidatingReferral}
                              className="rounded-xl border border-accent/40 bg-accent/10 px-3 py-2 text-xs font-semibold text-accent transition-colors hover:border-accent hover:bg-accent hover:text-accent-contrast focus:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-60 cursor-pointer"
                            >
                              {copy.applyReferralCta}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setIsReferralInputOpen(false);
                                setReferralDraft("");
                                setReferralInputError("");
                              }}
                              aria-label={copy.closeReferralAriaLabel}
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
                          <span>{copy.haveReferralCta}</span>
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
                            {copy.errorHeading}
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
                              <span>{copy.retryCta}</span>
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
                                {isCopied
                                  ? copy.emailCopiedCta
                                  : copy.copyEmailShort}
                              </span>
                            </button>
                            <a
                              href={whatsappUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[11px] font-medium text-text-base transition-colors hover:border-accent hover:text-accent"
                            >
                              <WhatsAppIcon className="h-3 w-3 text-accent" />
                              <span>{copy.whatsappCta}</span>
                            </a>
                            {fallbackMailtoUrl && (
                              <a
                                href={fallbackMailtoUrl}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[11px] font-medium text-text-base transition-colors hover:border-accent hover:text-accent"
                              >
                                <Mail size={12} aria-hidden="true" />
                                <span>{copy.openEmailClientCta}</span>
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
                        <span>{copy.sendingCta}</span>
                      </>
                    ) : (
                      <>
                        <span>{copy.sendMessageCta}</span>
                        <Send
                          size={14}
                          className="transition-transform group-hover:translate-x-1 rtl:scale-x-[-1] rtl:group-hover:-translate-x-1 sm:size-[15px]"
                        />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[10px] text-text-muted sm:text-[11px]">
                    {copy.dispatchNote}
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
