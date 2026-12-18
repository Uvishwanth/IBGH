import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-ivory pt-28 pb-20 px-4">
      <div className="mx-auto max-w-3xl rounded-[36px] bg-surface p-8 sm:p-14 text-center border border-stone shadow-lg">
        <span className="inline-block rounded-full bg-ivory px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-forest">
          404 · Page Not Found
        </span>
        <h1 className="mt-5 font-serif text-4xl text-charcoal sm:text-6xl">
          The page you are looking for{" "}
          <span className="italic text-forest">has moved.</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-grey">
          Return to the Interior Business Growth Hub homepage or explore our
          Profit, Control &amp; Growth programmes.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full pill-champagne-btn px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em]"
          >
            <span>Go Home</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/business-mentoring-and-training"
            className="inline-flex items-center gap-2 rounded-full border border-stone bg-ivory px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-charcoal hover:border-forest transition-colors"
          >
            <span>Explore Mentoring</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
