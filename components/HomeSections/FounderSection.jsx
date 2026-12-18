"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeUp, ParallaxFrame } from "@/components/MotionSystem";
import WatermarkPattern from "@/components/WatermarkPattern";

export default function FounderSection() {
  return (
    <section className="relative overflow-x-clip bg-ivory py-10 sm:py-14">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[34px] sm:rounded-[48px] bg-forest-dark px-6 py-14 text-ivory sm:px-12 sm:py-20 lg:px-16 lg:py-24 shadow-[0_30px_70px_-30px_rgba(23,37,31,0.55)]">
          <WatermarkPattern variant="compass" tone="dark" />

          {/* Subtle warm radial depth behind portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-champagne/10 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-6xl">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left Editorial Narrative (breaks the 5/7 card repetition) */}
              <div className="lg:col-span-7">
                <FadeUp>
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-px w-8 bg-champagne/75"
                    />
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne">
                      THE FOUNDER
                    </p>
                  </div>

                  <h2 className="mt-5 font-serif text-4xl leading-[1.06] text-white sm:text-5xl lg:text-[3.35rem]">
                    Professional development,{" "}
                    <span className="italic text-champagne">
                      grounded in industry experience.
                    </span>
                  </h2>
                </FadeUp>

                <FadeUp delay={0.1}>
                  <div className="mt-7 border-l border-champagne/40 pl-5 sm:pl-6 max-w-xl">
                    <p className="text-base leading-relaxed text-ivory/85 sm:text-lg">
                      Founded by Aparna Reddy, IBGH brings together more than 17
                      years of interior-industry experience with a practical,
                      implementation-focused approach to learning and advisory.
                    </p>
                  </div>
                </FadeUp>

                <FadeUp delay={0.18}>
                  <div className="mt-9">
                    <Link
                      href="/about-ibgh"
                      className="group inline-flex items-center gap-2.5 rounded-full pill-champagne-btn px-8 py-4 text-xs font-bold uppercase tracking-[0.15em]"
                    >
                      <span>About IBGH</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </FadeUp>
              </div>

              {/* Right Offset Architectural Portrait */}
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  {/* Offset champagne architectural hairline backing */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-3 -right-3 top-3 left-3 rounded-[28px] border border-champagne/30 sm:-bottom-4 sm:-right-4 sm:top-4 sm:left-4"
                  />

                  <div className="relative rounded-[28px] border border-white/15 bg-forest/35 p-2.5 backdrop-blur-sm">
                    <ParallaxFrame className="relative aspect-[4/5] w-full rounded-[22px] bg-forest-dark">
                      <Image
                        src="/images/aparna-founder.png"
                        alt="Aparna Reddy, founder of Interior Business Growth Hub"
                        fill
                        sizes="(max-width: 1024px) 100vw, 38vw"
                        className="object-cover object-top"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-forest-dark/55 to-transparent"
                      />
                    </ParallaxFrame>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
