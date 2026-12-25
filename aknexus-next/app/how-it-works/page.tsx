import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { HOW_IT_WORKS_DETAIL, PRICING_HREF, CTA } from "@/data/retainer";
import { SectionHeader, NumberedSteps, FinalCTA, PrimaryButton } from "@/components/retainer/ui";

export const metadata: Metadata = {
  title: "How It Works | The AK Nexus Monthly Retainer",
  description:
    "How the AK Nexus retainer works: fit call, agreed weekly capacity, shared backlog, tracked hours, and a monthly review to adjust priorities.",
  alternates: { canonical: "/how-it-works" },
};

const sampleWeek = [
  { day: "Mon", items: ["Priority check-in", "Landing page copy updates"] },
  { day: "Tue", items: ["Sprint board grooming", "Vendor follow-up"] },
  { day: "Wed", items: ["SEO content brief", "CRM workflow fix"] },
  { day: "Thu", items: ["Client onboarding emails", "QA on site release"] },
  { day: "Fri", items: ["Work log summary", "Next week's priorities"] },
];

export default function HowItWorksPage() {
  return (
    <div className="bg-[#020818] text-white selection:bg-[#c9a84c] selection:text-black">
      <section className="pt-36 pb-12 md:pt-44">
        <div className="wrap">
          <SectionHeader
            as="h1"
            eyebrow="How It Works"
            title={<>A simple way to add <span className="gold-text">reliable execution capacity</span> to your business.</>}
            intro="You choose a weekly hour allocation. We keep one shared backlog, agree priorities with you, and track every hour against the work delivered."
          />
          <div className="flex justify-center -mt-4">
            <div className="p-4 rounded-2xl border border-[#c9a84c]/30 bg-[rgba(201,168,76,0.06)] inline-flex items-center gap-3 text-sm text-[#f5d88a]">
              <ShieldCheck size={18} aria-hidden />
              <span>Priorities are agreed together. Capacity is finite, so the most important work goes first.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap max-w-4xl mx-auto">
          <NumberedSteps steps={HOW_IT_WORKS_DETAIL} />
        </div>
      </section>

      <section className="py-20 border-t border-white/10 bg-[rgba(5,13,31,0.6)]">
        <div className="wrap max-w-6xl mx-auto">
          <SectionHeader
            eyebrow="Example"
            title="What a week on a 20-hour plan can look like"
            intro="An illustrative week. Your actual work depends on the priorities we agree."
          />
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 mb-12">
            {sampleWeek.map((d) => (
              <div key={d.day} className="p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#f5d88a]">{d.day}</span>
                <ul className="mt-3 space-y-2 list-none p-0">
                  {d.items.map((i) => (
                    <li key={i} className="text-sm text-white/80 p-2.5 rounded-lg bg-white/5 border border-white/5">{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex justify-center">
            <PrimaryButton href={PRICING_HREF}>{CTA.explorePlans}</PrimaryButton>
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
