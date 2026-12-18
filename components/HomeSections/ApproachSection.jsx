"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { IBGH_APPROACH_STEPS } from "@/data/siteContent";
import WatermarkPattern from "@/components/WatermarkPattern";

export default function ApproachSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = IBGH_APPROACH_STEPS[activeIndex];

  return (
    <section className="relative overflow-hidden bg-surface py-20 sm:py-28">
      <WatermarkPattern variant="sweep" tone="light" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
            The IBGH Approach
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-tight text-charcoal sm:text-5xl">
            Knowledge that moves{" "}
            <span className="italic text-forest">beyond theory.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-grey sm:text-base">
            Every engagement follows a five-step progression designed to turn
            understanding into repeatable day-to-day execution.
          </p>
        </div>

        <div className="mt-12 rounded-[32px] sm:rounded-[40px] warm-stage-gradient p-3 sm:p-6 border border-champagne/40 shadow-[0_24px_60px_-28px_rgba(36,75,60,0.2)]">
          {/* Pill Step Tabs */}
          <div
            role="tablist"
            aria-label="IBGH five-step approach"
            className="grid gap-2 grid-cols-2 sm:grid-cols-5"
          >
            {IBGH_APPROACH_STEPS.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.key}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] transition-all ${
                    active
                      ? "bg-surface text-charcoal shadow-md ring-1 ring-champagne/50"
                      : "bg-surface/55 text-charcoal/70 hover:bg-surface/85"
                  }`}
                >
                  <span className={active ? "text-forest" : "text-muted-grey"}>
                    {item.step}
                  </span>
                  <span>{item.key}</span>
                </button>
              );
            })}
          </div>

          {/* Crisp White Stage Card */}
          <div className="mt-4 rounded-[26px] sm:rounded-[32px] bg-surface p-6 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="grid items-center gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-2 rounded-full bg-ivory px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-forest">
                    Stage {activeStep.step} · {activeStep.key}
                  </span>
                  <h3 className="mt-4 font-serif text-3xl text-charcoal sm:text-4xl">
                    {activeStep.headline}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted-grey">
                    {activeStep.description}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-[22px] border border-stone bg-ivory p-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-forest">
                      What This Builds
                    </p>
                    <p className="mt-2 font-serif text-2xl leading-snug text-charcoal">
                      {activeStep.deliverable}
                    </p>
                    <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-muted-grey">
                      <span>DIAGNOSE</span>
                      <ArrowRight className="h-3 w-3 text-forest" />
                      <span>LEARN</span>
                      <ArrowRight className="h-3 w-3 text-forest" />
                      <span>STRUCTURE</span>
                      <ArrowRight className="h-3 w-3 text-forest" />
                      <span>IMPLEMENT</span>
                      <ArrowRight className="h-3 w-3 text-forest" />
                      <span>GROW</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
