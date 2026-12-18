"use client";

import { useState } from "react";
import { Check, Download } from "lucide-react";
import { HOMEOWNER_CHECKLIST_STEPS } from "@/data/siteContent";

export default function HomeownerChecklistInteractive() {
  const [checked, setChecked] = useState({});

  const toggle = (num) => {
    setChecked((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const completedCount = Object.values(checked).filter(Boolean).length;

  return (
    <div className="bento-card p-6 sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone pb-6">
        <div>
          <span className="inline-block rounded-full bg-ivory px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-forest">
            Smart Homeowner&apos;s Interior Checklist
          </span>
          <h3 className="mt-2 font-serif text-2xl text-charcoal sm:text-3xl">
            Six essential checks before signing an interior agreement
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-ivory px-4 py-2 text-xs font-bold text-forest border border-stone">
            {completedCount} / {HOMEOWNER_CHECKLIST_STEPS.length} reviewed
          </span>
          <a
            href="/downloads/home-interior-planning-checklist.txt"
            download
            className="inline-flex items-center gap-2 rounded-full pill-champagne-btn px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Printable (.txt)</span>
          </a>
        </div>
      </div>

      <div className="mt-7 grid gap-4 md:grid-cols-2">
        {HOMEOWNER_CHECKLIST_STEPS.map((item) => {
          const isChecked = !!checked[item.number];
          return (
            <button
              key={item.number}
              type="button"
              onClick={() => toggle(item.number)}
              aria-pressed={isChecked}
              className={`flex items-start gap-4 rounded-2xl border p-5 text-left transition-all ${
                isChecked
                  ? "border-forest bg-ivory shadow-xs"
                  : "border-stone bg-ivory/40 hover:border-champagne"
              }`}
            >
              <span
                className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-colors ${
                  isChecked
                    ? "border-forest bg-forest text-white"
                    : "border-stone bg-surface text-transparent"
                }`}
                aria-hidden="true"
              >
                <Check className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-forest">
                  {item.number} · {item.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-charcoal">
                  {item.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
