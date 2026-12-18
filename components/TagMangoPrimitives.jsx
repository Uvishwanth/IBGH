"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  FileSpreadsheet,
  Layers,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import WatermarkPattern from "@/components/WatermarkPattern";

const EASE = [0.22, 1, 0.36, 1];

/**
 * Curved dark hero inspired by TagMango's cinematic rounded-bottom bookend hero,
 * combining subtle background visual slices, two-tone editorial typography, pill CTAs,
 * and a centered floating scroll indicator.
 */
export function CurvedDarkHero({
  eyebrow,
  titlePrefix,
  titleAccent,
  subtitle,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  metrics = [],
  scrollTarget = "#content-start",
  backdropImages = [
    "/images/studio-desk.jpg",
    "/images/aparna-founder.png",
    "/images/material-library.jpg",
    "/images/home-living.jpg",
    "/images/materials-still-life.jpg",
  ],
}) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const stripY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section className="relative bg-ivory pb-8">
      <div
        ref={heroRef}
        className="relative overflow-hidden rounded-b-[36px] sm:rounded-b-[52px] bg-forest-dark text-white pt-32 pb-20 sm:pt-40 sm:pb-24 shadow-[0_24px_60px_-25px_rgba(23,37,31,0.45)]"
      >
        {/* Dimmed Vertical Slice Visual Backdrop */}
        <motion.div
          style={{ y: stripY }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid grid-cols-3 sm:grid-cols-5 gap-1.5 opacity-30"
        >
          {backdropImages.map((src, idx) => (
            <div
              key={`${src}-${idx}`}
              className={`relative h-full w-full overflow-hidden ${
                idx >= 3 ? "hidden sm:block" : ""
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="25vw"
                className={`object-cover ${
                  src.includes("aparna") ? "object-top" : "object-center"
                }`}
              />
            </div>
          ))}
        </motion.div>

        {/* Smooth Radial & Vertical Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-forest-dark/75 via-forest-dark/80 to-forest-dark"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(60% 55% at 50% 42%, rgba(23,37,31,0.88) 0%, rgba(23,37,31,0.25) 100%)",
          }}
        />

        <motion.div
          style={{ y: contentY }}
          className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8"
        >
          {eyebrow && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-champagne/35 bg-white/8 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne backdrop-blur-md"
            >
              <span>{eyebrow}</span>
            </motion.div>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
            className="mt-6 font-serif text-4xl leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]"
          >
            {titlePrefix}{" "}
            {titleAccent && (
              <span className="italic text-champagne">{titleAccent}</span>
            )}
          </motion.h1>

          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
              className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg"
            >
              {subtitle}
            </motion.p>
          )}

          {(primaryCtaLabel || secondaryCtaLabel) && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: EASE }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
            >
              {primaryCtaLabel && primaryCtaHref && (
                <Link
                  href={primaryCtaHref}
                  className="group inline-flex items-center gap-2.5 rounded-full pill-champagne-btn px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] transition-all"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              )}

              {secondaryCtaLabel && secondaryCtaHref && (
                <Link
                  href={secondaryCtaHref}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md transition-colors hover:border-champagne hover:bg-white/15"
                >
                  <span>{secondaryCtaLabel}</span>
                </Link>
              )}
            </motion.div>
          )}

          {metrics.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease: EASE }}
              className="mx-auto mt-12 grid max-w-3xl gap-6 border-t border-white/12 pt-8 sm:grid-cols-3"
            >
              {metrics.map((metric) => (
                <div key={metric.label} className="text-center">
                  <p className="font-serif text-2xl text-champagne sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/65">
                    {metric.label}
                  </p>
                </div>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Floating Circular Scroll Pill on Curved Seam */}
      <div className="relative z-20 -mt-6 flex justify-center">
        <a
          href={scrollTarget}
          aria-label="Scroll to explore"
          className="grid h-12 w-12 place-items-center rounded-full border-4 border-ivory bg-champagne text-forest-dark shadow-lg transition-transform duration-300 hover:scale-105"
        >
          <ArrowDown className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

/**
 * Miniature structured UI/Document mockups for WarmGlowStage & Bento cards.
 * Uses only structural labels and verified IBGH framework points (never fake stats).
 */
export function StageMockupPreview({ variant = "profit" }) {
  if (variant === "profit") {
    return (
      <div className="rounded-[22px] border border-stone bg-ivory p-4 sm:p-5 shadow-inner">
        <div className="flex items-center justify-between border-b border-stone pb-3">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-forest text-white">
              <TrendingUp className="h-3.5 w-3.5" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-charcoal">
              BOQ &amp; Margin Clarity Sheet
            </span>
          </div>
          <span className="rounded-full bg-surface px-2.5 py-1 text-[10px] font-semibold text-forest border border-stone">
            Profit Level
          </span>
        </div>

        <div className="mt-4 space-y-2.5">
          {[
            { row: "Design & Specification Scope", col: "Itemised", status: "Defined" },
            { row: "Material & Hardware Grades", col: "Core + Finish", status: "Verified" },
            { row: "Exclusions & Assumptions", col: "Line-by-Line", status: "Clear" },
            { row: "Payment Milestone Alignment", col: "Stage-Linked", status: "Protected" },
          ].map((item) => (
            <div
              key={item.row}
              className="flex items-center justify-between rounded-xl bg-surface px-3.5 py-2.5 border border-stone/70 text-xs"
            >
              <span className="font-semibold text-charcoal">{item.row}</span>
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline text-muted-grey">
                  {item.col}
                </span>
                <span className="rounded-full bg-ivory px-2.5 py-0.5 text-[10px] font-semibold text-forest">
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "control") {
    return (
      <div className="rounded-[22px] border border-stone bg-ivory p-4 sm:p-5 shadow-inner">
        <div className="flex items-center justify-between border-b border-stone pb-3">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-forest text-white">
              <Layers className="h-3.5 w-3.5" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-charcoal">
              Site SOP &amp; Vendor Control
            </span>
          </div>
          <span className="rounded-full bg-surface px-2.5 py-1 text-[10px] font-semibold text-forest border border-stone">
            Control Level
          </span>
        </div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {[
            { gate: "01 · Briefing Gate", detail: "Client sign-off before CAD" },
            { gate: "02 · Procurement Log", detail: "Vendor specs & lead times" },
            { gate: "03 · Site Execution", detail: "Trade dependency sequence" },
            { gate: "04 · Handover Snag", detail: "Quality & checklist review" },
          ].map((card) => (
            <div
              key={card.gate}
              className="rounded-xl border border-stone/70 bg-surface p-3"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest">
                {card.gate}
              </p>
              <p className="mt-1 text-xs font-medium text-charcoal">
                {card.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "growth") {
    return (
      <div className="rounded-[22px] border border-stone bg-ivory p-4 sm:p-5 shadow-inner">
        <div className="flex items-center justify-between border-b border-stone pb-3">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-forest text-white">
              <ShieldCheck className="h-3.5 w-3.5" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-charcoal">
              Leadership &amp; Scaling Rhythm
            </span>
          </div>
          <span className="rounded-full bg-surface px-2.5 py-1 text-[10px] font-semibold text-forest border border-stone">
            Growth Level
          </span>
        </div>

        <div className="mt-4 space-y-2.5">
          {[
            "Role clarity across design, sales & site execution",
            "Structured client qualification & business development",
            "One-to-one bottleneck diagnosis & strategic review",
          ].map((line, i) => (
            <div
              key={line}
              className="flex items-center gap-3 rounded-xl border border-stone/70 bg-surface px-3.5 py-3 text-xs font-medium text-charcoal"
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-forest-dark text-[10px] font-bold text-champagne">
                0{i + 1}
              </span>
              <span>{line}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[22px] border border-stone bg-ivory p-4 sm:p-5 shadow-inner">
      <div className="flex items-center justify-between border-b border-stone pb-3">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-forest text-white">
            <FileSpreadsheet className="h-3.5 w-3.5" />
          </span>
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-charcoal">
            Homeowner Proposal Review
          </span>
        </div>
        <span className="rounded-full bg-surface px-2.5 py-1 text-[10px] font-semibold text-forest border border-stone">
          Independent Guide
        </span>
      </div>
      <div className="mt-4 space-y-2.5">
        {[
          "Compare ply/board & hardware specs across quotes",
          "Verify inclusions, exclusions & measurement units",
          "Tie every payment stage to verifiable site progress",
        ].map((line) => (
          <div
            key={line}
            className="flex items-center gap-2.5 rounded-xl border border-stone/70 bg-surface px-3.5 py-2.5 text-xs text-charcoal"
          >
            <Check className="h-3.5 w-3.5 shrink-0 text-forest" />
            <span>{line}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * TagMango-style warm glowing rounded stage with pill selector tabs and a crisp white split showcase card.
 */
export function WarmGlowStage({
  eyebrow,
  headingPrefix,
  headingAccent,
  subtitle,
  tabs,
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = tabs[activeIdx];

  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <WatermarkPattern variant="sweep" tone="light" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* Centered two-tone section title */}
        <div className="mx-auto max-w-3xl text-center">
          {eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
              {eyebrow}
            </p>
          )}
          <h2 className="mt-3 font-serif text-3xl leading-[1.08] tracking-tight text-charcoal sm:text-5xl">
            {headingPrefix}{" "}
            {headingAccent && (
              <span className="italic text-forest">{headingAccent}</span>
            )}
          </h2>
          {subtitle && (
            <p className="mt-4 text-sm leading-relaxed text-muted-grey sm:text-base">
              {subtitle}
            </p>
          )}
        </div>

        {/* Warm Glow Rounded Container */}
        <div className="mt-10 rounded-[32px] sm:rounded-[42px] warm-stage-gradient p-3 sm:p-6 shadow-[0_24px_60px_-28px_rgba(36,75,60,0.22)] border border-champagne/40">
          {/* Top Pill Tabs */}
          <div
            role="tablist"
            aria-label={headingPrefix}
            className={`grid gap-2 ${
              tabs.length === 2
                ? "grid-cols-2 max-w-2xl mx-auto"
                : tabs.length === 3
                ? "sm:grid-cols-3 max-w-4xl mx-auto"
                : "sm:grid-cols-2 lg:grid-cols-4"
            }`}
          >
            {tabs.map((tab, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] transition-all duration-300 ${
                    active
                      ? "bg-surface text-charcoal shadow-md ring-1 ring-champagne/50"
                      : "bg-surface/55 text-charcoal/70 hover:bg-surface/85 hover:text-charcoal"
                  }`}
                >
                  {tab.badge && (
                    <span
                      className={`text-[10px] ${
                        active ? "text-forest" : "text-muted-grey"
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Inner Crisp White Split Card */}
          <div className="mt-4 rounded-[26px] sm:rounded-[32px] bg-surface p-6 sm:p-10 lg:p-12 shadow-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="grid items-center gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-6">
                  {current.kicker && (
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-forest">
                      {current.kicker}
                    </p>
                  )}
                  <h3 className="mt-2 font-serif text-3xl leading-[1.12] text-charcoal sm:text-4xl">
                    {current.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-grey sm:text-base">
                    {current.description}
                  </p>

                  {current.bullets && (
                    <ul className="mt-5 space-y-2">
                      {current.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-sm text-charcoal"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {current.ctaHref && (
                    <div className="mt-7">
                      <Link
                        href={current.ctaHref}
                        className="inline-flex items-center gap-2.5 rounded-full bg-forest-dark px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-forest"
                      >
                        <span>{current.ctaLabel || "Explore"}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-champagne" />
                      </Link>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-6">
                  {current.mockup ? (
                    <StageMockupPreview variant={current.mockup} />
                  ) : current.image ? (
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-stone">
                      <Image
                        src={current.image}
                        alt={current.imageAlt || current.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * TagMango-style Split-Layout FAQ with sticky left headline + category pills and right rounded accordion cards.
 */
export function SplitFaqSection({
  eyebrow = "Common Questions",
  headingPrefix = "Got questions about",
  headingAccent = "IBGH",
  subtitle = "Clear answers on programmes, mentoring formats, and independent homeowner guidance.",
  categories,
}) {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [openIdx, setOpenIdx] = useState(0);

  const activeCat = categories[selectedCategory];

  return (
    <section className="relative overflow-x-clip bg-surface py-20 sm:py-28 border-t border-stone/60">
      <WatermarkPattern variant="monogram" tone="light" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            {eyebrow && (
              <div className="mb-3 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-champagne" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
                  {eyebrow}
                </p>
              </div>
            )}
            <h2 className="font-serif text-3xl leading-[1.1] text-charcoal sm:text-4xl">
              {headingPrefix}{" "}
              <span className="italic text-forest">{headingAccent}</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-grey">
              {subtitle}
            </p>

            {categories.length > 1 && (
              <div className="mt-6 flex flex-wrap gap-2 lg:flex-col">
                {categories.map((cat, idx) => {
                  const active = idx === selectedCategory;
                  return (
                    <button
                      key={cat.label}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(idx);
                        setOpenIdx(0);
                      }}
                      className={`rounded-2xl px-4 py-2.5 text-left text-xs font-semibold transition-all ${
                        active
                          ? "bg-ivory text-forest ring-1 ring-champagne shadow-xs"
                          : "bg-transparent text-muted-grey hover:bg-ivory/60 hover:text-charcoal"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Rounded Accordion Cards */}
          <div className="space-y-3.5 lg:col-span-8">
            {activeCat.items.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.question}
                  className={`rounded-[24px] border transition-all duration-300 ${
                    isOpen
                      ? "border-champagne bg-ivory/75 shadow-sm"
                      : "border-stone bg-surface hover:border-champagne/60"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-serif text-lg text-charcoal sm:text-xl">
                      {item.question}
                    </span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-transform duration-300 ${
                        isOpen
                          ? "rotate-180 bg-forest text-white"
                          : "bg-ivory text-charcoal"
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-sm leading-relaxed text-muted-grey sm:text-base">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
