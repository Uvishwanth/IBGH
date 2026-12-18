import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  CurvedDarkHero,
  SplitFaqSection,
  WarmGlowStage,
} from "@/components/TagMangoPrimitives";
import HomeownerChecklistInteractive from "@/components/HomeownerChecklistInteractive";
import FinalConversionSection from "@/components/HomeSections/FinalConversionSection";
import WatermarkPattern from "@/components/WatermarkPattern";
import { HOMEOWNER_ADVISORY_TOPICS, HOMEOWNER_FAQS } from "@/data/siteContent";

export const metadata = {
  title: "Home Interior Planning & Interior Designer Selection Guide",
  description:
    "Plan your home interiors with knowledge, clarity and confidence. Independent educational guidance on quotations, materials, budgets, and designer selection.",
};

export default function HomeBuyerAdvisoryPage() {
  const guideTabs = [
    {
      id: "scope",
      badge: "01",
      label: "Scope & Brief",
      kicker: "Before Comparing Proposals",
      title: "Clarify rooms, priorities, and scope boundaries.",
      description:
        "Read every proposed scope line by line and document what is included, excluded, or assumed before comparing totals.",
      mockup: "homeowner",
      ctaLabel: "Request Scope Review",
      ctaHref: "/contact",
    },
    {
      id: "specs",
      badge: "02",
      label: "Materials",
      kicker: "Beyond Headline Prices",
      title: "Compare core boards, hardware, and finishes objectively.",
      description:
        "Understand ply/board grades, modular hardware brands, and surface finishes so you evaluate real value across quotes.",
      mockup: "profit",
      ctaLabel: "Ask About Specifications",
      ctaHref: "/contact",
    },
    {
      id: "milestones",
      badge: "03",
      label: "Payments",
      kicker: "Stage Accountability",
      title: "Tie every payment milestone to tangible site progress.",
      description:
        "Map a realistic project sequence and confirm drawing sign-off, production, and handover expectations early.",
      mockup: "control",
      ctaLabel: "Request Advisory Call",
      ctaHref: "/contact",
    },
    {
      id: "agreement",
      badge: "04",
      label: "Selection",
      kicker: "Choosing Right",
      title: "Prepare the right questions before signing an agreement.",
      description:
        "Evaluate interior professionals on relevant project experience, communication clarity, and execution governance.",
      mockup: "growth",
      ctaLabel: "Request Home Buyer Guidance",
      ctaHref: "/contact",
    },
  ];

  return (
    <>
      <CurvedDarkHero
        eyebrow="Home Buyer Advisory"
        titlePrefix="Plan your home interiors with"
        titleAccent="knowledge, clarity and confidence."
        subtitle="IBGH helps homeowners understand the process before investing. It is an independent educational and advisory service—not an interior execution or turnkey firm."
        primaryCtaLabel="Request Home Buyer Guidance"
        primaryCtaHref="/contact"
        secondaryCtaLabel="Get Planning Checklist"
        secondaryCtaHref="#checklist"
        scrollTarget="#guide-stage"
        metrics={[
          { value: "Independent", label: "Zero Contractor Bias" },
          { value: "6-Point", label: "Smart Planning Checklist" },
          { value: "Proposal", label: "Quotation & Spec Clarity" },
        ]}
      />

      <div id="guide-stage" className="bg-ivory">
        <WarmGlowStage
          eyebrow="Homeowner Advisory Focus"
          headingPrefix="Understand the proposal"
          headingAccent="before you agree to it."
          subtitle="Review each stage of your home interior planning journey before committing to a contract."
          tabs={guideTabs}
        />
      </div>

      {/* Interactive Checklist */}
      <section id="checklist" className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <HomeownerChecklistInteractive />
        </div>
      </section>

      {/* How IBGH Helps Bento */}
      <section className="relative overflow-hidden bg-ivory py-16 sm:py-24">
        <WatermarkPattern variant="compass" tone="light" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="bento-card p-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px]">
                  <Image
                    src="/images/home-living.jpg"
                    alt="Warm modern residence living area illustrating clear material and layout planning"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bento-card p-7 sm:p-10">
                <span className="inline-block rounded-full bg-ivory px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-forest">
                  How IBGH Can Help
                </span>
                <h2 className="mt-3 font-serif text-3xl text-charcoal sm:text-4xl">
                  Guidance tailored to your home,{" "}
                  <span className="italic text-forest">
                    requirements &amp; stage.
                  </span>
                </h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {HOMEOWNER_ADVISORY_TOPICS.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2.5 rounded-2xl bg-ivory p-4 text-sm text-charcoal"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2.5 rounded-full bg-forest-dark px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-forest transition-colors"
                  >
                    <span>Request Home Buyer Guidance</span>
                    <ArrowRight className="h-4 w-4 text-champagne" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SplitFaqSection
        headingPrefix="Home Buyer"
        headingAccent="Questions"
        categories={[{ label: "Homeowner FAQs", items: HOMEOWNER_FAQS }]}
      />

      <FinalConversionSection
        headlinePrefix="Ask the questions you want answered"
        headlineAccent="before you decide."
        description="Share where you are in your home project and what you would like to understand—from quotation review to designer selection."
        ctaLabel="Request home buyer guidance"
      />
    </>
  );
}
