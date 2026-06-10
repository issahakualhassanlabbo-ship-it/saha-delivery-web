"use client";

import { useState, type FormEvent } from "react";
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle,
  Clock,
  ChevronDown,
} from "lucide-react";
import {
  WHATSAPP_CONTACT_URL,
  WHATSAPP_ORDER_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  CALL_URL,
  CALL_DISPLAY,
  COMPANY_LOCATION,
  COMPANY_EMAIL,
  COMPANY_EMAIL_URL,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

const SERVICE_OPTIONS = [
  "Water Delivery",
  "Food Delivery",
  "Household Errands",
  "Grocery Delivery (Coming Soon)",
  "Vendor Logistics Support (Coming Soon)",
  "General Enquiry",
] as const;

type FormState = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

const EMPTY_FORM: FormState = {
  name: "",
  phone: "",
  email: "",
  service: "",
  message: "",
};

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  // ── Validation ────────────────────────────────────────────────────────
  function validate(): boolean {
    const e: Partial<FormState> = {};
    if (!form.name.trim())    e.name    = "Your name is required.";
    if (!form.phone.trim())   e.phone   = "A phone number is required.";
    if (!form.service)        e.service = "Please select a service.";
    if (!form.message.trim()) e.message = "Please tell us what you need.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  // ── Submit → open WhatsApp with pre-filled message ————————————————————
  function buildMessageText() {
    return [
      `Hello SAHA! 👋`,
      ``,
      `*Name:* ${form.name}`,
      `*Phone:* ${form.phone}`,
      form.email ? `*Email:* ${form.email}` : null,
      `*Service:* ${form.service}`,
      ``,
      `*Message:* ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessageText())}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSubmitted(true);
  }

  // ── Submit → open default mail client with pre-filled email ———————————
  function handleEmailSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(
      `Delivery Order — ${form.service || "General Enquiry"} | ${form.name}`
    );
    const body = encodeURIComponent(
      [
        `Hello SAHA Company Limited,`,
        ``,
        `I would like to place a delivery order. Here are my details:`,
        ``,
        `Name: ${form.name}`,
        `Phone: ${form.phone}`,
        form.email ? `Email: ${form.email}` : null,
        `Service Needed: ${form.service}`,
        ``,
        `Message:`,
        form.message,
        ``,
        `Thank you.`,
      ]
        .filter((l) => l !== null)
        .join("\n")
    );

    window.open(
      `${COMPANY_EMAIL_URL}?subject=${subject}&body=${body}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSubmitted(true);
  }

  function handleReset() {
    setForm(EMPTY_FORM);
    setErrors({});
    setSubmitted(false);
  }

  // ── Field helper ──────────────────────────────────────────────────────
  const field = (
    id: keyof FormState,
    label: string,
    placeholder: string,
    type: string = "text",
    required = true
  ) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={`contact-${id}`} className="text-xs font-semibold text-brand-muted uppercase tracking-wider">
        {label}{required && <span className="text-brand-primary ml-0.5">*</span>}
      </label>
      <input
        id={`contact-${id}`}
        type={type}
        placeholder={placeholder}
        value={form[id]}
        onChange={(ev) => {
          setForm((f) => ({ ...f, [id]: ev.target.value }));
          if (errors[id]) setErrors((er) => ({ ...er, [id]: undefined }));
        }}
        className={cn(
          "w-full rounded-xl border bg-white/4 px-4 py-3 text-sm text-brand-white placeholder:text-brand-muted/50 outline-none transition-all duration-200",
          "focus:ring-2 focus:ring-brand-primary/40 focus:border-brand-primary/50",
          errors[id]
            ? "border-red-500/60 bg-red-500/5"
            : "border-white/10 hover:border-white/20"
        )}
      />
      {errors[id] && (
        <p className="text-[11px] text-red-400 font-medium">{errors[id]}</p>
      )}
    </div>
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-brand-dark py-20 sm:py-28"
    >
      {/* ── Background decoration ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute hero-grid inset-0 opacity-20" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-primary/30 to-transparent" />
        <div className="absolute -top-24 left-1/4 w-[440px] h-64 bg-brand-primary/6 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-sky-500/4 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section header ────────────────────────────────────────────── */}
        <div className="flex flex-col items-center text-center gap-3 mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full glass text-brand-primary">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse" />
            Get in Touch
          </span>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-brand-white"
          >
            Ready to{" "}
            <span className="text-gradient">Order?</span>
          </h2>
          <div className="h-1 w-14 rounded-full bg-brand-primary mx-auto" />
          <p className="text-base sm:text-lg text-brand-muted max-w-xl mx-auto leading-relaxed">
            Fill out the form and we&apos;ll open WhatsApp with everything ready
            to send — or just tap the button and chat with us directly.
          </p>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            Two-column: Form left · Info panel right
        ═══════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* ── LEFT: Contact form (3/5 width) ───────────────────────── */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-white/8 bg-white/3 backdrop-blur-sm p-7 sm:p-8">

              {/* Top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl bg-gradient-to-r from-brand-primary via-brand-accent to-brand-primary/30" />

              {submitted ? (
                /* ── Success state ──────────────────────────────────── */
                <div className="flex flex-col items-center justify-center gap-5 py-12 text-center">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-brand-success/15 border border-brand-success/30">
                    <CheckCircle className="w-8 h-8 text-brand-success" strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-brand-white mb-2">WhatsApp Opened!</h3>
                    <p className="text-sm text-brand-muted leading-relaxed max-w-xs mx-auto">
                      Your message is pre-filled in WhatsApp. Just hit send — our team will reply shortly.
                    </p>
                  </div>
                  <button
                    onClick={handleReset}
                    className="mt-2 text-sm font-semibold text-brand-primary hover:text-green-400 transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                /* ── Form ────────────────────────────────────────────── */
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Contact SAHA delivery"
                  className="flex flex-col gap-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {field("name",  "Your Name",    "e.g. Amina Sule")}
                    {field("phone", "Phone Number",  "e.g. 0244 123 456", "tel")}
                  </div>

                  {field("email", "Email Address", "optional@email.com", "email", false)}

                  {/* Service dropdown */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-service" className="text-xs font-semibold text-brand-muted uppercase tracking-wider">
                      Service Needed<span className="text-brand-primary ml-0.5">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="contact-service"
                        value={form.service}
                        onChange={(ev) => {
                          setForm((f) => ({ ...f, service: ev.target.value }));
                          if (errors.service) setErrors((er) => ({ ...er, service: undefined }));
                        }}
                        className={cn(
                          "w-full appearance-none rounded-xl border bg-brand-dark px-4 py-3 pr-10 text-sm outline-none transition-all duration-200",
                          "focus:ring-2 focus:ring-brand-primary/40 focus:border-brand-primary/50",
                          form.service ? "text-brand-white" : "text-brand-muted/50",
                          errors.service
                            ? "border-red-500/60"
                            : "border-white/10 hover:border-white/20"
                        )}
                      >
                        <option value="" disabled>Select a service…</option>
                        {SERVICE_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted pointer-events-none" />
                    </div>
                    {errors.service && (
                      <p className="text-[11px] text-red-400 font-medium">{errors.service}</p>
                    )}
                  </div>

                  {/* Message textarea */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-message" className="text-xs font-semibold text-brand-muted uppercase tracking-wider">
                      Message<span className="text-brand-primary ml-0.5">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Tell us your delivery location, quantity, preferred time, etc."
                      value={form.message}
                      onChange={(ev) => {
                        setForm((f) => ({ ...f, message: ev.target.value }));
                        if (errors.message) setErrors((er) => ({ ...er, message: undefined }));
                      }}
                      className={cn(
                        "w-full rounded-xl border bg-white/4 px-4 py-3 text-sm text-brand-white placeholder:text-brand-muted/50 outline-none resize-none transition-all duration-200",
                        "focus:ring-2 focus:ring-brand-primary/40 focus:border-brand-primary/50",
                        errors.message
                          ? "border-red-500/60 bg-red-500/5"
                          : "border-white/10 hover:border-white/20"
                      )}
                    />
                    {errors.message && (
                      <p className="text-[11px] text-red-400 font-medium">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3">
                    {/* Primary — WhatsApp */}
                    <button
                      id="contact-submit-whatsapp"
                      type="submit"
                      className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl
                                 bg-brand-primary text-white font-semibold text-sm
                                 hover:bg-green-600 active:scale-[0.98] transition-all duration-200
                                 shadow-lg shadow-green-600/20"
                    >
                      <Send className="w-4 h-4" strokeWidth={2.5} />
                      Send via WhatsApp
                    </button>

                    {/* Secondary — Email */}
                    <button
                      id="contact-submit-email"
                      type="button"
                      onClick={handleEmailSubmit}
                      className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl
                                 border border-white/15 text-brand-muted font-semibold text-sm
                                 hover:border-brand-primary/40 hover:text-brand-white hover:bg-white/5
                                 active:scale-[0.98] transition-all duration-200"
                    >
                      <Mail className="w-4 h-4" strokeWidth={2.5} />
                      Send via Email
                    </button>
                  </div>

                  <p className="text-center text-[11px] text-brand-muted/60">
                    Both options open your app with the message pre-filled. No data is stored on our servers.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* ── RIGHT: Info panel (2/5 width) ────────────────────────── */}
          <div className="lg:col-span-2 flex flex-col gap-5">

            {/* WhatsApp direct button */}
            <a
              id="contact-whatsapp-direct"
              href={WHATSAPP_CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-brand-wa/30 bg-brand-wa/10 px-6 py-5
                         hover:bg-brand-wa/15 hover:border-brand-wa/50 transition-all duration-200"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-brand-wa/20 border border-brand-wa/30 shrink-0 group-hover:scale-105 transition-transform duration-200">
                <MessageCircle className="w-6 h-6 text-brand-wa" strokeWidth={1.8} />
              </div>
              <div>
                <p className="font-bold text-brand-white text-sm">Chat on WhatsApp</p>
                <p className="text-brand-muted text-xs mt-0.5">{WHATSAPP_DISPLAY} · WhatsApp only · Fastest response</p>
              </div>
            </a>

            {/* Contact info cards */}
            {[
              {
                icon: Phone,
                label: "Phone (Calls Only)",
                value: CALL_DISPLAY,
                sub: "Call us — do not WhatsApp this number",
                href: CALL_URL,
                id: "contact-phone",
              },
              {
                icon: Mail,
                label: "Email",
                value: COMPANY_EMAIL,
                sub: "We reply within 24 hours",
                href: COMPANY_EMAIL_URL,
                id: "contact-email",
              },
              {
                icon: MapPin,
                label: "Location",
                value: COMPANY_LOCATION,
                sub: "Delivering across Tamale zones",
                href: "https://www.google.com/maps/search/Tamale,+Ghana",
                id: "contact-location",
              },
            ].map(({ icon: Icon, label, value, sub, href, id }) => (
              <a
                key={id}
                id={id}
                href={href}
                className="flex items-start gap-4 rounded-2xl border border-white/8 bg-white/3 px-5 py-4
                           hover:border-brand-primary/30 hover:bg-white/5 transition-all duration-200"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-brand-primary/10 border border-brand-primary/20 shrink-0 mt-0.5">
                  <Icon className="w-5 h-5 text-brand-primary" strokeWidth={1.8} />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-brand-muted uppercase tracking-wider mb-0.5">{label}</p>
                  <p className="text-sm font-semibold text-brand-white">{value}</p>
                  <p className="text-[11px] text-brand-muted/70 mt-0.5">{sub}</p>
                </div>
              </a>
            ))}

            {/* Business hours card */}
            <div className="rounded-2xl border border-white/8 bg-white/3 px-5 py-4">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-brand-primary" strokeWidth={2} />
                <p className="text-xs font-bold text-brand-muted uppercase tracking-wider">Business Hours</p>
              </div>
              <div className="flex flex-col gap-1.5 text-sm">
                {[
                  { days: "Monday – Friday",  hours: "7:00 AM – 9:00 PM" },
                  { days: "Saturday",         hours: "8:00 AM – 8:00 PM" },
                  { days: "Sunday",           hours: "9:00 AM – 6:00 PM" },
                ].map(({ days, hours }) => (
                  <div key={days} className="flex justify-between items-center">
                    <span className="text-brand-muted text-xs">{days}</span>
                    <span className="text-brand-white text-xs font-semibold">{hours}</span>
                  </div>
                ))}
              </div>
              {/* Time-aware open/closed indicator (Ghana Time = UTC+0) */}
              {(() => {
                const now = new Date();
                // Ghana does not observe DST — UTC+0 year-round
                const gh = new Date(now.toLocaleString("en-US", { timeZone: "Africa/Accra" }));
                const day = gh.getDay(); // 0=Sun, 1=Mon … 6=Sat
                const h   = gh.getHours() + gh.getMinutes() / 60;
                const open =
                  (day >= 1 && day <= 5 && h >= 7  && h < 21) || // Mon–Fri 7am–9pm
                  (day === 6             && h >= 8  && h < 20) || // Sat     8am–8pm
                  (day === 0             && h >= 9  && h < 18);   // Sun     9am–6pm
                return open ? (
                  <div className="mt-3 pt-3 border-t border-white/6 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-brand-success animate-pulse" />
                    <span className="text-[11px] text-brand-success font-semibold">We&apos;re open now</span>
                  </div>
                ) : (
                  <div className="mt-3 pt-3 border-t border-white/6 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-500" />
                    <span className="text-[11px] text-brand-muted font-semibold">Currently closed · Opens soon</span>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
