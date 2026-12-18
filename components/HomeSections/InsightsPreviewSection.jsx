"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { KNOWLEDGE_TOPICS } from "@/data/siteContent";
import { FadeUp } from "@/components/MotionSystem";
import WatermarkPattern from "@/components/WatermarkPattern";

export default function InsightsPreviewSection() {
  return (
    <section className="relative overflow-hidden bg-surface py-20 sm:py-28">
      <WatermarkPattern variant="corner" tone="light" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="bento-card p-6 sm:p-10 lg:p-12 bg-ivory/45">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Copy matching screenshot */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
                KNOWLEDGE &amp; EVENTS
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.08] text-charcoal sm:text-5xl">
                Insights for better decisions,{" "}
                <span className="italic text-forest">at work and at home.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-grey sm:text-base">
                Explore practical topics from interior entrepreneurship to
                planning a home interior. Confirmed event details will appear
                when programmes are announced.
              </p>
            </div>

            {/* Right 01-04 Numbered Grid + Link */}
            <div className="lg:col-span-7">
              <div className="grid gap-3.5 sm:grid-cols-2">
                {KNOWLEDGE_TOPICS.map((topic, idx) => (
                  <FadeUp key={topic.number} delay={idx * 0.05}>
                    <Link
                      href="/insights-and-events"
                      className="group flex h-full items-start gap-3.5 rounded-2xl border border-stone bg-surface p-4 sm:p-5 transition-all hover:border-forest hover:shadow-md"
                    >
                      <span className="mt-0.5 text-xs font-bold tracking-[0.14em] text-forest">
                        {topic.number}
                      </span>
                      <p className="text-sm font-semibold leading-snug text-charcoal group-hover:text-forest transition-colors sm:text-base">
                        {topic.title}
                      </p>
                    </Link>
                  </FadeUp>
                ))}
              </div>

              <div className="mt-7">
                <Link
                  href="/insights-and-events"
                  className="inline-flex items-center gap-2.5 rounded-full bg-forest-dark px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-forest"
                >
                  <span>Visit insights &amp; events</span>
                  <ArrowRight className="h-3.5 w-3.5 text-champagne" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
