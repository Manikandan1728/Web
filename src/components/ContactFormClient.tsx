"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
  WifiOff,
} from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

const interestOptions = [
  "Industrial Humidification",
  "Plant Modification Retrofit",
  "Fog Nozzles & Pumps",
  "Automation & Controllers",
  "RO Water Treatment Plant",
  "Service & Maintenance",
  "Other",
] as const;

type FieldKey = "name" | "phone" | "email" | "message" | "consent";
type FieldErrors = Partial<Record<FieldKey, string>>;

function normalizeInterest(raw: string | null): string {
  if (!raw) return "Industrial Humidification";
  const lower = raw.toLowerCase();
  if (lower.includes("modification") || lower.includes("retrofit")) {
    return "Plant Modification Retrofit";
  }
  if (lower.includes("nozzle") || lower.includes("pump")) {
    return "Fog Nozzles & Pumps";
  }
  if (lower.includes("auto") || lower.includes("controller")) {
    return "Automation & Controllers";
  }
  if (lower.includes("ro")) return "RO Water Treatment Plant";
  if (lower.includes("service") || lower.includes("amc") || lower.includes("maint")) {
    return "Service & Maintenance";
  }
  if (lower.includes("other")) return "Other";
  return "Industrial Humidification";
}

function isValidIndianMobile(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-().]/g, "");
  if (/^\+?91[6-9]\d{9}$/.test(cleaned)) return true;
  if (/^0?[6-9]\d{9}$/.test(cleaned)) return true;
  return false;
}

