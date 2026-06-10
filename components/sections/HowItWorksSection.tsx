"use client";

import Image from "next/image";
import { MessageCircle, UserCheck, PackageCheck, ArrowRight, Zap } from "lucide-react";
import { WHATSAPP_ORDER_URL } from "@/lib/constants";

// ── Step data ────────────────────────────────────────────────────────────
const STEPS = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Place Your Order",
    description:
      "Send us a message on WhatsApp with your delivery request — no app needed, no sign-ups. Just tap and send.",
    detail: "Via WhatsApp · Takes 30 seconds",
    iconColor: "text-sky-400",
    iconBg: "bg-sky-500/10 border-sky-500/20",
    badgeBg: "bg-sky-500/15 text-sky-300 border-sky-500/25",
    // ──────────────────────────────────────────────────────────────────────
    // Image: "A crisp, hyper-realistic close-up photo of a person's hands
    // holding a modern smartphone outdoors in Tamale, Ghana. The screen shows
    // an open WhatsApp chat interface with a clearly typed message addressed
    // to SAHA asking for a household delivery. In the warm, soft-focus
    // background, the natural earthy tones and soft daylight of a local
    // neighborhood are visible. Sharp focus on the phone screen and thumbs,
    // creating a highly relatable, friction-free ordering vibe."
    // ──────────────────────────────────────────────────────────────────────
    image: "/how-step-1.png",
    imageAlt: "Person typing a WhatsApp order to SAHA on their smartphone in Tamale",
  },
  {
    number: "02",
    icon: UserCheck,
    title: "SAHA Assigns a Rider",
    description:
      "Our team immediately confirms your order and dispatches a verified, trusted local rider to handle your delivery.",
    detail: "Confirmed within minutes",
    iconColor: "text-brand-primary",
    iconBg: "bg-brand-primary/10 border-brand-primary/20",
    badgeBg: "bg-brand-primary/15 text-green-300 border-brand-primary/25",
    // ──────────────────────────────────────────────────────────────────────
    // Image: "A dynamic, real-world action shot from a first-person or close
    // perspective of a smartphone securely mounted onto the handlebars of a
    // black commuter motorcycle. The phone screen is brightly illuminated,
    // displaying an active 'New Delivery Task Assigned - SAHA Logistics'
    // notification banner with a map snippet. A rider's hand, wearing a
    // protective black leather riding glove, is captured mid-air about to tap
    // the screen. The background shows a slightly blurred Tamale street during
    // the daytime."
    // ──────────────────────────────────────────────────────────────────────
    image: "/how-step-2.png",
    imageAlt: "SAHA rider receiving a new delivery task notification on a handlebar-mounted phone",
  },
  {
    number: "03",
    icon: PackageCheck,
    title: "Delivered to You",
    description:
      "Your order arrives quickly and conveniently at your doorstep. Fast, safe, and exactly as requested.",
    detail: "Delivered fast · Every time",
    iconColor: "text-brand-success",
    iconBg: "bg-brand-success/10 border-brand-success/20",
    badgeBg: "bg-brand-success/15 text-green-300 border-brand-success/25",
    // ──────────────────────────────────────────────────────────────────────
    // Image: "A bright, joyful lifestyle photograph capturing the moment of
    // arrival at a residential compound gate in Tamale, Ghana. A professional
    // Ghanaian delivery rider wearing a vibrant leaf-green safety vest and a
    // solid green helmet is smiling warmly as he extends a neatly packaged
    // cardboard box forward. The warm afternoon sun casts a golden glow over
    // the scene, highlighting a completely seamless, safe, and trustworthy
    // final delivery experience."
    // ──────────────────────────────────────────────────────────────────────
    image: "/how-step-3.png",
    imageAlt: "SAHA rider smiling and handing over a packaged delivery at a compound gate in Tamale",
  },
] as const;

// ── StepCard ─────────────────────────────────────────────────────────────
interface StepCardProps {
  step: (typeof STEPS)[number];
  index: number;
  isLast: boolean;
}

