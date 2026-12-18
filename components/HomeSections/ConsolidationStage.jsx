"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND } from "@/data/siteContent";
import WatermarkPattern from "@/components/WatermarkPattern";

const SCATTERED_ITEMS = [
  { label: "Guesswork Pricing", rotate: -4 },
  { label: "Unclear Quotations", rotate: 3 },
  { label: "Margin Leakage", rotate: -2 },
  { label: "Site Rework", rotate: 4 },
  { label: "Vendor Delays", rotate: -3 },
  { label: "Scope Creep", rotate: 2 },
  { label: "Founder Dependency", rotate: -3 },
  { label: "Payment Disputes", rotate: 4 },
  { label: "Ad-Hoc SOPs", rotate: -2 },
  { label: "Client Misalignment", rotate: 3 },
];

/**
 * TagMango-style scroll-triggered consolidation stage:
 * Fragmented interior industry challenges smoothly unify into Profit · Control · Growth.
 */
export default function ConsolidationStage() {
  const stageRef = useRef(null);
  const [unified, setUnified] = useState(false);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (val) => {
    setUnified(val > 0.48);
  });

  const gridOpacity = useTransform(scrollYProgress, [0.15, 0.55], [1, 0]);
  const gridScale = useTransform(scrollYProgress, [0.15, 0.6], [1, 0.45]);
  const badgeOpacity = useTransform(scrollYProgress, [0.42, 0.72], [0, 1]);
  const badgeScale = useTransform(scrollYProgress, [0.42, 0.75], [0.75, 1]);

  return (
    <section className="relative overflow-hidden bg-surface">
      <WatermarkPattern variant="compass" tone="light" />
      {/* Desktop Sticky Scroll Consolidation */}
      <div ref={stageRef} className="relative z-10 hidden lg:block lg:h-[190vh]">
        <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-8 pt-12">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-serif text-5xl leading-[1.08] text-charcoal">
              {unified ? (
                <>
                  Everything structured,{" "}
                  <span className="italic text-forest">in one clear path</span>
                </>
              ) : (
                <>
                  Interior work,{" "}
                  <span className="inline-block rounded-lg bg-stone/80 px-4 py-1 text-charcoal -rotate-1">
                    fragmented across guesswork
                  </span>
                </>
              )}
            </h2>
            <p className="mt-4 text-base text-muted-grey">
              {unified
                ? "Profit, Control, and Growth replace daily firefighting with repeatable frameworks."
                : "Design capability stalls when costing, operations, vendors, and client expectations live in silos."}
            </p>
          </div>

          <div className="relative mt-12 flex h-[300px] w-full max-w-4xl items-center justify-center">
            {/* Scattered Pain-Point Chips */}
            <motion.div
              style={{ opacity: gridOpacity, scale: gridScale }}
              className="grid grid-cols-5 gap-3.5"
            >
              {SCATTERED_ITEMS.map((item) => (
                <div
                  key={item.label}
                  style={{ transform: `rotate(${item.rotate}deg)` }}
                  className="rounded-2xl border border-stone bg-ivory px-4 py-5 text-center shadow-sm"
                >
                  <p className="text-xs font-semibold text-charcoal">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Unified IBGH Hub Badge */}
            <motion.div
              style={{ opacity: badgeOpacity, scale: badgeScale }}
              className="pointer-events-auto absolute inset-0 flex flex-col items-center justify-center"
            >
              <div className="rounded-[34px] border border-champagne/60 bg-forest-dark px-10 py-8 text-center text-white shadow-[0_30px_70px_-20px_rgba(36,75,60,0.55)]">
                <div className="mx-auto flex justify-center">
                  <Image
                    src={BRAND.logo}
                    alt={BRAND.logoAlt}
                    width={836}
                    height={381}
                    className="h-14 w-auto"
                  />
                </div>
                <p className="mt-4 font-serif text-3xl text-white">
                  Profit · Control · Growth
                </p>
                <p className="mt-2 max-w-md text-sm text-ivory/75">
                  Costing clarity, site SOPs, leadership systems, and informed
                  homeowner advisory—built on 17+ years of industry depth.
                </p>
                <Link
                  href="/business-mentoring-and-training"
                  className="mt-6 inline-flex items-center gap-2 rounded-full pill-champagne-btn px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em]"
                >
                  <span>See the Framework</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Clean Card */}
      <div className="py-16 px-4 sm:px-8 lg:hidden">
        <div className="mx-auto max-w-2xl rounded-[32px] border border-stone bg-ivory p-6 sm:p-8 text-center">
          <h2 className="font-serif text-3xl text-charcoal sm:text-4xl">
            From fragmented guesswork to{" "}
            <span className="italic text-forest">one clear path.</span>
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {SCATTERED_ITEMS.slice(0, 6).map((item) => (
              <span
                key={item.label}
                className="rounded-full border border-stone bg-surface px-3.5 py-1.5 text-xs font-medium text-muted-grey"
              >
                {item.label}
              </span>
            ))}
          </div>
          <div className="mt-6 rounded-3xl bg-forest-dark p-6 text-white">
            <p className="font-serif text-2xl text-champagne">
              Profit · Control · Growth
            </p>
            <p className="mt-2 text-sm text-ivory/80">
              Costing clarity, operational control, and scalable leadership in
              one structured path.
            </p>
            <Link
              href="/business-mentoring-and-training"
              className="mt-5 inline-flex items-center gap-2 rounded-full pill-champagne-btn px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em]"
            >
              <span>Explore Programmes</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
