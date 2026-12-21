"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "Are Colorier Leaves products suitable for sensitive skin?",
    a: "Yes. Our formulas are crafted to feel gentle and comfortable on the skin. We focus on carefully selected botanical extracts and avoid unnecessary harsh additives. If your skin is highly reactive, we recommend patch testing before regular use.",
  },
  {
    q: "How often should I apply daily moisturizers and serums?",
    a: "Apply morning and evening onto clean, slightly damp skin. A small quantity is typically enough to nourish and hydrate evenly without any heavy or greasy residue.",
  },
  {
    q: "Are your ingredients cruelty-free and paraben-free?",
    a: "Yes. Every formula in the Colorier Leaves range is paraben-free, cruelty-free, and dermatologist tested for safe everyday home and professional salon use.",
  },
];

/**
 * Interactive FAQ accordion section styled in the Leaves theme.
 */
export default function LeavesFaq({ isPremium = false }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className={`w-full py-14 sm:py-20 border-t transition-colors duration-500 ${
        isPremium ? "bg-zinc-950 border-zinc-900 text-white" : "bg-[#FDFBF7] border-zinc-200/70 text-zinc-900"
      }`}
    >
      <div className="max-w-3xl mx-auto px-6 sm:px-8">
        <div className="text-center mb-10" data-aos="fade-up">
          <span
            className={`block text-[10px] font-bold tracking-[0.22em] uppercase mb-2 ${
              isPremium ? "text-amber-400" : "text-orange-600"
            }`}
          >
            FAQ Leaves
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
            <span className={isPremium ? "text-amber-400" : "text-orange-600"}>Everything</span> you need to know.
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-zinc-500">
            Simple answers about our formulas, ingredients, and everyday skincare.
          </p>
        </div>

        <div className="space-y-3" data-aos="fade-up" data-aos-delay="100">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`rounded-2xl overflow-hidden border transition-colors ${
                  isPremium
                    ? "bg-zinc-900 border-zinc-800 text-white"
                    : isOpen
                      ? "bg-zinc-950 border-zinc-900 text-white shadow-sm"
                      : "bg-white border-zinc-200/80 text-zinc-900"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 flex items-center justify-between text-left gap-4 cursor-pointer"
                >
                  <span className="text-sm font-semibold">{item.q}</span>
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-sm shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    } ${
                      isPremium
                        ? "bg-amber-400/15 text-amber-400"
                        : isOpen
                          ? "bg-orange-600 text-white"
                          : "bg-zinc-100 text-zinc-700"
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5">
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isPremium || isOpen ? "text-zinc-300" : "text-zinc-600"
                      }`}
                    >
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