function StepCard({ step, isLast }: StepCardProps) {
  const Icon = step.icon;

  return (
    <article
      aria-label={`Step ${step.number}: ${step.title}`}
      className="group relative flex flex-col rounded-2xl border border-slate-200/70 bg-white
                 shadow-md shadow-slate-200/80 hover:shadow-xl hover:shadow-slate-200/90
                 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
    >
      {/* ── Step number badge — absolute top-left over image ────────── */}
      <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-1.5 px-2.5 py-1
                      rounded-full bg-brand-dark/80 backdrop-blur-sm border border-white/10">
        <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-primary">
          Step {step.number}
        </span>
      </div>

      {/* ── Top: Photo — aspect-[4/3] ──────────────────────────────── */}
      <div className="relative w-full aspect-[4/3] overflow-hidden shrink-0">
        <Image
          src={step.image}
          alt={step.imageAlt}
          fill
          className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {/* Gradient fade into card body */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"
        />
      </div>

      {/* ── Bottom: Content ────────────────────────────────────────── */}
      <div className="flex flex-col gap-4 p-6">

        {/* Icon + Title row */}
        <div className="flex items-center gap-3">
          <div
            className={`shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-xl border
                        ${step.iconBg} group-hover:scale-105 transition-transform duration-200`}
          >
            <Icon className={`w-5 h-5 ${step.iconColor}`} strokeWidth={2} />
          </div>
          <h3 className="text-base font-bold text-brand-secondary leading-snug">{step.title}</h3>
        </div>

        {/* Description */}
        <p className="text-sm text-brand-muted leading-relaxed">{step.description}</p>

        {/* Detail chip */}
        <div
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-semibold w-fit
                      ${step.badgeBg}`}
        >
          <Zap className="w-3 h-3" strokeWidth={2.5} />
          {step.detail}
        </div>
      </div>

      {/* ── Connector arrow (desktop only, not on last card) ─────── */}
      {!isLast && (
        <div
          aria-hidden
          className="absolute -right-5 top-[calc(50%-20px)] z-30 hidden lg:flex
                     items-center justify-center w-10 h-10 rounded-full
                     bg-brand-dark border border-brand-primary/30 shadow-lg shadow-brand-primary/20"
        >
          <ArrowRight className="w-4 h-4 text-brand-primary" strokeWidth={2.5} />
        </div>
      )}
    </article>
  );
}

// ── Section ───────────────────────────────────────────────────────────────
export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="relative overflow-hidden bg-brand-light py-20 sm:py-28"
    >
      {/* ── Decorative background shapes ─────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-primary/30 to-transparent" />
        <div className="absolute -bottom-32 -left-32 w-[420px] h-[420px] rounded-full border-[48px] border-brand-primary/5" />
        <div className="absolute top-16 right-8 w-56 h-56 rounded-full bg-brand-primary/4 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section header ────────────────────────────────────────────── */}
        <div className="flex flex-col items-center text-center gap-3 mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]
                           px-3.5 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary border border-brand-primary/20">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
            Simple Process
          </span>
          <h2
            id="how-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-brand-secondary"
          >
            How It{" "}
            <span className="text-gradient">Works</span>
          </h2>
          <div className="h-1 w-14 rounded-full bg-brand-primary mx-auto" />
          <p className="text-base sm:text-lg text-brand-muted max-w-xl mx-auto leading-relaxed">
            Getting a delivery from SAHA is as easy as sending a WhatsApp
            message. Three simple steps — that&apos;s all it takes.
          </p>
        </div>

        {/* ── Step cards grid ────────────────────────────────────────────
            3 equal columns on desktop, stacked on mobile.
            Connector arrows sit between cards via absolute positioning.
        ─────────────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {STEPS.map((step, i) => (
            <StepCard
              key={step.number}
              step={step}
              index={i}
              isLast={i === STEPS.length - 1}
            />
          ))}
        </div>

        {/* ── Mobile step connectors ─────────────────────────────────── */}
        <div className="flex flex-col items-center gap-1 my-1 md:hidden" aria-hidden>
          {/* Visual separator between stacked cards on mobile — handled by gap */}
        </div>

        {/* ── Bottom CTA ────────────────────────────────────────────────── */}
        <div className="mt-14 flex flex-col items-center gap-4 text-center">
          <p className="text-sm text-brand-muted">
            Ready to experience it yourself?
          </p>
          <a
            id="hiw-cta-whatsapp"
            href={WHATSAPP_ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand-primary text-white font-semibold text-sm
                       hover:bg-green-600 active:scale-95 transition-all duration-200 shadow-lg shadow-green-600/25"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={2.5} />
            Start Your First Delivery
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
