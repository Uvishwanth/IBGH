"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { BRAND, NAVIGATION } from "@/data/siteContent";

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobilePath, setMobilePath] = useState(null);

  const mobileOpen = mobilePath === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isOverDarkHero = !scrolled && !mobileOpen;

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full px-4 sm:px-6 transition-all duration-300 ${isOverDarkHero
          ? "bg-forest-dark/45 text-white backdrop-blur-md border border-white/10"
          : "bg-white/90 text-charcoal backdrop-blur-xl border border-stone shadow-[0_14px_40px_-18px_rgba(23,37,31,0.22)]"
          }`}
      >
        {/* Brand Lockup */}
        <Link
          href="/"
          className="group flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
        >
          <Image
            src={BRAND.logo}
            alt={BRAND.logoAlt}
            width={836}
            height={381}
            preload={true}
            className="h-9 w-auto sm:h-10 transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Desktop Navigation (direct links, no dropdowns) */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 xl:flex"
        >
          {NAVIGATION.items.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${active
                  ? isOverDarkHero
                    ? "bg-white/12 text-champagne"
                    : "bg-ivory text-forest font-semibold"
                  : isOverDarkHero
                    ? "text-white/85 hover:text-white hover:bg-white/10"
                    : "text-charcoal/80 hover:text-forest hover:bg-ivory"
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <Link
            href={NAVIGATION.cta.href}
            className={`hidden items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-[0.04em] transition-all duration-300 sm:inline-flex ${isOverDarkHero
              ? "bg-white/12 text-white border border-white/20 backdrop-blur-md hover:bg-champagne hover:text-forest-dark hover:border-champagne"
              : "pill-champagne-btn"
              }`}
          >
            <span>{NAVIGATION.cta.label}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-site-navigation"
            onClick={() =>
              setMobilePath((prev) => (prev === pathname ? null : pathname))
            }
            className={`grid h-10 w-10 place-items-center rounded-full border xl:hidden ${isOverDarkHero
              ? "border-white/20 bg-white/10 text-white"
              : "border-stone bg-ivory text-charcoal"
              }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-site-navigation"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mx-auto mt-2 max-w-7xl overflow-hidden rounded-3xl border border-stone bg-surface p-5 text-charcoal shadow-2xl xl:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAVIGATION.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-2xl px-4 py-2.5 text-sm font-medium ${isActive(item.href)
                    ? "bg-ivory font-semibold text-forest"
                    : "text-charcoal hover:bg-ivory"
                    }`}
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href={NAVIGATION.cta.href}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full pill-champagne-btn px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em]"
              >
                <span>{NAVIGATION.cta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
