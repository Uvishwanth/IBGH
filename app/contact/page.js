import { Check } from "lucide-react";
import { CurvedDarkHero } from "@/components/TagMangoPrimitives";
import ContactForm from "@/components/ContactForm";
import WatermarkPattern from "@/components/WatermarkPattern";

export const metadata = {
  title: "Enquire with Interior Business Growth Hub",
  description:
    "Share where you are in your journey and what you would like to explore—Profit, Control, Growth mentoring, consulting, or Home Interior Guide advisory.",
};

export default function ContactPage() {
  const prompts = [
    "Share your stage and question.",
    "Include a reply email we can use.",
    "Choose the topic that fits best.",
  ];

  return (
    <>
      <CurvedDarkHero
        eyebrow="Start a Conversation"
        titlePrefix="Share what you are"
        titleAccent="working toward."
        subtitle="Tell IBGH where you are in your journey and what you would like to explore—whether mentoring, business consulting, or home interior guidance."
        scrollTarget="#enquiry-stage"
      />

      <section id="enquiry-stage" className="relative overflow-hidden bg-ivory py-16 sm:py-24">
        <WatermarkPattern variant="compass" tone="light" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="rounded-[34px] sm:rounded-[42px] warm-stage-gradient p-4 sm:p-8 border border-champagne/40 shadow-xl">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="rounded-[28px] bg-forest-dark p-7 sm:p-9 text-ivory lg:col-span-5">
                <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-champagne">
                  A Clear First Step
                </span>
                <h2 className="mt-4 font-serif text-3xl leading-snug text-white sm:text-4xl">
                  A practical conversation, centred on your needs.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ivory/80 sm:text-base">
                  Enquiries may be about a new interior business idea, a project
                  or margin challenge, Profit / Control / Growth programmes, or
                  home interior decisions.
                </p>

                <ul className="mt-7 space-y-3 border-t border-white/12 pt-6">
                  {prompts.map((prompt) => (
                    <li
                      key={prompt}
                      className="flex items-center gap-3 rounded-2xl bg-white/8 px-4 py-3 text-sm text-ivory"
                    >
                      <Check
                        className="h-4 w-4 shrink-0 text-champagne"
                        aria-hidden="true"
                      />
                      <span>{prompt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
