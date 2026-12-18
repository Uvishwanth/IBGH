import { Check } from "lucide-react";
import {
  CurvedDarkHero,
  SplitFaqSection,
  WarmGlowStage,
} from "@/components/TagMangoPrimitives";
import FinalConversionSection from "@/components/HomeSections/FinalConversionSection";
import ServiceFormatsScrollSection from "@/components/ServiceFormatsScrollSection";
import WatermarkPattern from "@/components/WatermarkPattern";
import { FadeUp } from "@/components/MotionSystem";
import {
  BUSINESS_FAQS,
  HOMEOWNER_FAQS,
  PRACTICAL_RESOURCES,
  WHO_WE_HELP_DETAILED,
} from "@/data/siteContent";

export const metadata = {
  title: "Interior Business Mentoring, Training & Consulting",
  description:
    "Practical business mentoring, structured training, and business guidance for interior professionals, entrepreneurs, and studio owners.",
};

export default function BusinessMentoringAndTrainingPage() {
  const businessAudiences = WHO_WE_HELP_DETAILED.filter(
    (item) => item.audience !== "Homeowners"
  );

  const stageTabs = [
    {
      id: "foundation",
      badge: "01",
      label: "Foundation",
      kicker: "01 · FOUNDATION",
      title: "Build the business basics",
      description:
        "Understand business models, services, clients, costing and essential workflows.",
      bullets: [
        "Business model and service foundations",
        "Pricing, costing and client basics",
      ],
      mockup: "profit",
      ctaLabel: "Enquire About Foundation",
      ctaHref: "/contact",
    },
    {
      id: "growth",
      badge: "02",
      label: "Growth",
      kicker: "02 · GROWTH",
      title: "Make better systems stick",
      description:
        "Apply repeatable methods to projects, operations, teams and business performance.",
      bullets: [
        "Project planning and operations",
        "Team coordination and review routines",
      ],
      mockup: "control",
      ctaLabel: "Enquire About Growth",
      ctaHref: "/contact",
    },
    {
      id: "advanced",
      badge: "03",
      label: "Advanced",
      kicker: "03 · ADVANCED",
      title: "Work through your challenge",
      description:
        "Explore one-to-one mentoring or consulting for focused, personalised guidance.",
      bullets: [
        "A focused challenge review",
        "Personalised implementation guidance",
      ],
      mockup: "growth",
      ctaLabel: "Enquire About Advanced",
      ctaHref: "/contact",
    },
  ];

  const faqCategories = [
    {
      label: "Programmes & Mentoring",
      items: BUSINESS_FAQS.slice(0, 4),
    },
    {
      label: "Formats & Structure",
      items: BUSINESS_FAQS.slice(4),
    },
    {
      label: "Homeowner Guide",
      items: HOMEOWNER_FAQS,
    },
  ];

  return (
    <>
      <CurvedDarkHero
        eyebrow="Business Mentoring & Training"
        titlePrefix="Practical business learning for every stage of your"
        titleAccent="interior-industry journey."
        subtitle="Build understanding, create more useful systems and work through real business challenges with an implementation-focused approach."
        primaryCtaLabel="Enquire About Mentoring"
        primaryCtaHref="/contact"
        scrollTarget="#who-we-help"
      />

      {/* Who We Help (01-04) — directly below Hero */}
      <section
        id="who-we-help"
        className="relative overflow-hidden bg-surface py-16 sm:py-24 scroll-mt-24"
      >
        <WatermarkPattern variant="compass" tone="light" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
              Who We Help
            </p>
            <h2 className="mt-3 font-serif text-3xl text-charcoal sm:text-5xl">
              Design capability grows stronger with{" "}
              <span className="italic text-forest">business capability.</span>
            </h2>
            <p className="mt-3 text-sm text-muted-grey sm:text-base">
              IBGH supports professionals from the first business idea to the
              systems needed to manage complex turnkey work.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {businessAudiences.map((item, idx) => (
              <FadeUp key={item.number} delay={idx * 0.06}>
                <div className="bento-card h-full p-6 sm:p-7">
                  <span className="inline-block rounded-full bg-ivory px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-forest">
                    {item.number}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-grey">
                    {item.description}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* A Progressive Learning Journey Stage */}
      <div id="programme-stage" className="bg-ivory">
        <WarmGlowStage
          eyebrow="A Progressive Learning Journey"
          headingPrefix="Start with the foundations."
          headingAccent="Build toward stronger systems."
          subtitle="The right programme depends on your stage, current challenges and what you want to understand next."
          tabs={stageTabs}
        />
      </div>

      {/* Section 1 above Common Questions: THE RIGHT FORMAT FOR YOUR NEEDS (Scroll Effect) */}
      <ServiceFormatsScrollSection />

      {/* Section 2 above Common Questions: TOOLS FOR IMPLEMENTATION */}
      <section className="relative overflow-hidden bg-surface py-20 sm:py-24">
        <WatermarkPattern variant="monogram" tone="light" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-champagne" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
                  TOOLS FOR IMPLEMENTATION
                </p>
              </div>
              <h2 className="mt-4 font-serif text-4xl leading-[1.08] text-charcoal sm:text-5xl">
                Take useful frameworks{" "}
                <span className="italic text-forest">back to your work.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-grey sm:text-base">
                Depending on the programme, practical materials can support
                planning, client communication, costing and project control.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {PRACTICAL_RESOURCES.map((item, idx) => (
                  <FadeUp key={item.number} delay={idx * 0.04}>
                    <div className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                      <p className="text-sm font-medium text-charcoal sm:text-base">
                        {item.title}
                      </p>
                    </div>
                  </FadeUp>
                ))}
              </div>
              <p className="mt-8 border-t border-stone pt-4 text-xs text-muted-grey">
                Specific resources and programme inclusions are confirmed with
                each offering.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Common Questions (same structure as Homepage above Final Conversion & Footer) */}
      <SplitFaqSection
        eyebrow="Common Questions"
        headingPrefix="Got questions about"
        headingAccent="IBGH"
        categories={faqCategories}
      />

      <FinalConversionSection
        headlinePrefix="Let's identify the next useful step"
        headlineAccent="for your work."
        description="Share your experience and what you want to work through."
        ctaLabel="Enquire about mentoring"
      />
    </>
  );
}
