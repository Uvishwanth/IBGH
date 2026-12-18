import HeroSection from "@/components/HomeSections/HeroSection";
import PhilosophySection from "@/components/HomeSections/PhilosophySection";
import WhoWeHelpSection from "@/components/HomeSections/WhoWeHelpSection";
import SignatureFrameworkSection from "@/components/HomeSections/SignatureFrameworkSection";
import FounderSection from "@/components/HomeSections/FounderSection";
import ResourcesSection from "@/components/HomeSections/ResourcesSection";
import InsightsPreviewSection from "@/components/HomeSections/InsightsPreviewSection";
import FinalConversionSection from "@/components/HomeSections/FinalConversionSection";
import { SplitFaqSection } from "@/components/TagMangoPrimitives";
import { BUSINESS_FAQS, HOMEOWNER_FAQS } from "@/data/siteContent";

export const metadata = {
  title: "Interior Business Growth Hub | Business mentoring by Aparna Reddy",
  description:
    "Practical business mentoring, structured training and homeowner guidance from Interior Business Growth Hub (IBGH), founded by Aparna Reddy.",
};

export default function HomePage() {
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
      <HeroSection />
      <PhilosophySection />
      <WhoWeHelpSection />
      <SignatureFrameworkSection />
      <ResourcesSection />
      <InsightsPreviewSection />
      <FounderSection />
      <SplitFaqSection
        headingPrefix="Got questions about"
        headingAccent="IBGH"
        categories={faqCategories}
      />
      <FinalConversionSection />
    </>
  );
}
