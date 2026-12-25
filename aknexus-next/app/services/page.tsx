import type { Metadata } from "next";
import { Sparkles, CheckCircle2 } from "lucide-react";
import { SERVICE_PILLARS, AUTOMATION_EXAMPLES, PRICING_HREF, CTA } from "@/data/retainer";
import { SectionHeader, ServiceCard, FinalCTA, PrimaryButton } from "@/components/retainer/ui";

export const metadata: Metadata = {
  title: "Services | Websites, Project Management, Operations, Marketing, SEO & Customer Success — AK Nexus",
  description:
    "Six connected service areas you can use with one monthly hour allocation: website delivery, project management, business operations, marketing, SEO/AEO/GEO and customer success.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="bg-[#020818] text-white selection:bg-[#c9a84c] selection:text-black">
      <section className="pt-36 pb-16 md:pt-44">
        <div className="wrap">
          <SectionHeader
            as="h1"
            eyebrow="Services"
            title={<>One retainer. <span className="gold-text">Six connected service areas.</span></>}
            intro="Use your weekly hours across the work your business needs. We agree the priorities with you, assign the right work, and track time against delivery."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_PILLARS.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <section id="automation" className="py-20 border-t border-white/10 bg-[rgba(5,13,31,0.6)] scroll-mt-24">
        <div className="wrap max-w-5xl mx-auto">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 rounded-xl bg-[#c9a84c]/15 text-[#f5d88a] flex items-center justify-center">
              <Sparkles size={24} aria-hidden />
            </div>
          </div>
          <SectionHeader
            eyebrow="Across Every Service"
            title="AI & workflow automation"
            intro="Automation is not a separate package. It is how we reduce repetitive work inside each service area, so more of your hours go to work that needs a person."
          />
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0 mb-12">
            {AUTOMATION_EXAMPLES.map((e) => (
              <li key={e} className="p-4 rounded-xl border border-white/10 bg-white/[0.02] flex items-start gap-3 text-sm text-white/80">
                <CheckCircle2 size={16} className="text-[#f5d88a] flex-shrink-0 mt-0.5" aria-hidden />
                {e}
              </li>
            ))}
          </ul>
          <div className="flex justify-center">
            <PrimaryButton href={PRICING_HREF}>{CTA.explorePlans}</PrimaryButton>
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
