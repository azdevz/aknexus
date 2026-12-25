import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Clock, Users, ArrowRight } from "lucide-react";
import { RETAINER_PLANS, RETAINER_FAQS, PRICING_TERMS, SERVICE_PILLARS, BOOK_CALL_HREF, CONTACT_HREF } from "@/data/retainer";
import { SectionHeader, PlanCard, FinalCTA } from "@/components/retainer/ui";
import FaqAccordion from "@/components/retainer/FaqAccordion";

export const metadata: Metadata = {
  title: "Pricing | Flexible Monthly Plans — AK Nexus",
  description:
    "Choose 20, 40, 80 or 120+ hours per week and use them across websites, project management, operations, marketing, SEO and customer success. Plans from $1,699/month.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <div className="bg-[#020818] text-white selection:bg-[#c9a84c] selection:text-black">
      <section className="pt-36 pb-12 md:pt-44">
        <div className="wrap">
          <SectionHeader
            as="h1"
            eyebrow="Monthly Plans"
            title={
              <>
                Flexible Monthly Plans: <span className="gold-text">Pick Your Hours,</span> Use Them Across Your Business
              </>
            }
            intro="Get dependable execution support without hiring several people. Choose 20, 40, 80, or 120+ hours per week and use your allocated time across websites, project management, operations, marketing, SEO, customer success, and workflow automation."
          />
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/60 -mt-6">
            <span className="flex items-center gap-1.5"><Users size={16} className="text-[#f5d88a]" aria-hidden />One primary point of contact</span>
            <span className="flex items-center gap-1.5"><Clock size={16} className="text-[#f5d88a]" aria-hidden />Tracked hours and work log</span>
            <span className="flex items-center gap-1.5"><ShieldCheck size={16} className="text-[#f5d88a]" aria-hidden />Priced in USD, billed monthly</span>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="wrap max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 pt-3">
            {RETAINER_PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
              <h2 className="font-bold text-lg text-white mb-2">Need one defined project instead?</h2>
              <p className="text-white/70 text-sm leading-relaxed mb-4">
                Monthly plans are for ongoing work. A website build, a CRM migration, or another clearly scoped piece of work can be quoted separately.
              </p>
              <Link href={CONTACT_HREF} className="text-sm font-semibold text-[#f5d88a] hover:underline inline-flex items-center gap-1">
                Ask for a project quote <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
            <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
              <h2 className="font-bold text-lg text-white mb-2">Not ready for 20 hours a week?</h2>
              <p className="text-white/70 text-sm leading-relaxed mb-4">
                For qualified clients we can scope a short paid pilot or starter block after a fit call, so you can see how we work before committing.
              </p>
              <Link href={BOOK_CALL_HREF} className="text-sm font-semibold text-[#f5d88a] hover:underline inline-flex items-center gap-1">
                Book a fit call <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-white/10 bg-[rgba(5,13,31,0.6)]">
        <div className="wrap max-w-5xl mx-auto">
          <SectionHeader eyebrow="What Your Hours Cover" title="Use your hours across six service areas." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICE_PILLARS.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="p-5 rounded-xl border border-white/10 bg-white/[0.02] hover:border-[#c9a84c]/40 transition-all"
              >
                <span className="font-semibold text-white block mb-1">{s.title}</span>
                <span className="text-xs text-white/60">{s.exampleTasks.join(" · ")}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-white/10">
        <div className="wrap max-w-4xl mx-auto">
          <div className="p-8 rounded-2xl border border-white/10 bg-white/[0.01]">
            <h2 style={{ fontFamily: "var(--font-display)" }} className="text-xl font-bold text-white mb-5 flex items-center gap-2">
              <ShieldCheck size={20} className="text-[#f5d88a]" aria-hidden />
              How the plans work
            </h2>
            <ul className="space-y-3 text-sm text-white/70 list-none p-0">
              {PRICING_TERMS.map((t) => (
                <li key={t.label} className="flex items-start gap-2">
                  <span className="text-[#f5d88a]" aria-hidden>•</span>
                  <span><strong className="text-white">{t.label}: </strong>{t.body}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-white/10 bg-[rgba(5,13,31,0.5)]">
        <div className="wrap max-w-3xl mx-auto">
          <h2 style={{ fontFamily: "var(--font-display)" }} className="text-3xl font-bold text-white text-center mb-12">
            Plans &amp; Retainer FAQ
          </h2>
          <FaqAccordion faqs={RETAINER_FAQS} />
        </div>
      </section>

      <FinalCTA
        title="Not sure how many hours you need?"
        body="Book a 20-minute fit call. We will look at your workload and suggest a practical starting capacity."
        secondaryHref={CONTACT_HREF}
        secondaryLabel="Send Project Details"
      />
    </div>
  );
}
