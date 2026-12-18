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
import { SERVICE_FORMATS } from "@/data/siteContent";

const FORMAT_VISUALS = [
  {
    image: "/images/studio-desk.jpg",
    imageAlt:
      "Architectural planning desk with drawings and notebooks for business diagnosis",
    shortLabel: "Diagnosis",
  },
  {
    image: "/images/material-library.jpg",
    imageAlt:
      "Interior studio materials and structured system workspace for guided implementation",
    shortLabel: "Coaching",
  },
  {
    image: "/images/aparna-founder.png",
    imageAlt: "Aparna Reddy, founder and principal mentor at IBGH",
    shortLabel: "Mentorship",
    objectPosition: "object-top",
  },
  {
    image: "/images/materials-still-life.jpg",
    imageAlt:
      "Curated interior materials illustrating structured workshops and consulting",
    shortLabel: "Consulting",
  },
];

const FORMAT_CARDS = SERVICE_FORMATS.map((fmt, idx) => ({
  ...fmt,
  ...FORMAT_VISUALS[idx],
}));

export default function ServiceFormatsScrollSection() {
  const runwayRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  // Glide smoothly across all 4 cards (01 -> 02 -> 03 -> 04) on scroll
  const trackX = useTransform(scrollYProgress, [0, 1], ["0%", "-58%"]);
  const stripFill = useTransform(scrollYProgress, [0, 1], ["14%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setActiveIndex(Math.min(3, Math.floor(latest * 4)));
  });

  return (
    <div id="formats" className="bg-ivory py-4 sm:py-6 scroll-mt-24">
      <section className="relative bg-forest-dark text-ivory rounded-[36px] sm:rounded-[48px] mx-2 sm:mx-4 overflow-x-clip shadow-[0_28px_70px_-30px_rgba(23,37,31,0.5)]">
        <WatermarkPattern
          variant="sweep"
          tone="dark"
          className="rounded-[36px] sm:rounded-[48px]"
        />

        {/* Desktop: Scroll-Pinned Horizontal Gliding Cards */}
        <div ref={runwayRef} className="relative hidden lg:block lg:h-[300vh]">
          <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-20 pb-8">
            <div className="mx-auto w-full max-w-7xl px-10">
              {/* Top Header + Active Format Pills */}
              <div className="flex items-end justify-between gap-8 border-b border-white/10 pb-5">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-px w-6 bg-champagne/75"
                    />
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne">
                      THE RIGHT FORMAT FOR YOUR NEEDS
                    </p>
                  </div>
                  <h2 className="mt-2 font-serif text-3xl leading-tight text-white xl:text-[2.65rem]">
                    Understand the challenge.{" "}
                    <span className="italic text-champagne">
                      Choose the support that fits.
                    </span>
                  </h2>
                  <p className="mt-2 text-sm text-ivory/75">
                    Training, coaching, mentorship and consulting each serve a
                    different part of the learning and implementation process.
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {FORMAT_CARDS.map((card, idx) => (
                    <div key={card.number} className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] transition-all duration-300 ${
                          activeIndex === idx
                            ? "bg-champagne text-forest-dark shadow-lg"
                            : "border border-white/20 bg-white/5 text-ivory/75"
                        }`}
                      >
                        {card.number} · {card.shortLabel}
                      </span>
                      {idx < FORMAT_CARDS.length - 1 && (
                        <ArrowRight
                          className="h-3 w-3 text-champagne/55"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Horizontal Sliding Track across all 4 format cards */}
              <div className="mt-6 overflow-visible">
                <motion.div
                  style={{ x: trackX }}
                  className="flex w-max gap-7 will-change-transform"
                >
                  {FORMAT_CARDS.map((card, idx) => (
                    <article
                      key={card.number}
                      className="grid w-[56vw] max-w-[680px] shrink-0 grid-cols-12 rounded-[28px] border border-white/12 bg-forest-elevated p-2.5 shadow-2xl"
                    >
                      <div className="relative col-span-5 h-[290px] overflow-hidden rounded-[22px]">
                        <Image
                          src={card.image}
                          alt={card.imageAlt}
                          fill
                          sizes="26vw"
                          className={`object-cover ${
                            card.objectPosition || "object-center"
                          }`}
                        />
                        <span className="absolute left-4 top-4 rounded-full bg-forest-dark/90 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-champagne backdrop-blur-xs">
                          {card.number}
                        </span>
                      </div>

                      <div className="col-span-7 flex flex-col justify-between p-6 xl:p-7">
                        <div>
                          <span className="inline-block rounded-full bg-white/8 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-champagne">
                            Format {card.number}
                          </span>
                          <h3 className="mt-4 font-serif text-2xl leading-snug text-white xl:text-3xl">
                            {card.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-ivory/80 xl:text-base">
                            {card.description}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                          <span className="text-[11px] uppercase tracking-[0.16em] text-ivory/55">
                            {idx < FORMAT_CARDS.length - 1
                              ? `Next: ${FORMAT_CARDS[idx + 1].number} ${FORMAT_CARDS[idx + 1].shortLabel} →`
                              : "Tailored Support"}
                          </span>

                          <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 rounded-full pill-champagne-btn px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em]"
                          >
                            <span>Enquire</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </motion.div>
              </div>

              {/* Scroll-Synced Progress Strip */}
              <div className="mt-6 pt-2">
                <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    style={{ width: stripFill }}
                    className="h-full bg-champagne"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-4">
                  {FORMAT_CARDS.map((card, i) => {
                    const active = i <= activeIndex;
                    return (
                      <div
                        key={card.number}
                        className="flex flex-1 items-center gap-3"
                      >
                        <span
                          className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors duration-300 ${
                            active ? "text-champagne" : "text-ivory/45"
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full transition-colors ${
                              active ? "bg-champagne" : "bg-white/20"
                            }`}
                          />
                          {card.shortLabel}
                        </span>
                        {i < FORMAT_CARDS.length - 1 && (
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

        {/* Mobile & Tablet (<lg): Stacked Format Cards */}
        <div className="px-4 py-16 sm:px-8 lg:hidden">
          <div className="mx-auto max-w-2xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-champagne/75" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne">
                THE RIGHT FORMAT FOR YOUR NEEDS
              </p>
            </div>
            <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">
              Understand the challenge.{" "}
              <span className="italic text-champagne">
                Choose the support that fits.
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory/75">
              Training, coaching, mentorship and consulting each serve a
              different part of the learning and implementation process.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {FORMAT_CARDS.map((card, idx) => (
              <FadeUp key={card.number} delay={idx * 0.06}>
                <article className="overflow-hidden rounded-[26px] border border-white/12 bg-forest-elevated p-2.5 flex h-full flex-col">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px]">
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className={`object-cover ${
                        card.objectPosition || "object-center"
                      }`}
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-forest-dark/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-champagne">
                      {card.number} · {card.shortLabel}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-serif text-2xl text-white">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ivory/75">
                        {card.description}
                      </p>
                    </div>
                    <div className="mt-5 border-t border-white/10 pt-3.5">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-champagne"
                      >
                        <span>Enquire</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
