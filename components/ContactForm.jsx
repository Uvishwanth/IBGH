"use client";

import { useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { ENQUIRY_TOPICS } from "@/data/siteContent";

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
    body: "If you have a question about an enquiry you sent, please use this contact form and explain what you would like us to review.",
  },
];

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(ENQUIRY_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !message.trim() || !consent) {
      setError(
        "Please complete every required field and agree to the privacy notice."
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          topic,
          message: message.trim(),
          consent,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(
          data.error ||
          "Please complete every required field and agree to the privacy notice."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setError(
        "Something went wrong while sending your enquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-[28px] bg-surface p-8 sm:p-10 shadow-sm">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest text-white">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-serif text-3xl text-charcoal">
          Thank you, {name}.
        </h3>
        <p className="mt-3 text-base leading-relaxed text-muted-grey">
          Your enquiry regarding{" "}
          <span className="font-semibold text-charcoal">{topic}</span> has been
          received. IBGH will review your message and respond via{" "}
          <span className="font-semibold text-charcoal">{email}</span>.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setPhone("");
            setMessage("");
            setConsent(false);
          }}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-forest px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-white"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[28px] bg-surface p-6 sm:p-10 space-y-5 shadow-sm"
    >
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div>
        <label
          htmlFor="enquiry-name"
          className="block text-xs font-bold uppercase tracking-[0.14em] text-charcoal"
        >
          Your name <span className="text-forest">*</span>
        </label>
        <input
          id="enquiry-name"
          name="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          className="mt-2 w-full rounded-2xl border border-stone bg-ivory px-4 py-3 text-sm text-charcoal outline-none transition-colors focus:border-forest"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-xs font-bold uppercase tracking-[0.14em] text-charcoal"
          >
            Email address <span className="text-forest">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2 w-full rounded-2xl border border-stone bg-ivory px-4 py-3 text-sm text-charcoal outline-none transition-colors focus:border-forest"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-xs font-bold uppercase tracking-[0.14em] text-charcoal"
          >
            Phone number (optional)
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="mt-2 w-full rounded-2xl border border-stone bg-ivory px-4 py-3 text-sm text-charcoal outline-none transition-colors focus:border-forest"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-topic"
          className="block text-xs font-bold uppercase tracking-[0.14em] text-charcoal"
        >
          What would you like to discuss? <span className="text-forest">*</span>
        </label>
        <select
          id="enquiry-topic"
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-2 w-full rounded-2xl border border-stone bg-ivory px-4 py-3 text-sm text-charcoal outline-none transition-colors focus:border-forest"
        >
          {ENQUIRY_TOPICS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-xs font-bold uppercase tracking-[0.14em] text-charcoal"
        >
          A little about what you need <span className="text-forest">*</span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your background, current challenge, or project stage..."
          className="mt-2 w-full rounded-2xl border border-stone bg-ivory px-4 py-3 text-sm text-charcoal outline-none transition-colors focus:border-forest"
        />
      </div>

      <div className="border-t border-stone pt-4 space-y-3">
        <div className="flex items-start gap-3">
          <input
            id="enquiry-consent"
            name="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 accent-forest"
          />
          <label
            htmlFor="enquiry-consent"
            className="text-sm leading-relaxed text-muted-grey"
          >
            I have read the{" "}
            <button
              type="button"
              onClick={() => setShowPrivacy((prev) => !prev)}
              aria-expanded={showPrivacy}
              className="inline-flex items-center gap-1 font-semibold text-forest underline underline-offset-2"
            >
              <span>privacy notice</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${showPrivacy ? "rotate-180" : ""
                  }`}
              />
            </button>{" "}
            and agree that IBGH may use these details to respond.
          </label>
        </div>

        {showPrivacy && (
          <div className="rounded-2xl border border-stone bg-ivory p-4 text-xs text-muted-grey space-y-2">
            {PRIVACY_SECTIONS.map((sec) => (
              <p key={sec.title}>
                <strong className="text-charcoal">{sec.title}:</strong>{" "}
                {sec.body}
              </p>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-3 rounded-full pill-champagne-btn px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] transition-all disabled:opacity-60"
        >
          <span>{submitting ? "Sending enquiry..." : "Send enquiry"}</span>
          <ArrowRight className="h-4 w-4" />
        </button>

        <p className="text-xs text-muted-grey">
          Required fields are marked with <span className="text-forest">*</span>.
        </p>
      </div>
    </form>
  );
}
