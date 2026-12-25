"use client";

import { useState } from "react";
import type { CaseStudy } from "@/data/retainer";
import { CaseStudyCard } from "@/components/retainer/ui";

export default function WorkGrid({ studies, filters }: { studies: CaseStudy[]; filters: string[] }) {
  const [active, setActive] = useState<string | null>(null);
  const visible = active ? studies.filter((s) => s.tags.includes(active)) : studies;

  return (
    <>
      <div role="group" aria-label="Filter work by service" className="flex flex-wrap justify-center gap-2 mb-10">
        {[null, ...filters].map((f) => (
          <button
            key={f ?? "all"}
            type="button"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
            className={`px-4 py-2 rounded-full text-sm border cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d88a] ${
              active === f ? "bg-[#c9a84c] text-black border-[#c9a84c] font-semibold" : "border-white/15 bg-white/5 text-white/75 hover:text-white"
            }`}
          >
            {f ?? "All work"}
          </button>
        ))}
      </div>
      {visible.length ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visible.map((s) => (
            <CaseStudyCard key={s.slug} study={s} />
          ))}
        </div>
      ) : (
        <p className="text-center text-white/60 py-12">More work in this area is being written up. Ask us about it on a fit call.</p>
      )}
    </>
  );
}
