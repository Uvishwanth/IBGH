"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const PRIVACY_SECTIONS = [
  {
    title: "Information you share",
    body: "The website enquiry form collects your name, email address, the topic you select, the message you write and, if you choose to share it, a phone number.",
  },
  {
    title: "How it is used",
    body: "IBGH uses these details to review your enquiry and respond to it. Your enquiry is stored securely so it can be handled by the business.",
  },
  {
    title: "Your choice",
    body: "You may decide not to submit the form. A required consent choice lets IBGH use the information in order to respond to the enquiry you send.",
  },
  {
    title: "Questions about information you provided",
    body: "If you have a question about an enquiry you sent, please use the website contact form and explain what you would like us to review.",
  },
];

export default function PrivacyModalButton({
  label = "Privacy Notice",
  className = "hover:text-white transition-colors underline underline-offset-2",
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={className}
      >
        {label}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-forest-dark/75 p-4 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="privacy-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-stone bg-ivory p-6 sm:p-8 text-charcoal shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-stone pb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-forest">
                    Your Information
                  </p>
                  <h2
                    id="privacy-modal-title"
                    className="mt-1 font-serif text-3xl text-charcoal"
                  >
                    Privacy Notice
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Close privacy notice"
                  onClick={() => setOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full border border-stone bg-surface text-charcoal hover:border-forest"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {PRIVACY_SECTIONS.map((sec, idx) => (
                  <div
                    key={sec.title}
                    className="rounded-2xl border border-stone bg-surface p-5"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-forest">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-1.5 font-serif text-xl text-charcoal">
                      {sec.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-grey">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
