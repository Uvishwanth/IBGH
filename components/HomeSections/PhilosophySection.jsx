"use client";

import { WarmGlowStage } from "@/components/TagMangoPrimitives";

export default function PhilosophySection() {
  const tabs = [
    {
      id: "for-industry",
      badge: "01",
      label: "For the Industry",
      kicker: "FOR THE INDUSTRY",
      title: "Build the business behind the design.",
      description:
        "Business foundations, practical frameworks and guided support for every stage of your interior-industry journey.",
      ctaLabel: "Explore mentoring & training",
      ctaHref: "/business-mentoring-and-training",
      mockup: "profit",
    },
    {
      id: "for-homeowners",
      badge: "02",
      label: "For Homeowners",
      kicker: "FOR HOMEOWNERS",
      title: "Make informed decisions before you invest.",
      description:
        "Independent educational guidance on planning, quotations, materials and choosing an interior professional.",
      ctaLabel: "Explore home advisory",
      ctaHref: "/home-buyer-advisory",
      mockup: "homeowner",
    },
  ];

  return (
    <div id="philosophy" className="bg-ivory scroll-mt-24">
      <WarmGlowStage
        eyebrow="A PRACTICAL LEARNING HUB"
        headingPrefix="A stronger interior industry starts with"
        headingAccent="better-informed decisions."
        subtitle="IBGH brings professional development and home interior education together in one independent knowledge platform—helping people learn, build systems and make decisions with more clarity."
        tabs={tabs}
      />
    </div>
  );
}
