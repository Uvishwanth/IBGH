import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  CurvedDarkHero,
  WarmGlowStage,
} from "@/components/TagMangoPrimitives";
import FinalConversionSection from "@/components/HomeSections/FinalConversionSection";
import WatermarkPattern from "@/components/WatermarkPattern";
import { FadeUp, ParallaxFrame } from "@/components/MotionSystem";
import {
  BRAND,
  FOUNDER_CREDENTIALS,
  FOUNDER_TIMELINE,
  PROGRAMMES,
} from "@/data/siteContent";

export const metadata = {
  title: "About Interior Business Growth Hub | Founder Aparna Venreddy",
  description:
    "Good interiors begin with good knowledge. Learn about Aparna Venreddy's 17+ years in the interior industry, why she founded IBGH, and the Profit, Control, Growth philosophy.",
};

export default function AboutIbghPage() {
  const industryGaps = [
    "Design talent entering the market without practical costing, pricing, or quotation literacy.",
    "Growing firms struggling with ad-hoc execution, vendor misalignment, and founder dependency.",
    "Homeowners signing interior agreements without clarity on scope exclusions, material specifications, or payment milestones.",
  ];

  const journeyTabs = FOUNDER_TIMELINE.map((stage, i) => ({
    id: `stage-${i}`,
    badge: `0${i + 1}`,
    label: stage.phase.split(" ")[0],
    kicker: `Milestone 0${i + 1} · ${stage.phase}`,
    title: stage.title,
    description: stage.summary,
    mockup:
      i === 0
        ? "profit"
        : i === 1
          ? "control"
          : i === 2
            ? "growth"
            : "homeowner",
    ctaLabel: "Explore Mentoring & Training",
    ctaHref: "/business-mentoring-and-training",
  }));

  return (
    <>
      <CurvedDarkHero
        eyebrow="About Interior Business Growth Hub"
        titlePrefix="Good interiors begin with"
        titleAccent="good knowledge."
        subtitle="A practical mentoring, consulting, and homeowner education platform founded by Aparna Venreddy—grounded in more than 17 years across the interior industry."
        primaryCtaLabel="Explore Business Mentoring"
        primaryCtaHref="/business-mentoring-and-training"
        secondaryCtaLabel="Start a Conversation"
        secondaryCtaHref="/contact"
        scrollTarget="#founder-story"
        metrics={[
          { value: "17+ Years", label: "Interior Industry Experience" },
          { value: "JCI Zone Trainer", label: "Certified Coach & Trainer" },
          { value: "JCI Nalanda", label: "Graduate (2025)" },
        ]}
      />

      {/* Founder Introduction Bento */}
      <section
        id="founder-story"
        className="relative overflow-hidden bg-ivory py-16 sm:py-24"
      >
        <WatermarkPattern variant="compass" tone="light" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="bento-card p-3">
                <ParallaxFrame className="relative aspect-[4/5] w-full rounded-[22px] bg-forest-dark">
                  <Image
                    src={BRAND.founderImage}
                    alt={BRAND.founderImageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </ParallaxFrame>
                <div className="mt-3 flex items-center justify-between rounded-2xl bg-ivory px-4 py-3">
                  <div>
                    <p className="font-serif text-xl text-charcoal">
                      {BRAND.founderName}
                    </p>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-grey">
                      {BRAND.founderRole}
                    </p>
                  </div>
                  <span className="rounded-full bg-forest-dark px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-champagne">
                    17+ Years
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bento-card p-7 sm:p-10">
                <span className="inline-block rounded-full bg-ivory px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-forest">
                  What IBGH Stands For
                </span>
                <h2 className="mt-4 font-serif text-3xl leading-tight text-charcoal sm:text-4xl">
                  Translating real-world interior experience into{" "}
                  <span className="italic text-forest">practical structure.</span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-grey sm:text-base">
                  Aparna Venreddy founded Interior Business Growth Hub (IBGH) to
                  help people navigate the commercial, operational, and
                  decision-making realities behind the interior industry.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-grey sm:text-base">
                  IBGH is a knowledge and advisory platform—not an interior
                  design studio, turnkey contractor, or furniture retailer.
                </p>

                <div className="mt-7 rounded-2xl bg-ivory p-5 sm:p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-forest">
                    Experience Across the Value Chain
                  </p>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {FOUNDER_CREDENTIALS.slice(0, 7).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-charcoal"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Journey Stage */}
      <div className="bg-surface">
        <WarmGlowStage
          eyebrow="Aparna's Professional Journey"
          headingPrefix="From site execution to"
          headingAccent="industry mentoring."
          subtitle="Explore how 17+ years across design, modular systems, costing, procurement, and coaching shaped IBGH."
          tabs={journeyTabs}
        />
      </div>

      {/* Industry Gaps & Why Profit, Control, Growth Bento */}
      <section className="relative overflow-hidden bg-ivory py-16 sm:py-24">
        <WatermarkPattern variant="monogram" tone="light" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10 space-y-8">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="bento-card p-7 sm:p-9 lg:col-span-6">
              <span className="inline-block rounded-full bg-ivory px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-forest">
                Industry Gaps Noticed
              </span>
              <h2 className="mt-4 font-serif text-3xl text-charcoal">
                Why creative skill alone{" "}
                <span className="italic text-forest">isn&apos;t enough.</span>
              </h2>
              <div className="mt-6 space-y-3">
                {industryGaps.map((gap, i) => (
                  <FadeUp key={gap} delay={i * 0.06}>
                    <div className="flex gap-4 rounded-2xl bg-ivory p-4">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-forest-dark text-xs font-bold text-champagne">
                        0{i + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-charcoal">
                        {gap}
                      </p>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>

            <div className="bento-card p-7 sm:p-9 lg:col-span-6">
              <span className="inline-block rounded-full bg-ivory px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-forest">
                Why Profit, Control &amp; Growth
              </span>
              <h2 className="mt-4 font-serif text-3xl text-charcoal">
                Three levels built on{" "}
                <span className="italic text-forest">real project order.</span>
              </h2>
              <div className="mt-6 space-y-3">
                {PROGRAMMES.map((p) => (
                  <Link
                    key={p.slug}
                    href={p.href}
                    className="group flex items-center justify-between rounded-2xl border border-stone bg-ivory p-4 transition-colors hover:border-forest"
                  >
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-forest">
                        Level {p.step} · {p.name}
                      </p>
                      <p className="mt-1 font-serif text-lg text-charcoal">
                        {p.tagline}
                      </p>
                      <p className="text-xs text-muted-grey">
                        {p.focusSummary}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-forest transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Mission, Vision & JCI Bento Row */}
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="bento-card p-7">
              <span className="rounded-full bg-ivory px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-forest">
                Our Mission
              </span>
              <h3 className="mt-4 font-serif text-2xl text-charcoal">
                Strengthen the industry through practical knowledge.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-grey">
                To strengthen the interior industry through practical business
                mentoring, professional development, entrepreneurial training
                and informed homeowner education.
              </p>
            </div>

            <div className="bento-card p-7">
              <span className="rounded-full bg-ivory px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-forest">
                Our Vision
              </span>
              <h3 className="mt-4 font-serif text-2xl text-charcoal">
                A more knowledgeable and professionally managed future.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-grey">
                To contribute to a more structured, knowledgeable and
                professionally managed interior industry where businesses
                operate effectively and homeowners make confident decisions.
              </p>
            </div>

            <div className="rounded-[28px] bg-forest-dark p-7 text-ivory shadow-xl">
              <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-champagne">
                Coaching &amp; JCI Credentials
              </span>
              <h3 className="mt-4 font-serif text-2xl text-white">
                Mentoring grounded in formal facilitation.
              </h3>
              <ul className="mt-4 space-y-2.5">
                {FOUNDER_CREDENTIALS.slice(7).map((cred) => (
                  <li
                    key={cred}
                    className="flex items-center gap-2.5 rounded-xl bg-white/8 px-3.5 py-2.5 text-sm text-ivory/90"
                  >
                    <Check className="h-4 w-4 shrink-0 text-champagne" />
                    <span>{cred}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <FinalConversionSection
        headlinePrefix="Find a learning or advisory path"
        headlineAccent="that fits where you are."
        description="Tell us what you are building, learning, or planning—and let's identify the right next step together."
        ctaLabel="Enquire with IBGH"
      />
    </>
  );
}
