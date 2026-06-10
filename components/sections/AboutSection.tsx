import Image from "next/image";
import {
  Target,
  Heart,
  TrendingUp,
  MapPin,
  CheckCircle,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

// ── Value pillars ────────────────────────────────────────────────────────
const VALUES = [
  { icon: Heart,       label: "Community First" },
  { icon: Target,      label: "Reliability"      },
  { icon: TrendingUp,  label: "Growth-Focused"   },
  { icon: MapPin,      label: "Locally Rooted"   },
] as const;

// ── Key highlights shown alongside the body text ─────────────────────────
const HIGHLIGHTS = [
  "Serving households, students & businesses",
  "Tamale-based, community-led operation",
  "Expanding delivery zones continuously",
  "WhatsApp-first for frictionless ordering",
] as const;

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-brand-light py-20 sm:py-28"
    >
      {/* ── Subtle decorative shapes ──────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Large faint green arc top-right */}
        <div className="absolute -top-40 -right-40 w-[480px] h-[480px] rounded-full border-[40px] border-brand-primary/5" />
        {/* Small filled dot bottom-left */}
        <div className="absolute bottom-16 left-8 w-48 h-48 rounded-full bg-brand-primary/4 blur-2xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ════════════════════════════════════════════════════════════════
            Section header — centered above both columns
        ═══════════════════════════════════════════════════════════════════ */}
        <div className="text-center mb-14">
          <SectionHeader
            eyebrow="Who We Are"
            title="Delivering More Than"
            titleHighlight="Packages"
            align="center"
            light
          />
        </div>

        {/* ════════════════════════════════════════════════════════════════
            Two-column: Image LEFT · Copy RIGHT  (stacked on mobile)
        ═══════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── LEFT: Delivery interaction photo ─────────────────────── */}
          <div className="relative">
            {/* Decorative green border offset frame */}
            <div
              aria-hidden
              className="absolute -bottom-3 -right-3 w-full h-full rounded-xl border-2 border-brand-primary/20"
            />
            {/* Photo */}
            <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-xl shadow-black/15 ring-1 ring-brand-primary/10">
              <Image
                src="/delivery-interaction.png"
                alt="SAHA rider handing over a delivery to a satisfied customer in Tamale"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Subtle navy-to-transparent overlay at bottom for text legibility */}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-brand-secondary/30 via-transparent to-transparent"
              />
            </div>

            {/* Stats card floating over image bottom-left */}
            <div className="absolute -bottom-6 left-4 sm:left-8 glass rounded-2xl px-5 py-4 shadow-xl border border-white/10 backdrop-blur-md bg-brand-secondary/80">
              <p className="text-[10px] text-brand-muted uppercase tracking-widest font-semibold mb-1">On-Time Rate</p>
              <p className="text-2xl font-extrabold text-brand-primary leading-none">98%</p>
              <p className="text-[11px] text-brand-muted mt-0.5">Across all deliveries</p>
            </div>
          </div>

          {/* ── RIGHT: Text column ────────────────────────────────────── */}
          <div className="flex flex-col gap-7 lg:pt-0 pt-8">

            {/* ── Exact body copy ─────────────────────────────────────── */}
            <p className="text-brand-muted text-base sm:text-lg leading-relaxed">
              SAHA is a localized household logistics startup focused on improving
              access to water, food, and essential supplies through reliable delivery
              services in{" "}
              <strong className="text-brand-secondary font-semibold">Tamale and beyond</strong>.
              Our goal is to make everyday living easier through{" "}
              <strong className="text-brand-secondary font-semibold">
                community-centered logistics solutions
              </strong>
              .
            </p>

            {/* ── Highlights checklist ─────────────────────────────────── */}
            <ul className="flex flex-col gap-2.5" aria-label="Key highlights">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-brand-muted">
                  <CheckCircle
                    className="w-4 h-4 text-brand-success mt-0.5 shrink-0"
                    strokeWidth={2.5}
                  />
                  {item}
                </li>
              ))}
            </ul>

            {/* ── Values pill row ──────────────────────────────────────── */}
            <div className="flex flex-wrap gap-2.5 pt-2" aria-label="Core values">
              {VALUES.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full
                             bg-brand-primary/10 border border-brand-primary/20
                             text-xs font-semibold text-brand-primary"
                >
                  <Icon className="w-3.5 h-3.5" strokeWidth={2.5} />
                  {label}
                </span>
              ))}
            </div>

            {/* ── Mission callout card ─────────────────────────────────── */}
            <div className="rounded-2xl bg-brand-secondary p-6 shadow-xl shadow-brand-secondary/20 border border-brand-primary/15">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-primary mb-2">
                Our Mission
              </p>
              <p className="text-brand-white font-semibold text-base leading-snug">
                &ldquo;Making everyday living easier through community-centered logistics.&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* ── Extra stats row below two columns ─────────────────────────── */}
        <div className="mt-16 pt-10 border-t border-slate-200/60 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { value: "1,000+", label: "Happy Customers"  },
            { value: "200+",   label: "Deliveries / Day" },
            { value: "5+",     label: "Zones in Tamale"  },
            { value: "98%",    label: "On-Time Rate"     },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-extrabold text-brand-secondary tracking-tight">{value}</p>
              <p className="text-xs text-brand-muted mt-1 font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
