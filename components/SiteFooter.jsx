import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND } from "@/data/siteContent";
import WatermarkPattern from "@/components/WatermarkPattern";
import PrivacyModalButton from "@/components/PrivacyModalButton";

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-forest-dark text-ivory pt-16 pb-12 border-t border-white/10">
      <WatermarkPattern variant="corner" tone="dark" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Oversized watermark wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden pb-10 border-b border-white/10"
        >
          <p className="text-center font-serif text-[clamp(3.25rem,11vw,9.5rem)] leading-none tracking-tight text-white/[0.045]">
            Interior Business Growth Hub
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <Image
                src={BRAND.logo}
                alt={BRAND.logoAlt}
                width={836}
                height={381}
                className="h-12 w-auto"
              />
            </Link>

            <p className="mt-5 max-w-sm font-serif text-xl leading-snug text-white/95">
              {BRAND.philosophy}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/65">
              Founded by {BRAND.founderName}. Practical mentoring, business
              systems, and independent homeowner education.
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne">
                Explore IBGH
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/business-mentoring-and-training"
                    className="hover:text-white transition-colors"
                  >
                    Business Mentoring &amp; Training
                  </Link>
                </li>
                <li>
                  <Link
                    href="/home-buyer-advisory"
                    className="hover:text-white transition-colors"
                  >
                    Home Buyer Advisory
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne">
                Programmes
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
                <li>
                  <Link
                    href="/business-mentoring-and-training#profit"
                    className="hover:text-white transition-colors"
                  >
                    Profit
                  </Link>
                </li>
                <li>
                  <Link
                    href="/business-mentoring-and-training#control"
                    className="hover:text-white transition-colors"
                  >
                    Control
                  </Link>
                </li>
                <li>
                  <Link
                    href="/business-mentoring-and-training#growth"
                    className="hover:text-white transition-colors"
                  >
                    Growth
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne">
                Hub &amp; Resources
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
                <li>
                  <Link
                    href="/about-ibgh"
                    className="hover:text-white transition-colors"
                  >
                    About IBGH
                  </Link>
                </li>
                <li>
                  <Link
                    href="/insights-and-events"
                    className="hover:text-white transition-colors"
                  >
                    Insights &amp; Events
                  </Link>
                </li>
                <li>
                  <a
                    href="/downloads/home-interior-planning-checklist.txt"
                    download
                    className="hover:text-white transition-colors"
                  >
                    Smart Homeowner Checklist
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne">
                A Thoughtful Next Step
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ivory/70">
                Whether you are developing a business or planning a home, start
                with a conversation.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-champagne/50 bg-white/5 px-5 py-2.5 text-xs font-semibold text-champagne transition-colors hover:bg-champagne hover:text-forest-dark"
              >
                <span>Enquire with IBGH</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Interior Business Growth Hub. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ivory/70">
              Independent Mentoring &amp; Advisory
            </span>
            <PrivacyModalButton className="hover:text-white transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
}
