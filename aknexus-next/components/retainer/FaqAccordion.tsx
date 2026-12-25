"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FaqAccordion({ faqs }: { faqs: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = open === idx;
        const panelId = `${baseId}-panel-${idx}`;
        return (
          <div key={faq.question} className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : idx)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-semibold text-base text-white hover:text-[#f5d88a] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#f5d88a] rounded-2xl"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={20}
                  aria-hidden
                  className={`text-[#f5d88a] flex-shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
            </h3>
            <div id={panelId} hidden={!isOpen} className="px-5 sm:px-6 pb-6 text-sm text-white/70 leading-relaxed border-t border-white/5 pt-4">
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
