"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How quickly will I receive a response?",
    answer:
      "Our team typically responds to all business inquiries within 24 business hours. For urgent requests, you can also contact us directly by phone.",
  },
  {
    question: "Do you provide services across India?",
    answer:
      "Yes. Harshly Group provides engineering, industrial, fire & safety, water, automation, EV and consulting services across PAN India.",
  },
  {
    question: "Can I request a customized quotation?",
    answer:
      "Absolutely. Simply submit your project requirements through the contact form, and our experts will prepare a customized proposal based on your needs.",
  },
  {
    question: "Which industries do you serve?",
    answer:
      "We serve infrastructure, industrial manufacturing, fire & safety, healthcare, education, water treatment, automation, EV and various commercial sectors.",
  },
  {
    question: "Can I schedule a meeting with your experts?",
    answer:
      "Yes. After reviewing your inquiry, our team will contact you to arrange an online or onsite meeting at your convenience.",
  },
  {
    question: "Do you provide post-project support?",
    answer:
      "Yes. We believe in long-term partnerships and continue providing technical guidance and support even after successful project completion.",
  },
];

export default function ContactFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">

        <div className="mb-16 text-center">
          <span className="inline-flex rounded-full border border-orange-500/20 bg-orange-100 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
            Frequently Asked Questions
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900">
            Have Questions? We've Got Answers.
          </h2>

          <p className="mt-5 text-lg text-slate-600">
            Find answers to the most commonly asked questions about our
            engineering and consulting services.
          </p>
        </div>

        <div className="space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
              >
                <button
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                >
                  <h3 className="text-lg font-semibold text-slate-900">
                    {faq.question}
                  </h3>

                  <ChevronDown
                    className={`transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-orange-500" : ""
                    }`}
                    size={22}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 leading-8 text-slate-600">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}