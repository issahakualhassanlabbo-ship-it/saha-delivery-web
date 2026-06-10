import Image from "next/image";
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Share2,
  AtSign,
  Camera,
  ArrowUpRight,
} from "lucide-react";
import {
  WHATSAPP_ORDER_URL,
  WHATSAPP_DISPLAY,
  CALL_DISPLAY,
  CALL_URL,
  COMPANY_NAME,
  COMPANY_TAGLINE,
  COMPANY_LOCATION,
  COMPANY_EMAIL,
  COMPANY_EMAIL_URL,
  NAV_LINKS,
} from "@/lib/constants";

const SERVICES_LINKS = [
  { label: "Water Delivery",             href: "#services" },
  { label: "Food Delivery",              href: "#services" },
  { label: "Grocery Delivery",           href: "#services" },
  { label: "Household Errands",          href: "#services" },
  { label: "Vendor Logistics Support",   href: "#services" },
];

const SOCIAL_LINKS = [
  { icon: Share2,        label: "Facebook",  href: "#" },
  { icon: AtSign,        label: "Twitter/X", href: "#" },
  { icon: Camera,        label: "Instagram", href: "#" },
  { icon: MessageCircle, label: "WhatsApp",  href: WHATSAPP_ORDER_URL },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-brand-dark border-t border-white/6">

      {/* ── Decorative top bar ────────────────────────────────────────── */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent" />

      {/* ── Ambient glow ─────────────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-32 bg-brand-primary/5 blur-3xl rounded-full" />
      </div>

      {/* ────────────────────────────────────────────────────────────────
          Main footer grid
      ─────────────────────────────────────────────────────────────────── */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* ── Col 1: Brand ────────────────────────────────────────────── */}
          <div className="lg:col-span-1 flex flex-col gap-5">
            {/* Logo image */}
            <div className="inline-block rounded-xl bg-white px-3 py-2 shadow-sm w-fit">
              <Image
                src="/logo.jpg"
                alt="SAHA COMPANY LIMITED"
                width={140}
                height={56}
                className="h-12 w-auto object-contain"
              />
            </div>

            <p className="text-sm text-brand-muted leading-relaxed max-w-xs">
              {COMPANY_TAGLINE} Delivering water, food, and essentials to homes and businesses across {COMPANY_LOCATION}.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center justify-center w-8 h-8 rounded-lg border border-white/10 text-brand-muted
                             hover:border-brand-primary/40 hover:text-brand-primary hover:bg-brand-primary/8 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.8} />
                </a>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              id="footer-whatsapp-cta"
              href={WHATSAPP_ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-primary text-white text-xs font-bold
                         hover:bg-green-600 active:scale-95 transition-all duration-200 w-fit shadow-lg shadow-green-600/20"
            >
              <MessageCircle className="w-3.5 h-3.5" strokeWidth={2.5} />
              Order on WhatsApp
            </a>
          </div>

          {/* ── Col 2: Quick Navigation ───────────────────────────────── */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-white/60">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-brand-muted hover:text-brand-primary transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-brand-primary/40 group-hover:bg-brand-primary transition-colors duration-200" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Services ──────────────────────────────────────── */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-white/60">
              Services
            </h3>
            <ul className="flex flex-col gap-2.5">
              {SERVICES_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-brand-muted hover:text-brand-primary transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-brand-primary/40 group-hover:bg-brand-primary transition-colors duration-200" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 4: Contact Info ───────────────────────────────────── */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-white/60">
              Contact Us
            </h3>
            <ul className="flex flex-col gap-3.5">
              {[
                {
                  icon: Phone,
                  label: CALL_DISPLAY,
                  sub: "Calls only",
                  href: CALL_URL,
                  id: "footer-phone",
                },
                {
                  icon: MessageCircle,
                  label: WHATSAPP_DISPLAY,
                  sub: "WhatsApp only",
                  href: `https://wa.me/233554142252`,
                  id: "footer-whatsapp",
                },
                {
                  icon: Mail,
                  label: COMPANY_EMAIL,
                  sub: "Email us anytime",
                  href: COMPANY_EMAIL_URL,
                  id: "footer-email",
                },
                {
                  icon: MapPin,
                  label: COMPANY_LOCATION,
                  sub: "Serving all zones",
                  href: "#",
                  id: "footer-location",
                },
              ].map(({ icon: Icon, label, sub, href, id }) => (
                <li key={id}>
                  <a
                    id={id}
                    href={href}
                    className="flex items-start gap-2.5 group"
                  >
                    <Icon className="w-4 h-4 text-brand-primary mt-0.5 shrink-0" strokeWidth={1.8} />
                    <div>
                      <p className="text-sm text-brand-muted group-hover:text-brand-white transition-colors duration-200 leading-snug">
                        {label}
                      </p>
                      <p className="text-[11px] text-brand-muted/50">{sub}</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Divider ─────────────────────────────────────────────────── */}
        <div className="mt-12 pt-6 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-muted/50 text-center sm:text-left">
            © {year} {COMPANY_NAME}. All rights reserved.
          </p>

          <div className="flex items-center gap-1.5 text-xs text-brand-muted/40">
            <span>Built with ❤️ in Tamale</span>
            <span className="mx-1">·</span>
            <a
              href={WHATSAPP_ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-brand-primary/60 hover:text-brand-primary transition-colors duration-200 font-medium"
            >
              Order Now
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
