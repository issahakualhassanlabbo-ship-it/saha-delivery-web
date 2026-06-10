"use client";

import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import { WHATSAPP_ORDER_URL, WHATSAPP_DISPLAY } from "@/lib/constants";

// ── Tooltip copy ────────────────────────────────────────────────────────
const TOOLTIP_TEXT = "Chat with us on WhatsApp";
const CTA_TEXT     = "Order Now on WhatsApp";

export default function WhatsAppWidget() {
  // Show widget only after a brief delay so it doesn't compete with the
  // hero section entrance animations on first load
  const [visible, setVisible] = useState(false);
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Slide in after 2.5 s
    const showTimer = setTimeout(() => setVisible(true), 2500);
    // Auto-open tooltip hint once, 4 s after widget appears
    const tipTimer  = setTimeout(() => {
      setTooltipOpen(true);
      // Auto-dismiss tooltip after 4 s
      setTimeout(() => setTooltipOpen(false), 4000);
    }, 6500);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(tipTimer);
    };
  }, []);

  if (dismissed) return null;

  return (
    /* ── Fixed anchor — floats above every section ───────────────────── */
    <div
      className={`fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2
                  transition-all duration-500
                  ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"}`}
      role="complementary"
      aria-label="WhatsApp quick-order widget"
    >

      {/* ── Tooltip / mini CTA card ──────────────────────────────────── */}
      <div
        aria-hidden={!tooltipOpen}
        className={`flex items-center gap-3 bg-white rounded-2xl shadow-2xl shadow-black/20
                    px-4 py-3 max-w-[220px] border border-slate-100
                    transition-all duration-300 origin-bottom-right
                    ${tooltipOpen
                      ? "opacity-100 scale-100 translate-y-0"
                      : "opacity-0 scale-95 translate-y-2 pointer-events-none"}`}
      >
        {/* WhatsApp green dot */}
        <span className="shrink-0 w-2.5 h-2.5 rounded-full bg-[#00A651] animate-pulse" />
        <div className="flex flex-col leading-snug">
          <p className="text-[12px] font-bold text-slate-800">{CTA_TEXT}</p>
          <p className="text-[10px] text-slate-500 mt-0.5">{WHATSAPP_DISPLAY} · WhatsApp only</p>
        </div>
        {/* Dismiss tooltip */}
        <button
          onClick={() => setTooltipOpen(false)}
          aria-label="Dismiss tooltip"
          className="ml-1 text-slate-400 hover:text-slate-600 transition-colors shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* ── Widget button row ────────────────────────────────────────── */}
      <div className="flex items-center gap-2">

        {/* Dismiss button — tiny ✕ to fully hide widget */}
        <button
          onClick={() => setDismissed(true)}
          aria-label="Hide WhatsApp widget"
          className="w-6 h-6 rounded-full bg-slate-700/80 backdrop-blur-sm
                     flex items-center justify-center
                     text-white/70 hover:text-white hover:bg-slate-600
                     transition-all duration-200 shadow-md self-start mt-1"
        >
          <X className="w-3 h-3" />
        </button>

        {/* ── Main WhatsApp FAB ──────────────────────────────────────── */}
        <a
          id="whatsapp-widget-fab"
          href={WHATSAPP_ORDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open WhatsApp to order from SAHA — ${WHATSAPP_DISPLAY}`}
          title={TOOLTIP_TEXT}
          onClick={() => setTooltipOpen(false)}
          onMouseEnter={() => setTooltipOpen(true)}
          onMouseLeave={() => setTooltipOpen(false)}
          className="group relative flex items-center justify-center
                     w-16 h-16 rounded-full
                     bg-[#00A651] text-white
                     shadow-xl shadow-[#00A651]/40
                     hover:bg-[#00934a] hover:scale-110 hover:shadow-2xl hover:shadow-[#00A651]/50
                     active:scale-95
                     transition-all duration-300"
        >
          {/* Outer pulse ring */}
          <span
            aria-hidden
            className="absolute inset-0 rounded-full bg-[#00A651]/40 animate-ping"
          />
          {/* Secondary soft ring */}
          <span
            aria-hidden
            className="absolute inset-[-6px] rounded-full border-2 border-[#00A651]/20
                       group-hover:border-[#00A651]/40 transition-colors duration-300"
          />

          {/* Icon */}
          <MessageCircle
            className="relative z-10 w-7 h-7 drop-shadow-sm
                       group-hover:rotate-[-8deg] transition-transform duration-200"
            strokeWidth={2}
            fill="white"
            stroke="#00A651"
          />
        </a>
      </div>
    </div>
  );
}
