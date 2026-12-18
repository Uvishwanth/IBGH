"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FadeUp } from "@/components/MotionSystem";
import WatermarkPattern from "@/components/WatermarkPattern";

const JOURNEY_CARDS = [
  {
    step: "01",
    level: "FOUNDATION",
    title: "Build the business basics",
    description:
      "Understand business models, services, clients, costing and essential workflows.",
    image: "/images/studio-desk.jpg",
    imageAlt: "Interior business planning desk with blueprints and estimation notebook",
    href: "/business-mentoring-and-training#profit",
    ctaLabel: "Explore mentoring & training",
  },
  {
    step: "02",
    level: "GROWTH",
    title: "Make better systems stick",
    description:
      "Apply repeatable methods to projects, operations, teams and business performance.",
    image: "/images/material-library.jpg",
    imageAlt: "Interior studio material library and operations workspace",
    href: "/business-mentoring-and-training#control",
    ctaLabel: "Explore mentoring & training",
  },
  {
    step: "03",
    level: "ADVANCED",
    title: "Work through your challenge",
    description:
      "Explore one-to-one mentoring or consulting for focused, personalised guidance.",
    image: "/images/materials-still-life.jpg",
    imageAlt: "Minimalist architectural materials in deep forest green, travertine, and brass",
    href: "/business-mentoring-and-training#growth",
    ctaLabel: "Explore mentoring & training",
  },
];

const JOURNEY_STRIP = [
  "Diagnose",
  "Learn",
  "Structure",
  "Implement",
  "Grow",
];

