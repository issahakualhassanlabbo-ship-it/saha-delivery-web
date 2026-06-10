import Image from "next/image";
import {
  Droplets,
  Utensils,
  ShoppingCart,
  Home,
  Truck,
  ArrowRight,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { WHATSAPP_ORDER_URL } from "@/lib/constants";

// ── Icon map ─────────────────────────────────────────────────────────────
const ICON_MAP: Record<string, React.ElementType> = {
  Droplets, Utensils, ShoppingCart, Home, Truck,
};

// ── Service data ──────────────────────────────────────────────────────────
const SERVICES = [
  {
    id: "water",
    icon: "Droplets",
    title: "Water Delivery",
    description:
      "Fresh, clean sachet and bottled water delivered to your doorstep — fast, hygienic, and affordable for households of any size.",
    comingSoon: false,
    image: "/service-water.png",
    imageAlt: "SAHA rider delivering water to a home in Tamale",
    iconBg: "bg-sky-500/15 border-sky-500/25 text-sky-400",
  },
  {
    id: "food",
    icon: "Utensils",
    title: "Food Delivery",
    description:
      "Hot meals from your favourite local restaurants and chop bars, delivered while still fresh. No more waiting in queues.",
    comingSoon: false,
    image: "/service-food.png",
    imageAlt: "SAHA rider delivering a hot meal order in Tamale",
    iconBg: "bg-brand-primary/15 border-brand-primary/25 text-brand-primary",
  },
  {
    id: "errands",
    icon: "Home",
    title: "Household Errands",
    description:
      "Bill payments, pick-ups, drop-offs, and everyday errands handled on your behalf. We run so you don't have to.",
    comingSoon: false,
    image: "/service-errands.png",
    imageAlt: "SAHA agent completing a household errand in Tamale",
    iconBg: "bg-violet-500/15 border-violet-500/25 text-violet-400",
  },
  {
    id: "grocery",
    icon: "ShoppingCart",
    title: "Grocery Delivery",
    description:
      "Your full grocery list sourced from local markets and delivered — so you never have to leave home or carry heavy bags.",
    comingSoon: true,
    image: "/service-grocery.png",
    imageAlt: "SAHA agent sourcing groceries at a local Tamale market",
    iconBg: "bg-emerald-500/15 border-emerald-500/25 text-emerald-400",
  },
  {
    id: "vendor",
    icon: "Truck",
    title: "Vendor Logistics Support",
    description:
      "End-to-end logistics solutions for small businesses and vendors — stock movement, last-mile delivery, and reliable dispatch.",
    comingSoon: true,
    image: "/service-vendor.png",
    imageAlt: "SAHA logistics agent loading cargo boxes onto a motorcycle for vendor delivery",
    iconBg: "bg-amber-500/15 border-amber-500/25 text-amber-400",
  },
] as const;

// ── ServiceCard ──────────────────────────────────────────────────────────
interface ServiceCardProps {
  service: (typeof SERVICES)[number];
  index: number;
}

function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = ICON_MAP[service.icon];
  const isComingSoon = service.comingSoon;

  return (
    <article
      aria-label={`${service.title}${isComingSoon ? " — Coming Soon" : ""}`}
      className={cn(
        "group relative flex flex-col rounded-2xl border overflow-hidden transition-all duration-300",
        isComingSoon
          ? "border-white/8 bg-white/3 cursor-default"
          : "border-white/10 bg-white/4 hover:border-brand-primary/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-primary/10"
      )}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* ── Top Photo — 4:3 aspect ratio ──────────────────────────────── */}
      <div className="relative w-full aspect-[4/3] overflow-hidden shrink-0">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          className={cn(
            "object-cover object-center transition-transform duration-500",
            !isComingSoon && "group-hover:scale-105",
            isComingSoon && "brightness-75"
          )}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Coming Soon overlay */}
        {isComingSoon && (
          <div className="absolute inset-0 bg-slate-950/70 flex flex-col items-center justify-center gap-3">
            <div
              aria-label="Coming Soon"
              className="flex items-center gap-2 px-4 py-2 rounded-full
                         bg-brand-accent/25 border border-brand-accent/50 backdrop-blur-sm"
            >
              <Clock className="w-4 h-4 text-brand-accent" strokeWidth={2.5} />
              <span className="text-sm font-bold uppercase tracking-widest text-brand-accent">
                Coming Soon
              </span>
            </div>
            <p className="text-xs text-white/60 font-medium">Launching soon in Tamale</p>
          </div>
        )}

        {/* Icon badge pinned to bottom-left of photo */}
        <div
          className={cn(
            "absolute bottom-3 left-3 inline-flex items-center justify-center w-10 h-10 rounded-xl border backdrop-blur-sm",
            service.iconBg,
            isComingSoon && "opacity-50"
          )}
        >
          <Icon className="w-5 h-5" strokeWidth={1.8} />
        </div>
      </div>

      {/* ── Card body ────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-3 p-5 flex-1">
        <h3 className={cn("text-base font-bold text-brand-white leading-snug", isComingSoon && "opacity-70")}>
          {service.title}
        </h3>

        <p className={cn("text-sm text-brand-muted leading-relaxed flex-1", isComingSoon && "opacity-60")}>
          {service.description}
        </p>

        {/* Footer */}
        <div className="pt-3 border-t border-white/6">
          {isComingSoon ? (
            <p className="text-xs text-brand-accent/70 font-medium">
              🔔 Notify me when available
            </p>
          ) : (
            <a
              href={`${WHATSAPP_ORDER_URL}&text=${encodeURIComponent(
                `Hello SAHA! I'd like to order your ${service.title} service. 🚚`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Order ${service.title} on WhatsApp`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary
                         group-hover:gap-2.5 transition-all duration-200"
            >
              Order Now
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

// ── Section ──────────────────────────────────────────────────────────────
export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-brand-secondary py-20 sm:py-28"
    >
      {/* ── Background grid ───────────────────────────────────────────── */}
      <div aria-hidden className="absolute inset-0 hero-grid opacity-20 pointer-events-none" />

      {/* ── Ambient glow ──────────────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-brand-primary/6 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-brand-accent/4 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section header ────────────────────────────────────────────── */}
        <div className="mb-14 flex flex-col items-center text-center gap-3">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full glass text-brand-primary">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
            What We Deliver
          </span>
          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-brand-white"
          >
            Our Core{" "}
            <span className="text-gradient">Services</span>
          </h2>
          <div className="h-1 w-14 rounded-full bg-brand-primary mx-auto" />
          <p className="text-base sm:text-lg text-brand-muted max-w-xl mx-auto leading-relaxed">
            From clean water to hot meals — SAHA covers the essentials that
            keep Tamale homes and businesses running.
          </p>
        </div>

        {/* ── Active services — 3-col grid ──────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.filter((s) => !s.comingSoon).map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        {/* ── Coming Soon — centered 2-col row ──────────────────────────── */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
          {SERVICES.filter((s) => s.comingSoon).map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i + 3} />
          ))}
        </div>

        {/* ── Bottom note ───────────────────────────────────────────────── */}
        <p className="text-center text-xs text-brand-muted/60 mt-10 font-medium tracking-wide">
          New services launching soon. Follow us on WhatsApp to be notified first.
        </p>
      </div>
    </section>
  );
}
