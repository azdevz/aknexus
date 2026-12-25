import type { Metadata } from "next";
import { CASE_STUDIES, WORK_FILTERS } from "@/data/retainer";
import { SectionHeader, FinalCTA } from "@/components/retainer/ui";
import WorkGrid from "./WorkGrid";

export const metadata: Metadata = {
  title: "Our Work | Digital Delivery, Operations & Growth — AK Nexus",
  description:
    "Selected AK Nexus work across digital delivery, project management, operations, CRM automation, marketing and SEO.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className="bg-[#020818] text-white selection:bg-[#c9a84c] selection:text-black">
      <section className="pt-36 pb-20 md:pt-44">
        <div className="wrap max-w-6xl mx-auto">
          <SectionHeader
            as="h1"
            eyebrow="Our Work"
            title={<>Work that keeps products, teams, and <span className="gold-text">businesses moving.</span></>}
            intro="A selection of digital delivery, operations, automation, marketing, and customer-experience work."
          />
          <WorkGrid studies={CASE_STUDIES} filters={WORK_FILTERS} />
        </div>
      </section>
      <FinalCTA
        title="Have a similar challenge?"
        body="Tell us what you are working on. We will tell you honestly whether a monthly plan or a one-off project is the better fit."
        secondaryHref="/contact"
        secondaryLabel="Discuss a Similar Challenge"
      />
    </div>
  );
}
