import { Calendar, Lightbulb, SquarePlay } from "lucide-react";
import { CurvedDarkHero } from "@/components/TagMangoPrimitives";
import FinalConversionSection from "@/components/HomeSections/FinalConversionSection";
import WatermarkPattern from "@/components/WatermarkPattern";
import { FadeUp } from "@/components/MotionSystem";
import { KNOWLEDGE_TOPICS } from "@/data/siteContent";

export const metadata = {
  title: "Interior Business Insights, Home Interior Guides & Events",
  description:
    "A knowledge centre for people building an interior business, developing a career or planning a home.",
};

const TOPIC_ICONS = {
  "01": Lightbulb,
  "02": Lightbulb,
  "03": SquarePlay,
  "04": Calendar,
};

export default function InsightsAndEventsPage() {
  const learningTags = [
    "Business foundations",
    "Project systems",
    "Home planning",
  ];

  return (
    <>
      <CurvedDarkHero
        eyebrow="Insights, Events & Knowledge"
        titlePrefix="Insights, knowledge and"
        titleAccent="opportunities to grow."
        subtitle="A knowledge centre for people building an interior business, developing a career or planning a home."
        primaryCtaLabel="Explore Mentoring & Training"
        primaryCtaHref="/business-mentoring-and-training"
        secondaryCtaLabel="Enquire With IBGH"
        secondaryCtaHref="/contact"
        scrollTarget="#topics"
      />

      {/* Section 2: KNOWLEDGE TOPICS */}
      <section
        id="topics"
        className="relative overflow-hidden bg-surface py-20 sm:py-24 scroll-mt-24"
      >
        <WatermarkPattern variant="monogram" tone="light" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-champagne" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
                  KNOWLEDGE TOPICS
                </p>
              </div>
              <h2 className="mt-3 font-serif text-3xl leading-[1.08] text-charcoal sm:text-5xl">
                Practical ideas for{" "}
                <span className="italic text-forest">
                  work, business and home.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <p className="text-sm leading-relaxed text-muted-grey sm:text-base">
                Guidance that respects the complexity of each project and the
                different stages of a professional journey.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {KNOWLEDGE_TOPICS.map((topic, idx) => {
              const Icon = TOPIC_ICONS[topic.number] || Lightbulb;
              return (
                <FadeUp key={topic.number} delay={idx * 0.05}>
                  <article className="bento-card flex h-full flex-col justify-between p-6 sm:p-7">
                    <div>
                      <Icon
                        className="h-4 w-4 text-champagne"
                        aria-hidden="true"
                      />
                      <p className="mt-6 text-[11px] font-bold tracking-[0.18em] text-forest">
                        {topic.number}
                      </p>
                      <h3 className="mt-3 font-serif text-2xl leading-snug text-charcoal">
                        {topic.title}
                      </h3>
                    </div>
                  </article>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: FROM LEARNING TO ACTION */}
      <section className="relative overflow-hidden bg-ivory py-20 sm:py-24">
        <WatermarkPattern variant="sweep" tone="light" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="rounded-[34px] sm:rounded-[42px] warm-stage-gradient p-4 sm:p-8 border border-champagne/40 shadow-[0_24px_60px_-28px_rgba(36,75,60,0.18)]">
            <div className="rounded-[28px] bg-surface p-6 sm:p-10 lg:p-12">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="h-px w-6 bg-champagne" />
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
                      FROM LEARNING TO ACTION
                    </p>
                  </div>
                  <h2 className="mt-3 font-serif text-3xl leading-[1.08] text-charcoal sm:text-5xl">
                    Understand a new idea.{" "}
                    <span className="italic text-forest">
                      Put it into practice.
                    </span>
                  </h2>
                </div>

                <div className="lg:col-span-6">
                  <p className="text-sm leading-relaxed text-muted-grey sm:text-base">
                    Future insights and programme resources will explore the
                    practical questions that come up when managing an interior
                    business or planning an interior project.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {learningTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-stone bg-ivory px-4 py-1.5 text-xs font-medium text-charcoal"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: WORKSHOPS & WEBINARS / Upcoming events */}
      <section className="relative overflow-hidden bg-surface py-20 sm:py-24">
        <WatermarkPattern variant="corner" tone="light" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-champagne" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
                  WORKSHOPS &amp; WEBINARS
                </p>
              </div>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-charcoal sm:text-4xl">
                Upcoming events
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="bento-card flex items-start gap-4 bg-ivory/45 p-6 sm:p-8">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-stone bg-surface text-champagne">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-charcoal sm:text-lg">
                    No new events have been announced.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-grey sm:text-base">
                    Confirmed programme details will be shared here, including
                    audience, format, learning outcomes, duration and
                    registration information.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalConversionSection
        eyebrow="A CONSIDERED NEXT STEP"
        headlinePrefix="Have a question you would like"
        headlineAccent="IBGH to explore?"
        description="Get in touch about a business challenge, a future workshop or home interior guidance."
        ctaLabel="Enquire with IBGH"
      />
    </>
  );
}
