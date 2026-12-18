"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRACTICAL_RESOURCES } from "@/data/siteContent";
import { FadeUp } from "@/components/MotionSystem";
import WatermarkPattern from "@/components/WatermarkPattern";

export default function ResourcesSection() {
  return (
    <section className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <WatermarkPattern variant="monogram" tone="light" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="rounded-[34px] sm:rounded-[42px] warm-stage-gradient p-4 sm:p-8 border border-champagne/40 shadow-[0_24px_60px_-28px_rgba(36,75,60,0.18)]">
          <div className="rounded-[28px] bg-surface p-6 sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left Copy & CTA matching screenshot */}
              <div className="lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
                  INDUSTRY KNOWLEDGE INTO ACTION
                </p>
                <h2 className="mt-3 font-serif text-4xl leading-[1.08] text-charcoal sm:text-5xl">
                  Practical tools for{" "}
                  <span className="italic text-forest">
                    the work in front of you.
                  </span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-grey sm:text-base">
                  Programmes can include implementation resources that help turn
                  learning into repeatable day-to-day practices.
                </p>

                <div className="mt-7">
                  <Link
                    href="/business-mentoring-and-training"
                    className="inline-flex items-center gap-2.5 rounded-full pill-champagne-btn px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em]"
                  >
                    <span>Explore business programmes</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Right 01-06 Numbered Grid */}
              <div className="lg:col-span-7 grid gap-3.5 sm:grid-cols-2">
                {PRACTICAL_RESOURCES.map((item, idx) => (
                  <FadeUp key={item.number} delay={idx * 0.04}>
                    <div className="flex h-full items-start gap-3.5 rounded-2xl border border-stone bg-ivory/75 p-4 sm:p-5 transition-colors hover:border-champagne">
                      <span className="mt-0.5 text-xs font-bold tracking-[0.14em] text-forest">
                        {item.number}
                      </span>
                      <p className="text-sm font-semibold leading-snug text-charcoal sm:text-base">
                        {item.title}
                      </p>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
