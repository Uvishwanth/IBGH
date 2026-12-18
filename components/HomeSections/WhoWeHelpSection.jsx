"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { WHO_WE_HELP_DETAILED } from "@/data/siteContent";
import { FadeUp } from "@/components/MotionSystem";
import WatermarkPattern from "@/components/WatermarkPattern";

/**
 * Apple-style horizontal scroll gallery for all 5 WHO IBGH HELPS cards,
 * aligned cleanly with the section heading and controlled via top-right chevrons.
 */
export default function WhoWeHelpSection() {
  const scrollerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 12);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 12);
  };

  const scrollByCard = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.min(430, el.clientWidth * 0.82);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <WatermarkPattern variant="monogram" tone="light" />

      {/* Header with Top-Right Chevron Controls */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
              WHO IBGH HELPS
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-tight text-charcoal sm:text-5xl">
              Your next step depends on{" "}
              <span className="italic text-forest">where you are now.</span>
            </h2>
            <FadeUp delay={0.08}>
              <p className="mt-3 text-sm leading-relaxed text-muted-grey sm:text-base">
                Practical guidance for the people who shape, manage and plan
                interiors.
              </p>
            </FadeUp>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-end shrink-0">
            <button
              type="button"
              aria-label="Scroll previous card"
              disabled={!canScrollLeft}
              onClick={() => scrollByCard(-1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-stone bg-surface text-charcoal shadow-xs transition-all hover:border-forest disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Scroll next card"
              disabled={!canScrollRight}
              onClick={() => scrollByCard(1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-stone bg-surface text-charcoal shadow-xs transition-all hover:border-forest disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Apple-Style Horizontal Snap-Scroll Track aligned cleanly with the heading left margin */}
      <div className="relative z-10 mt-10">
        <div
          ref={scrollerRef}
          onScroll={updateScrollButtons}
          style={{
            paddingLeft: "max(1.25rem, calc((100% - 80rem) / 2 + 2.5rem))",
            paddingRight: "2.5rem",
            scrollPaddingLeft: "max(1.25rem, calc((100% - 80rem) / 2 + 2.5rem))",
          }}
          className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-4"
        >
          {WHO_WE_HELP_DETAILED.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group bento-card w-[82vw] sm:w-[370px] lg:w-[400px] shrink-0 snap-start overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
            >
              <div>
                <div className="p-3 pb-0">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-forest-dark">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 640px) 82vw, 400px"
                      className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                        item.image.includes("aparna")
                          ? "object-top"
                          : "object-center"
                      }`}
                    />
                  </div>
                </div>

                <div className="p-6 sm:p-7 pb-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-forest">
                    {item.number} · {item.badge}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl leading-snug text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-grey">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-stone/70">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-forest transition-colors group-hover:bg-forest-dark group-hover:text-white"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