export default function SignatureFrameworkSection() {
  const runwayRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeStripStep, setActiveStripStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  // w-max container ensures -54% glides smoothly across ALL 3 big cards (01 -> 02 -> 03)
  const trackX = useTransform(scrollYProgress, [0, 1], ["0%", "-54%"]);
  const stripFill = useTransform(scrollYProgress, [0, 1], ["12%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.34) setActiveIndex(0);
    else if (latest < 0.68) setActiveIndex(1);
    else setActiveIndex(2);

    setActiveStripStep(Math.min(4, Math.floor(latest * 5)));
  });

  return (
    <section className="relative bg-forest-dark text-ivory rounded-[36px] sm:rounded-[48px] mx-2 sm:mx-4 overflow-x-clip">
      <WatermarkPattern
        variant="monogram"
        tone="dark"
        className="rounded-[36px] sm:rounded-[48px]"
      />

      {/* Desktop: Scroll-Pinned Big Horizontal Cards + Diagnose-to-Grow Strip */}
      <div ref={runwayRef} className="relative hidden lg:block lg:h-[260vh]">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-20 pb-6">
          <div className="mx-auto w-full max-w-7xl px-10">
            <div className="flex items-end justify-between gap-8 border-b border-white/10 pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne">
                  A PROGRESSIVE LEARNING JOURNEY
                </p>
                <h2 className="mt-1.5 font-serif text-3xl text-white xl:text-[2.65rem] leading-tight">
                  Learn the foundations. Apply what works.{" "}
                  <span className="italic text-champagne">
                    Grow with purpose.
                  </span>
                </h2>
                <p className="mt-1.5 text-sm text-ivory/75">
                  Move from structured learning to guided implementation at a
                  pace that fits your professional stage.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {JOURNEY_CARDS.map((card, idx) => (
                  <div key={card.step} className="flex items-center gap-2">
                    <Link
                      href={card.href}
                      className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] transition-all duration-300 ${
                        activeIndex === idx
                          ? "bg-champagne text-forest-dark shadow-lg"
                          : "border border-white/20 bg-white/5 text-ivory/75 hover:border-champagne/60 hover:text-white"
                      }`}
                    >
                      {card.step} · {card.level}
                    </Link>
                    {idx < JOURNEY_CARDS.length - 1 && (
                      <ArrowRight
                        className="h-3 w-3 text-champagne/60"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Big Horizontal Sliding Track (w-max ensures all 3 cards scroll into view) */}
            <div className="mt-5 overflow-visible">
              <motion.div
                style={{ x: trackX }}
                className="flex w-max gap-7 will-change-transform"
              >
                {JOURNEY_CARDS.map((card, idx) => (
                  <article
                    key={card.step}
                    className="grid w-[68vw] max-w-[820px] shrink-0 grid-cols-12 rounded-[28px] border border-white/12 bg-forest-elevated p-2.5 shadow-2xl"
                  >
                    <div className="col-span-5 relative min-h-[260px] h-[300px] overflow-hidden rounded-[22px]">
                      <Image
                        src={card.image}
                        alt={card.imageAlt}
                        fill
                        sizes="32vw"
                        className="object-cover"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-forest-dark/90 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-champagne backdrop-blur-xs">
                        {card.step}
                      </span>
                    </div>

                    <div className="col-span-7 flex flex-col justify-between p-6 xl:p-8">
                      <div>
                        <span className="inline-block rounded-full bg-white/8 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-champagne">
                          {card.level}
                        </span>
                        <h3 className="mt-4 font-serif text-3xl leading-snug text-white xl:text-4xl">
                          {card.title}
                        </h3>
                        <p className="mt-4 text-base leading-relaxed text-ivory/80">
                          {card.description}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                        <span className="text-xs uppercase tracking-[0.16em] text-ivory/55">
                          {idx === 0
                            ? "Next: 02 Growth →"
                            : idx === 1
                            ? "Next: 03 Advanced →"
                            : "Full Journey"}
                        </span>

                        <Link
                          href={card.href}
                          className="inline-flex items-center gap-2 rounded-full pill-champagne-btn px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em]"
                        >
                          <span>{card.ctaLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </motion.div>
            </div>

            {/* Scroll-Synced 5-Step Strip: Diagnose · Learn · Structure · Implement · Grow */}
            <div className="mt-5 pt-2">
              <div className="relative h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
                <motion.div
                  style={{ width: stripFill }}
                  className="h-full bg-champagne"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-4">
                {JOURNEY_STRIP.map((label, i) => {
                  const active = i <= activeStripStep;
                  return (
                    <div key={label} className="flex flex-1 items-center gap-3">
                      <span
                        className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors duration-300 ${active ? "text-champagne" : "text-ivory/45"
                          }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full transition-colors ${active ? "bg-champagne" : "bg-white/20"
                            }`}
                        />
                        {label}
                      </span>
                      {i < JOURNEY_STRIP.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="h-px flex-1 bg-white/10"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Vertical Cards + Strip */}
      <div className="py-16 px-4 sm:px-8 lg:hidden">
        <div className="mx-auto max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne">
            A PROGRESSIVE LEARNING JOURNEY
          </p>
          <h2 className="mt-2 font-serif text-3xl text-white sm:text-4xl">
            Learn the foundations. Apply what works.{" "}
            <span className="italic text-champagne">Grow with purpose.</span>
          </h2>
          <p className="mt-3 text-sm text-ivory/75">
            Move from structured learning to guided implementation at a pace
            that fits your professional stage.
          </p>

          <div className="mt-8 space-y-6">
            {JOURNEY_CARDS.map((card) => (
              <FadeUp key={card.step}>
                <article className="rounded-[28px] border border-white/12 bg-forest-elevated p-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px]">
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-forest-dark/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-champagne">
                      {card.step}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-champagne">
                      {card.level}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl text-white">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ivory/80">
                      {card.description}
                    </p>
                    <Link
                      href={card.href}
                      className="mt-5 inline-flex items-center gap-2 rounded-full pill-champagne-btn px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em]"
                    >
                      <span>{card.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
            {JOURNEY_STRIP.map((label) => (
              <span
                key={label}
                className="text-xs font-semibold uppercase tracking-[0.14em] text-champagne"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
