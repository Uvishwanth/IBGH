"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { HOMEOWNER_CHECKLIST_STEPS } from "@/data/siteContent";
import { ParallaxFrame } from "@/components/MotionSystem";
import WatermarkPattern from "@/components/WatermarkPattern";

export default function HomeownerEducationSection() {
  return (
    <section className="relative overflow-hidden bg-surface py-20 sm:py-28">
      <WatermarkPattern variant="compass" tone="light" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="rounded-[34px] sm:rounded-[42px] bg-ivory p-6 sm:p-10 lg:p-12 border border-stone">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="bento-card p-2.5">
                <ParallaxFrame className="relative aspect-[4/3] w-full rounded-[22px] bg-forest-dark">
                  <Image
                    src="/images/home-living.jpg"
                    alt="Warm contemporary living space illustrating well-planned residential interiors"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </ParallaxFrame>
                <div className="mt-2.5 flex items-center justify-between rounded-2xl bg-ivory px-4 py-2.5 text-xs">
                  <span className="font-bold uppercase tracking-[0.14em] text-forest">
                    Independent Homeowner Education
                  </span>
                  <span className="text-muted-grey">Advisory Only</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
                Homeowner Education
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-tight text-charcoal sm:text-5xl">
                Make informed decisions{" "}
                <span className="italic text-forest">
                  before you invest in your home.
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-grey sm:text-base">
                Understand quotations, material specifications, timelines, and
                payment milestones with the Smart Homeowner&apos;s Interior
                Checklist.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {HOMEOWNER_CHECKLIST_STEPS.slice(0, 4).map((step) => (
                  <div
                    key={step.number}
                    className="rounded-2xl border border-stone bg-surface p-4"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-forest">
                      {step.number} · {step.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-grey">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/home-buyer-advisory"
                  className="inline-flex items-center gap-2 rounded-full bg-forest-dark px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-forest"
                >
                  <span>Explore Home Buyer Advisory</span>
                  <ArrowRight className="h-3.5 w-3.5 text-champagne" />
                </Link>
                <a
                  href="/downloads/home-interior-planning-checklist.txt"
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-stone bg-surface px-5 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-charcoal transition-colors hover:border-forest"
                >
                  <Download className="h-3.5 w-3.5 text-forest" />
                  <span>Download Checklist</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