export function ContactFormClient() {
  const searchParams = useSearchParams();

  const web3formsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() || "";
  const hasWeb3FormsKey = Boolean(web3formsKey);

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState<string>(() =>
    normalizeInterest(searchParams.get("interest"))
  );
  const [message, setMessage] = useState(() => {
    const presetMsg = searchParams.get("message");
    if (presetMsg) return presetMsg;
    const presetCapacity = searchParams.get("capacity");
    return presetCapacity
      ? `Hi, I am interested in a ${presetCapacity} L/h RO plant.`
      : "";
  });
  const [consent, setConsent] = useState(false);
  const [botcheck, setBotcheck] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [bannerMessage, setBannerMessage] = useState("");
  const [isOffline, setIsOffline] = useState(false);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  const consentRef = useRef<HTMLInputElement | null>(null);

  const validateSingle = (field: FieldKey, value?: string | boolean): string | undefined => {
    switch (field) {
      case "name": {
        const v = (typeof value === "string" ? value : name).trim();
        if (!v) return "Please enter your name.";
        return undefined;
      }
      case "phone": {
        const v = (typeof value === "string" ? value : phone).trim();
        if (!v || !isValidIndianMobile(v)) {
          return "Please enter a valid 10-digit Indian mobile number (optional +91).";
        }
        return undefined;
      }
      case "email": {
        const v = (typeof value === "string" ? value : email).trim();
        if (v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
          return "Please enter a valid email address or leave this blank.";
        }
        return undefined;
      }
      case "message": {
        const v = (typeof value === "string" ? value : message).trim();
        if (v.length < 10) {
          return "Please enter at least 10 characters describing your requirement.";
        }
        return undefined;
      }
      case "consent": {
        const c = typeof value === "boolean" ? value : consent;
        if (!c) {
          return "Please agree to the Privacy Policy and Terms & Conditions.";
        }
        return undefined;
      }
    }
  };

  const handleBlur = (field: FieldKey) => {
    const err = validateSingle(field);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) next[field] = err;
      else delete next[field];
      return next;
    });
  };

  const buildSummaryText = () =>
    [
      `Hello ${siteConfig.companyName},`,
      `Name: ${name.trim() || "Not provided"}`,
      company.trim() ? `Company: ${company.trim()}` : "",
      `Phone: ${phone.trim() || "Not provided"}`,
      email.trim() ? `Email: ${email.trim()}` : "",
      `Service required: ${interest}`,
      `Message: ${message.trim() || "Please contact me regarding a free site survey / quote."}`,
    ]
      .filter(Boolean)
      .join("\n");

  const whatsappFallbackUrl = buildWhatsAppUrl(buildSummaryText());
  const mailtoFallbackUrl = `mailto:${siteConfig.emails[0].address}?subject=${encodeURIComponent(
    `Enquiry: ${interest} — ${name.trim() || "Website Visitor"}`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (botcheck || status === "submitting") return;

    const nextErrors: FieldErrors = {};
    const order: FieldKey[] = ["name", "phone", "email", "message", "consent"];
    for (const key of order) {
      const err = validateSingle(key);
      if (err) nextErrors[key] = err;
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = order.find((k) => nextErrors[k]);
      if (firstInvalid === "name") nameRef.current?.focus();
      else if (firstInvalid === "phone") phoneRef.current?.focus();
      else if (firstInvalid === "email") emailRef.current?.focus();
      else if (firstInvalid === "message") messageRef.current?.focus();
      else if (firstInvalid === "consent") consentRef.current?.focus();
      return;
    }

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setIsOffline(true);
      setStatus("error");
      setBannerMessage(
        "You appear to be offline. Your details are saved here — reconnect or use WhatsApp / Email below."
      );
      return;
    }
    setIsOffline(false);

    if (!web3formsKey) {
      return;
    }

    const accessKey = web3formsKey;

    setStatus("submitting");
    setBannerMessage("");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(siteConfig.web3forms.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Website Enquiry: ${interest} — ${name.trim()}`,
          from_name: `${siteConfig.companyName} Website`,
          name: name.trim(),
          company: company.trim(),
          phone: phone.trim(),
          email: email.trim(),
          interest,
          message: message.trim(),
          botcheck,
        }),
      });

      clearTimeout(timeoutId);
      const data = (await response.json()) as { success?: boolean };

      if (response.ok && data.success) {
        setStatus("success");
        setName("");
        setCompany("");
        setPhone("");
        setEmail("");
        setMessage("");
        setConsent(false);
        setErrors({});
      } else {
        setStatus("error");
        setBannerMessage(
          "We could not submit your enquiry right now. Your details are kept intact — please send on WhatsApp or email us directly."
        );
      }
    } catch {
      clearTimeout(timeoutId);
      setStatus("error");
      setBannerMessage(
        "The request timed out or could not reach the server. Your details are still filled in — please use WhatsApp or Email below."
      );
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="card-elevated border-success/40 bg-mist p-8 sm:p-10"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success text-surface">
          <CheckCircle2 className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <h2 className="mt-5 text-2xl font-bold text-ink">
          Enquiry Received — Thank You!
        </h2>
        <p className="mt-3 text-base text-body">
          We&apos;ll call you within one working day ({siteConfig.hours.display}).
        </p>

        <div className="mt-6 flex flex-wrap gap-4 border-t border-border pt-6 text-sm">
          {siteConfig.phones.map((p) => (
            <a
              key={p.display}
              href={p.href}
              className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
            >
              <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{p.display}</span>
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex h-12 items-center justify-center rounded-xl border border-primary bg-surface px-5 text-sm font-semibold text-primary hover:bg-subtle"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card-elevated p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
        Enquiry Form
      </p>
      <h2 className="mt-1 text-2xl font-bold text-ink">
        Get a Free Site Survey
      </h2>
      <p className="mt-2 text-sm text-body">
        Share your mill or RO requirement. We respond within one working day.
      </p>

      {/* Honeypot Spam Trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="botcheck">Leave this field empty</label>
        <input
          id="botcheck"
          type="text"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          value={botcheck}
          onChange={(e) => setBotcheck(e.target.value)}
        />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-ink">
            Your Name <span className="text-primary">*</span>
          </label>
          <input
            ref={nameRef}
            id="contact-name"
            type="text"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : "contact-name-help"}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) handleBlur("name");
            }}
            onBlur={() => handleBlur("name")}
            placeholder="e.g., Senthil Kumar"
            className={`mt-1.5 h-12 w-full rounded-xl border bg-surface px-4 text-sm text-ink ${
              errors.name ? "border-error" : "border-border"
            }`}
          />
          {errors.name ? (
            <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-error">
              {errors.name}
            </p>
          ) : (
            <p id="contact-name-help" className="mt-1 text-xs text-body">
              Required
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-sm font-semibold text-ink">
            Mobile Number <span className="text-primary">*</span>
          </label>
          <input
            ref={phoneRef}
            id="contact-phone"
            type="tel"
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-error" : "contact-phone-help"}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) handleBlur("phone");
            }}
            onBlur={() => handleBlur("phone")}
            placeholder="+91 9XXXX XXXXX"
            className={`mt-1.5 h-12 w-full rounded-xl border bg-surface px-4 text-sm text-ink ${
              errors.phone ? "border-error" : "border-border"
            }`}
          />
          {errors.phone ? (
            <p id="contact-phone-error" className="mt-1.5 text-xs font-medium text-error">
              {errors.phone}
            </p>
          ) : (
            <p id="contact-phone-help" className="mt-1 text-xs text-body">
              10-digit Indian mobile number
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-ink">
            Email Address
          </label>
          <input
            ref={emailRef}
            id="contact-email"
            type="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : "contact-email-help"}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) handleBlur("email");
            }}
            onBlur={() => handleBlur("email")}
            placeholder="name@company.com"
            className={`mt-1.5 h-12 w-full rounded-xl border bg-surface px-4 text-sm text-ink ${
              errors.email ? "border-error" : "border-border"
            }`}
          />
          {errors.email ? (
            <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-error">
              {errors.email}
            </p>
          ) : (
            <p id="contact-email-help" className="mt-1 text-xs text-body">
              Optional — for written quotations
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-interest" className="block text-sm font-semibold text-ink">
            Service Required
          </label>
          <select
            id="contact-interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="mt-1.5 h-12 w-full rounded-xl border border-border bg-surface px-4 text-sm text-ink"
          >
            {interestOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-company" className="block text-sm font-semibold text-ink">
            Company / Mill Name
          </label>
          <input
            id="contact-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g., Sri Murugan Spinning Mills (optional)"
            className="mt-1.5 h-12 w-full rounded-xl border border-border bg-surface px-4 text-sm text-ink"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="block text-sm font-semibold text-ink">
            Enquiry Details <span className="text-primary">*</span>
          </label>
          <textarea
            ref={messageRef}
            id="contact-message"
            required
            rows={4}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : "contact-message-help"}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message) handleBlur("message");
            }}
            onBlur={() => handleBlur("message")}
            placeholder="Share your mill department, city, or RO capacity requirement..."
            className={`mt-1.5 w-full rounded-xl border bg-surface px-4 py-3 text-sm text-ink ${
              errors.message ? "border-error" : "border-border"
            }`}
          />
          {errors.message ? (
            <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-error">
              {errors.message}
            </p>
          ) : (
            <p id="contact-message-help" className="mt-1 text-xs text-body">
              Minimum 10 characters
            </p>
          )}
        </div>

        {/* Consent Checkbox */}
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-sm text-body">
            <input
              ref={consentRef}
              id="contact-consent"
              type="checkbox"
              checked={consent}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "contact-consent-error" : undefined}
              onChange={(e) => {
                const checked = e.target.checked;
                setConsent(checked);
                if (errors.consent) {
                  const err = validateSingle("consent", checked);
                  setErrors((prev) => {
                    const next = { ...prev };
                    if (err) next.consent = err;
                    else delete next.consent;
                    return next;
                  });
                }
              }}
              className="mt-1 h-5 w-5 shrink-0 rounded border-border accent-primary"
            />
            <span>
              I agree to the{" "}
              <Link href="/legal/#privacy" className="font-semibold text-primary underline">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link href="/legal/#terms" className="font-semibold text-primary underline">
                Terms &amp; Conditions
              </Link>
              . <span className="text-primary">*</span>
            </span>
          </label>
          {errors.consent && (
            <p id="contact-consent-error" className="mt-1.5 text-xs font-medium text-error">
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      {!hasWeb3FormsKey && (
        <div className="mt-6 rounded-xl border border-primary/25 bg-mist p-4 text-sm text-ink">
          <p className="font-medium">
            Send your enquiry directly on WhatsApp or by email with the details
            above pre-filled.
          </p>
        </div>
      )}

      {status === "error" && bannerMessage && (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-error/40 bg-red-50 p-4 text-sm text-ink"
        >
          <div className="flex items-start gap-2.5">
            {isOffline ? (
              <WifiOff className="mt-0.5 h-5 w-5 shrink-0 text-error" aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-error" aria-hidden="true" />
            )}
            <div>
              <p className="font-semibold text-error">{bannerMessage}</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={whatsappFallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-whatsapp px-4 text-xs font-semibold text-ink hover:brightness-95"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Send on WhatsApp instead</span>
                </a>
                <a
                  href={mailtoFallbackUrl}
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-primary bg-surface px-4 text-xs font-semibold text-primary hover:bg-mist"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Email us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {hasWeb3FormsKey ? (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-surface transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting" ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Send className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            )}
            <span>{status === "submitting" ? "Sending..." : "Submit Enquiry"}</span>
          </button>

          <a
            href={whatsappFallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 text-sm font-semibold text-ink transition hover:brightness-95"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
            <span>Send on WhatsApp</span>
          </a>
        </div>
      ) : (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href={whatsappFallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 text-sm font-semibold text-ink transition hover:brightness-95"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
            <span>Send on WhatsApp</span>
          </a>

          <a
            href={mailtoFallbackUrl}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-primary bg-surface px-6 text-sm font-semibold text-primary transition hover:bg-mist"
          >
            <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Email Enquiry</span>
          </a>
        </div>
      )}
    </form>
  );
}
