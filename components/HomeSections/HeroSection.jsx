"use client";

import { CurvedDarkHero } from "@/components/TagMangoPrimitives";
import { BRAND } from "@/data/siteContent";

export default function HeroSection() {
  return (
    <CurvedDarkHero
      eyebrow="INTERIOR BUSINESS GROWTH HUB · Founded by Aparna Reddy"
      titlePrefix="Growing interior businesses. Developing future entrepreneurs."
      titleAccent="Empowering better interior decisions."
      subtitle="Practical business mentoring, structured training and homeowner education for a more knowledgeable interior industry."
      primaryCtaLabel="Business mentoring"
      primaryCtaHref="/business-mentoring-and-training"
      secondaryCtaLabel="Home buyer advisory"
      secondaryCtaHref="/home-buyer-advisory"
      scrollTarget="#philosophy"
      metrics={[
        { value: "17+ Years", label: "In the Interior Industry" },
        { value: "Aparna Reddy", label: "Founder & Principal Mentor" },
        { value: "2 Paths", label: "For the Industry · For Homeowners" },
      ]}
    />
  );
}
