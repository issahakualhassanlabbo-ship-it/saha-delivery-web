import {
  Heart,
  ShieldCheck,
  Tag,
  MapPin,
  Lightbulb,
  ArrowRight,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { WHATSAPP_ORDER_URL } from "@/lib/constants";

// ── Feature data ─────────────────────────────────────────────────────────
const FEATURES = [
  {
    id: "community",
    icon: Heart,
    title: "Community-Centered Delivery",
    description:
      "We are not just a delivery company — we are part of the Tamale community. Every order we fulfill strengthens the local economy and supports our neighbors.",
    accent: "text-rose-400",
    bg: "bg-rose-500/10 border-rose-500/20",
    glow: "group-hover:shadow-rose-500/15",
    featured: true,
  },
  {
    id: "reliable",
    icon: ShieldCheck,
    title: "Reliable & Trusted Service",
    description:
      "Our riders are verified, our process is consistent, and our commitment to punctuality is unwavering. You can count on SAHA every single time.",
    accent: "text-brand-primary",
    bg: "bg-brand-primary/10 border-brand-primary/20",
    glow: "group-hover:shadow-brand-primary/15",
    featured: false,
  },
  {
    id: "affordable",
    icon: Tag,
    title: "Affordable Convenience",
    description:
      "Premium delivery without premium pricing. We believe convenience should be accessible to every household, student, and small business in Tamale.",
    accent: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20",
    glow: "group-hover:shadow-emerald-500/15",
    featured: false,
  },
  {
    id: "local",
    icon: MapPin,
    title: "Designed for Local Urban Needs",
    description:
      "Built specifically for Tamale's streets, markets, and neighborhoods — not a copy-paste of big-city apps. We understand where you live.",
    accent: "text-sky-400",
    bg: "bg-sky-500/10 border-sky-500/20",
    glow: "group-hover:shadow-sky-500/15",
    featured: false,
  },
  {
    id: "youth",
    icon: Lightbulb,
    title: "Youth-Driven Innovation",
    description:
      "Powered by young, passionate Ghanaian innovators who believe technology can solve everyday problems for their own generation — starting right here.",
    accent: "text-brand-accent",
    bg: "bg-brand-accent/10 border-brand-accent/20",
    glow: "group-hover:shadow-brand-accent/15",
    featured: false,
  },
] as const;

// ── FeatureCard ──────────────────────────────────────────────────────────
interface FeatureCardProps {
  feature: (typeof FEATURES)[number];
  index: number;
}

function FeatureCard({ feature, index }: FeatureCardProps) {
  const Icon = feature.icon;

  return (
    <article
      aria-label={feature.title}
      className={cn(
        "group relative flex flex-col gap-4 rounded-2xl border p-6 transition-all duration-300",
        "hover:-translate-y-1 hover:shadow-xl",
        feature.featured
          ? "border-brand-primary/30 bg-white/8 ring-1 ring-brand-primary/20"
          : "border-white/10 bg-white/4 hover:border-white/20 hover:bg-white/6",
        feature.glow
      )}
      style={{ animationDelay: `${index * 90}ms` }}
    >
      {/* Featured crown badge */}
      {feature.featured && (
        <div className="absolute -top-3 left-5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-primary text-white text-[10px] font-bold uppercase tracking-widest shadow-lg">
          <Star className="w-3 h-3" fill="currentColor" />
          Our Core Value
        </div>
      )}

      {/* Left accent bar */}
      <div
        aria-hidden
        className={cn(
          "absolute left-0 top-6 bottom-6 w-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300",
          feature.featured ? "opacity-100" : "",
          feature.accent.replace("text-", "bg-")
        )}
      />

      {/* Icon */}
      <div
        className={cn(
          "inline-flex items-center justify-center w-12 h-12 rounded-xl border shrink-0",
          feature.bg,
          "group-hover:scale-105 transition-transform duration-200"
        )}
      >
        <Icon className={cn("w-6 h-6", feature.accent)} strokeWidth={1.8} />
      </div>

      {/* Text */}
      <div className="flex flex-col gap-2">
        <h3 className="text-base font-bold text-brand-white leading-snug">
          {feature.title}
        </h3>
        <p className="text-sm text-brand-muted leading-relaxed">
          {feature.description}
        </p>
      </div>
    </article>
  );
}

// ── Section ──────────────────────────────────────────────────────────────
export default function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-heading"
      className="relative overflow-hidden bg-brand-secondary py-20 sm:py-28"
    >
      {/* ── Background decoration ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Subtle grid */}
        <div className="absolute inset-0 hero-grid opacity-15" />
        {/* Glow top center */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-48 bg-brand-primary/8 blur-3xl rounded-full" />
        {/* Glow bottom right */}
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-brand-accent/5 blur-3xl" />
        {/* Decorative rings */}
        <div className="absolute top-1/2 -right-32 -translate-y-1/2 w-[360px] h-[360px] rounded-full border border-brand-primary/8" />
        <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-[240px] h-[240px] rounded-full border border-brand-primary/5" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section header ────────────────────────────────────────────── */}
        <div className="flex flex-col items-center text-center gap-3 mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full glass text-brand-primary">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
            Our Promise to You
          </span>
          <h2
            id="why-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-brand-white"
          >
            Why Choose{" "}
            <span className="text-gradient">SAHA?</span>
          </h2>
          <div className="h-1 w-14 rounded-full bg-brand-primary mx-auto" />
          <p className="text-base sm:text-lg text-brand-muted max-w-xl mx-auto leading-relaxed">
            Five reasons thousands of homes and businesses in Tamale trust SAHA
            with their everyday delivery needs.
          </p>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            Feature grid:
              Desktop  → 3 on row 1, then featured(1) + 1 centered on row 2
              Tablet   → 2-col grid
              Mobile   → 1-col stacked
        ═══════════════════════════════════════════════════════════════════ */}

        {/* First 3 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.slice(0, 3).map((f, i) => (
            <FeatureCard key={f.id} feature={f} index={i} />
          ))}
        </div>

        {/* Last 2 cards — centered */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
          {FEATURES.slice(3).map((f, i) => (
            <FeatureCard key={f.id} feature={f} index={i + 3} />
          ))}
        </div>

        {/* ── Testimonial pull-quote ─────────────────────────────────────── */}
        <div className="mt-14 max-w-2xl mx-auto text-center glass rounded-2xl px-8 py-8 border border-white/8">
          <div className="flex justify-center gap-0.5 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-4 h-4 text-brand-accent"
                fill="currentColor"
              />
            ))}
          </div>
          <blockquote className="text-base sm:text-lg font-medium text-brand-white/90 leading-relaxed italic">
            &ldquo;SAHA saved me so much time. I now get my water and groceries
            delivered while I focus on my business. Fast, reliable, and always
            on time.&rdquo;
          </blockquote>
          <p className="mt-4 text-sm text-brand-muted font-semibold">
            — A satisfied SAHA customer, Tamale
          </p>
        </div>

        {/* ── Bottom CTA ────────────────────────────────────────────────── */}
        <div className="mt-10 flex justify-center">
          <a
            id="why-cta-whatsapp"
            href={WHATSAPP_ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand-primary text-white font-semibold text-sm
                       hover:bg-green-600 active:scale-95 transition-all duration-200 shadow-lg shadow-green-600/20"
          >
            Experience It Yourself
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
