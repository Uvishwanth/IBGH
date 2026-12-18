"use client";

import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import {
  TESTIMONIAL_CMS_STATUS,
  VERIFIED_TESTIMONIALS,
} from "@/data/testimonials";
import { FadeUp } from "@/components/MotionSystem";

export default function SocialProofSection() {
  const hasTestimonials = VERIFIED_TESTIMONIALS.length > 0;

  return (
    <section className="py-20 sm:py-24 warm-stage-gradient">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
            {TESTIMONIAL_CMS_STATUS.emptyStateEyebrow}
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-tight text-charcoal sm:text-5xl">
            Real Professionals.{" "}
            <span className="italic text-forest">Verified Reflections.</span>
          </h2>
        </div>

        {hasTestimonials ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VERIFIED_TESTIMONIALS.map((item) => (
              <FadeUp key={item.id}>
                <blockquote className="bento-card flex h-full flex-col justify-between p-7">
                  <div>
                    <Quote
                      className="h-6 w-6 text-champagne"
                      aria-hidden="true"
                    />
                    <p className="mt-4 text-base leading-relaxed text-charcoal">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-6 border-t border-stone pt-4">
                    <p className="font-serif text-lg text-charcoal">
                      {item.name}
                    </p>
                    <p className="text-xs uppercase tracking-[0.14em] text-muted-grey">
                      {item.role}
                    </p>
                  </footer>
                </blockquote>
              </FadeUp>
            ))}
          </div>
        ) : (
          <FadeUp delay={0.1}>
            <div className="mx-auto mt-10 max-w-4xl rounded-[32px] bg-surface p-8 sm:p-12 shadow-xl text-center">
              <span className="inline-block rounded-full bg-ivory px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-forest border border-stone">
                Verified-Only Publishing Standard
              </span>
              <p className="mt-5 font-serif text-2xl leading-snug text-charcoal sm:text-3xl">
                {TESTIMONIAL_CMS_STATUS.emptyStateHeadline}
              </p>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-grey sm:text-base">
                {TESTIMONIAL_CMS_STATUS.emptyStateDescription}
              </p>
              <div className="mt-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-forest-dark px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-forest transition-colors"
                >
                  <span>Request a Conversation</span>
                  <ArrowRight className="h-3.5 w-3.5 text-champagne" />
                </Link>
              </div>
            </div>
          </FadeUp>
        )}
      </div>
    </section>
  );
}
