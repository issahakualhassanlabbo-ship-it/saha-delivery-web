"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  MessageCircle,
  ChevronDown,
  Package,
  Clock,
  MapPin,
  Star,
  ArrowRight,
} from "lucide-react";
import {
  WHATSAPP_ORDER_URL,
  WHATSAPP_DISPLAY,
  HERO_STATS,
  COMPANY_TAGLINE,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

// ── Icon map for dynamic stat icons ─────────────────────────────────────
const STAT_ICONS: Record<string, React.ElementType> = {
  Package, Clock, MapPin, Star,
};

function scrollToSection(href: string) {
  const id = href.replace("#", "");
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function HeroSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  // ── Stagger fade-up on mount ─────────────────────────────────────────
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".hero-reveal");
    els.forEach((el, i) => {
      el.style.animationDelay = `${i * 120}ms`;
      el.classList.add("animate-fade-up");
    });
  }, []);

  return (
    <section
      id="home"
      aria-label="Hero — SAHA COMPANY LIMITED"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden hero-gradient"
    >
      {/* ── Grid overlay ──────────────────────────────────────────────── */}
      <div className="absolute inset-0 hero-grid opacity-40 pointer-events-none" aria-hidden />

      {/* ── Ambient blobs ─────────────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none select-none absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-brand-primary/8 blur-3xl" />
        <div className="absolute bottom-10 left-10 w-64 h-64 rounded-full bg-brand-accent/5 blur-3xl" />
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-sky-500/4 blur-3xl" />
      </div>

      {/* ── Bottom gradient fade ─────────────────────────────────────── */}
      <div
        aria-hidden
        className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-brand-dark to-transparent pointer-events-none z-10"
      />

      {/* ──────────────────────────────────────────────────────────────────
          Main Content — Two-Column Split on Desktop
      ─────────────────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-10 md:pt-32 md:pb-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16 items-center">

          {/* ── LEFT: Video Background + Typography + CTAs ───────────── */}
          {/*
           * Container is `relative overflow-hidden` so the absolute-positioned
           * video and scrim are clipped to the column bounds.
           * Layer order (bottom → top):
           *   -z-10  <video>  — looping background footage
           *    z-0   <div>    — dark scrim for text contrast
           *    z-10  content  — all headings, body copy, buttons
           */}
          <div className="relative overflow-hidden rounded-2xl lg:rounded-none">

            {/* ── Background delivery loop video ────────────────────────
             *
             * VIDEO GENERATION PROMPT:
             * "A continuous, hyper-realistic cinematic tracking video of a
             *  fast-paced urban delivery loop in Tamale, Ghana during golden
             *  hour. 1st shot: Close-up of a finger tapping 'Confirm Order'
             *  on a smartphone screen showing a clean green and navy SAHA app.
             *  2nd shot: Smooth match-cut to a close-up of hands loading a
             *  neatly taped brown box into a large green insulated motorcycle
             *  delivery box branded with the white 'SAHA' logo. 3rd shot: A
             *  smooth, stabilization-gimbal tracking shot following the
             *  delivery rider on a black motorbike cruising safely down a
             *  local street with key Tamale landmarks out of focus in the
             *  background. 4th shot: The rider pulls up to a neat house gate,
             *  hands the exact box to a smiling young Ghanaian woman who nods
             *  happily. Smooth, high-contrast, professional 4k commercial
             *  style, 24fps, looping seamlessly."
             *
             * LOCAL ASSET PATH: /public/delivery-loop.mp4
             * Drop the generated .mp4 into /public/ and it will auto-load.
             * ──────────────────────────────────────────────────────────── */}
            <video
              src="/delivery-loop.mp4"
              autoPlay
              loop
              muted
              playsInline
              aria-hidden
              className="absolute inset-0 w-full h-full object-cover -z-10"
            />

            {/* ── Dark scrim — ensures text stays readable over any footage */}
            <div
              aria-hidden
              className="absolute inset-0 bg-slate-950/75 z-0"
            />

            {/* ── Text content — always above video + scrim ─────────────── */}
            <div className="relative z-10 flex flex-col py-10 px-6 lg:px-0 lg:py-0">

              {/* Eyebrow badge */}
              <div className="hero-reveal opacity-0-init mb-6 inline-flex items-center gap-2 glass px-4 py-2 rounded-full w-fit">
                <span className="w-2 h-2 rounded-full bg-brand-success animate-pulse" />
                <span className="text-xs font-semibold text-brand-muted uppercase tracking-widest">
                  Now Delivering in Tamale
                </span>
              </div>

              {/* Main Headline */}
              <h1
                ref={headlineRef}
                className="hero-reveal opacity-0-init text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.1] tracking-tight text-brand-white"
              >
                Fast and Reliable{" "}
                <span className="block mt-1 text-gradient">
                  Household Delivery
                </span>
                <span className="block">Services</span>
              </h1>

              {/* Tagline */}
              <p className="hero-reveal opacity-0-init mt-3 text-sm font-semibold tracking-[0.2em] uppercase text-brand-primary/80">
                {COMPANY_TAGLINE}
              </p>

              {/* Description */}
              <p className="hero-reveal opacity-0-init mt-5 text-base sm:text-lg text-brand-muted leading-relaxed max-w-lg">
                SAHA connects{" "}
                <strong className="text-brand-white/90 font-semibold">
                  households, students, and businesses
                </strong>{" "}
                with convenient water, food, and essentials delivery services{" "}
                <strong className="text-brand-white/90 font-semibold">in Tamale</strong>.
              </p>

              {/* Highlights */}
              <ul className="hero-reveal opacity-0-init mt-5 flex flex-wrap gap-x-5 gap-y-2" aria-label="Key highlights">
                {[
                  "✓ WhatsApp ordering",
                  "✓ No app download needed",
                  "✓ 7 days a week",
                ].map((item) => (
                  <li key={item} className="text-sm text-brand-muted">
                    <span className="text-brand-success font-bold">{item.split(" ")[0]}</span>{" "}
                    {item.slice(2)}
                  </li>
                ))}
              </ul>

              {/* CTA Buttons */}
              <div className="hero-reveal opacity-0-init mt-8 flex flex-col sm:flex-row gap-3">
                {/* Primary — WhatsApp */}
                <a
                  id="hero-cta-primary"
                  href={WHATSAPP_ORDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Contact SAHA on WhatsApp: ${WHATSAPP_DISPLAY}`}
                  className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl
                             bg-brand-primary text-white font-semibold text-sm sm:text-base
                             hover:bg-green-600 active:scale-95 transition-all duration-200
                             shadow-xl shadow-green-600/25 animate-pulse-glow"
                >
                  <MessageCircle className="w-5 h-5" strokeWidth={2.5} />
                  Contact Us: {WHATSAPP_DISPLAY}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </a>

                {/* Secondary — Learn More */}
                <button
                  id="hero-cta-secondary"
                  onClick={() => scrollToSection("#about")}
                  aria-label="Learn more about SAHA"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl
                             border border-white/15 text-brand-muted font-semibold text-sm sm:text-base
                             hover:border-brand-primary/40 hover:text-brand-white hover:bg-white/5
                             active:scale-95 transition-all duration-200"
                >
                  Learn More
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Hero Image ─────────────────────────────────────── */}
          <div className="hero-reveal opacity-0-init relative hidden lg:flex items-center justify-center">
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-2xl bg-brand-primary/10 blur-2xl scale-105" aria-hidden />

            {/* Green decorative corner accent */}
            <div
              aria-hidden
              className="absolute -top-3 -right-3 w-16 h-16 rounded-full bg-brand-primary/20 border border-brand-primary/30"
            />
            <div
              aria-hidden
              className="absolute -bottom-3 -left-3 w-10 h-10 rounded-full bg-brand-primary/15 border border-brand-primary/25"
            />

            {/* Image */}
            <div className="relative w-full max-w-lg aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl shadow-black/40 ring-1 ring-white/10">
              <Image
                src="/hero-rider.png"
                alt="SAHA delivery rider in action in Tamale"
                fill
                className="object-cover object-center"
                priority
                sizes="(max-width: 1024px) 0px, 50vw"
              />
              {/* Subtle gradient overlay to blend into navy at bottom */}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 via-transparent to-transparent"
              />
              {/* Live badge over image */}
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 glass px-3 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-brand-success animate-pulse" />
                <span className="text-xs font-semibold text-brand-white">Live — Delivering Now</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ──────────────────────────────────────────────────────────────────
          Stats Bar
      ─────────────────────────────────────────────────────────────────── */}
      <div className="relative z-10 w-full border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <ul
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-0 sm:divide-x sm:divide-white/8"
            aria-label="Key statistics"
          >
            {HERO_STATS.map(({ label, value, icon }, i) => {
              const Icon = STAT_ICONS[icon] ?? Package;
              return (
                <li
                  key={label}
                  className={cn(
                    "flex flex-col items-center text-center px-4 py-2",
                    "hero-reveal opacity-0-init"
                  )}
                  style={{ animationDelay: `${600 + i * 100}ms` }}
                >
                  <Icon className="w-5 h-5 text-brand-primary mb-1.5" strokeWidth={1.8} />
                  <span className="text-2xl font-extrabold text-brand-white tracking-tight">{value}</span>
                  <span className="text-xs text-brand-muted mt-0.5 font-medium">{label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* ── Scroll chevron ───────────────────────────────────────────── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center gap-1 text-brand-muted/50">
        <span className="text-[10px] uppercase tracking-widest font-medium">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </div>
    </section>
  );
}
