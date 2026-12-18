"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeUp } from "@/components/MotionSystem";

export default function FinalConversionSection({
  eyebrow = "A CONSIDERED NEXT STEP",
  headlinePrefix = "Wherever you are starting,",
  headlineAccent = "take the next step with more clarity.",
  description = "Ask about business learning, interior-industry mentoring or home buyer advisory.",
  ctaLabel = "Enquire now",
  ctaHref = "/contact",
}) {
  const mosaic = [
    "/images/studio-desk.jpg",
    "/images/aparna-founder.png",
    "/images/material-library.jpg",
    "/images/home-living.jpg",
    "/images/materials-still-life.jpg",
    "/images/studio-desk.jpg",
  ];

  return (
    <section className="bg-surface pt-8">
      <div className="relative overflow-hidden rounded-t-[36px] sm:rounded-t-[52px] bg-forest-dark py-24 text-ivory sm:py-28 lg:py-32">
        {/* Subtle dimmed architectural mosaic backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid grid-cols-3 sm:grid-cols-6 gap-2 opacity-15"
        >
          {mosaic.map((src, i) => (
            <div key={`${src}-${i}`} className="relative h-full w-full">
              <Image
                src={src}
                alt=""
                fill
                sizes="20vw"
                className={`object-cover ${src.includes("aparna") ? "object-top" : "object-center"
                  }`}
              />
            </div>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/80 to-forest-dark/90"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
          <FadeUp>
            {eyebrow && (
              <div className="mb-4 flex items-center justify-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-champagne/75" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne">
                  {eyebrow}
                </p>
              </div>
            )}
            <h2 className="font-serif text-4xl leading-[1.06] text-white sm:text-5xl lg:text-6xl">
              {headlinePrefix}{" "}
              <span className="italic text-champagne">{headlineAccent}</span>
            </h2>
          </FadeUp>

          <FadeUp delay={0.12}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ivory/75 sm:text-lg">
              {description}
            </p>
          </FadeUp>

          <FadeUp delay={0.22}>
            <div className="mt-9 flex justify-center">
              <Link
                href={ctaHref}
                className="group inline-flex items-center gap-2.5 rounded-full pill-champagne-btn px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] transition-all"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
