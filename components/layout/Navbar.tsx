"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Menu, X, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS, WHATSAPP_ORDER_URL, WHATSAPP_DISPLAY } from "@/lib/constants";

export default function Navbar() {
  const [isScrolled, setIsScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen]     = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // ── Scroll listener for navbar bg + active section ──────────────────
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Determine which section is in view
      const sections = NAV_LINKS.map((l) => l.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Close mobile menu on resize to desktop ───────────────────────────
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // ── Smooth scroll helper ─────────────────────────────────────────────
  const scrollTo = useCallback((href: string) => {
    setMobileOpen(false);
    const id  = href.replace("#", "");
    const el  = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <>
      {/* ── Top Bar ──────────────────────────────────────────────────── */}
      <header
        id="navbar"
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          isScrolled
            ? "glass-dark py-3 shadow-lg shadow-black/30"
            : "bg-transparent py-5"
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* ── Logo ───────────────────────────────────────────────── */}
          <button
            onClick={() => scrollTo("#home")}
            id="nav-logo"
            aria-label="SAHA COMPANY LIMITED — go to top"
            className="relative flex items-center focus:outline-none group"
          >
            {/* White pill background so logo reads clearly on dark navbar */}
            <div className="relative flex items-center justify-center rounded-xl bg-white px-2 py-1 shadow-md group-hover:shadow-lg transition-shadow duration-200">
              <Image
                src="/logo.jpg"
                alt="SAHA COMPANY LIMITED"
                width={120}
                height={48}
                className="h-10 w-auto object-contain"
                priority
              />
              {/* Live green dot */}
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-brand-success rounded-full ring-2 ring-brand-dark animate-pulse" />
            </div>
          </button>

          {/* ── Desktop Nav Links ───────────────────────────────────── */}
          <ul className="hidden md:flex items-center gap-1" role="menubar">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <li key={link.href} role="none">
                  <button
                    role="menuitem"
                    id={`nav-link-${link.href.replace("#", "")}`}
                    onClick={() => scrollTo(link.href)}
                    className={cn(
                      "px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200",
                      isActive
                        ? "text-brand-primary bg-brand-primary/10"
                        : "text-brand-muted hover:text-brand-white hover:bg-white/5"
                    )}
                  >
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* ── Desktop CTA ─────────────────────────────────────────── */}
          <a
            id="nav-cta-order"
            href={WHATSAPP_ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-primary text-white text-sm font-semibold
                       hover:bg-green-600 active:scale-95 transition-all duration-200 animate-pulse-glow shadow-lg shadow-green-600/20"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={2.5} />
            Order Now
          </a>

          {/* ── Mobile Hamburger ────────────────────────────────────── */}
          <button
            id="nav-mobile-toggle"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 text-brand-muted hover:text-brand-white hover:border-brand-primary/40 transition-all duration-200"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {/* ── Mobile Drawer ───────────────────────────────────────────── */}
        {mobileOpen && (
          <div
            id="nav-mobile-menu"
            className="md:hidden animate-slide-down border-t border-white/5 mt-2"
          >
            <div className="glass-dark px-4 pt-3 pb-5 space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <button
                    key={link.href}
                    id={`nav-mobile-${link.href.replace("#", "")}`}
                    onClick={() => scrollTo(link.href)}
                    className={cn(
                      "w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                      isActive
                        ? "text-brand-primary bg-brand-primary/10"
                        : "text-brand-muted hover:text-brand-white hover:bg-white/5"
                    )}
                  >
                    {link.label}
                  </button>
                );
              })}

              {/* WhatsApp CTA in drawer */}
              <div className="pt-3 border-t border-white/5">
                <a
                  id="nav-mobile-cta"
                  href={WHATSAPP_ORDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-brand-primary text-white font-semibold text-sm hover:bg-green-600 transition-colors duration-200"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={2.5} />
                  Order Now · {WHATSAPP_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
