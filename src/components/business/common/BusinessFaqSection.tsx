"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

// const faqs = [
//   {
//     question: "Which industries do you serve?",
//     answer:
//       "We provide engineering and infrastructure solutions for industrial facilities, transportation, commercial developments, energy projects and public infrastructure.",
//   },
//   {
//     question: "Do you provide end-to-end project execution?",
//     answer:
//       "Yes. We handle planning, design, engineering, execution, quality assurance and project delivery.",
//   },
//   {
//     question: "How do you maintain quality standards?",
//     answer:
//       "Every project follows strict engineering standards, safety regulations, quality inspections and documentation procedures.",
//   },
//   {
//     question: "Can Harshly Group manage large-scale infrastructure projects?",
//     answer:
//       "Absolutely. Our multidisciplinary engineering team has experience delivering complex infrastructure and industrial projects.",
//   },
//   {
//     question: "How can I request a consultation?",
//     answer:
//       "You can contact our team through the Contact Us page. We'll review your requirements and schedule a consultation.",
//   },
// ];

import type { Business } from "@/types/business";

interface Props {
  business: Business;
}

export default function BusinessFaqSection({
  business,
}: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">

        <div className="grid gap-20 lg:grid-cols-[0.9fr_1.1fr]">

          {/* Left */}

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.32em] text-orange-500">
              Frequently Asked Questions
            </p>

            <h2 className="mt-5 text-4xl font-bold text-slate-900 lg:text-5xl">
  {business.faqTitle}
</h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
  {business.faqDescription}
</p>

          </div>

          {/* Right */}

          <div className="space-y-5">

            {business.faqs.map((faq, index) => {

              const isOpen = activeIndex === index;

              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-xl border border-slate-200"
                >

                  <button
                    onClick={() =>
                      setActiveIndex(isOpen ? null : index)
                    }
                    className="flex w-full items-center justify-between bg-white px-7 py-6 text-left"
                  >

                    <span className="text-lg font-semibold text-slate-900">
                      {faq.question}
                    </span>

                    <ChevronDown
                      className={`transition duration-300 ${
                        isOpen ? "rotate-180 text-orange-500" : ""
                      }`}
                    />

                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-200 bg-slate-50 px-7 py-6">

                      <p className="leading-8 text-slate-600">
                        {faq.answer}
                      </p>

                    </div>
                  )}

                </div>
              );

            })}

          </div>

        </div>

      </div>
    </section>
  );
}