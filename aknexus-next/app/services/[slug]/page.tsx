import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { SERVICE_PILLARS, CASE_STUDIES, RETAINER_PLANS, BOOK_CALL_HREF, PRICING_HREF, CTA } from "@/data/retainer";
import { SectionHeader, CaseStudyCard, FinalCTA, PrimaryButton, SecondaryButton, SERVICE_ICONS } from "@/components/retainer/ui";

export function generateStaticParams() {
  return SERVICE_PILLARS.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_PILLARS.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} | Flexible Monthly Support — AK Nexus`,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: `${service.title} — AK Nexus`, description: service.metaDescription, url: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICE_PILLARS.find((s) => s.slug === slug);
  if (!service) notFound();

  const Icon = SERVICE_ICONS[service.icon];
  const related = CASE_STUDIES.filter((c) => c.services.includes(service.title));
  const others = SERVICE_PILLARS.filter((s) => s.slug !== service.slug);
  const lowestPlan = RETAINER_PLANS[0];

  return (
    <div className="bg-[#020818] text-white selection:bg-[#c9a84c] selection:text-black">
      <nav aria-label="Breadcrumb" className="wrap pt-32 md:pt-36 text-xs text-white/50">
        <ol className="flex gap-2 list-none p-0">
          <li><Link href="/" className="hover:text-[#f5d88a]">Home</Link></li>
          <li aria-hidden>/</li>
          <li><Link href="/services" className="hover:text-[#f5d88a]">Services</Link></li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-white/80">{service.title}</li>
        </ol>
      </nav>

      <section className="pt-10 pb-16">
        <div className="wrap max-w-4xl mx-auto text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#c9a84c]/15 text-[#f5d88a] flex items-center justify-center mx-auto mb-6">
            <Icon size={28} aria-hidden />
          </div>
          <h1 style={{ fontFamily: "var(--font-display)" }} className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6 text-white leading-[1.12]">
            {service.title}
          </h1>
          <p className="text-lg sm:text-xl text-white/75 leading-relaxed mb-10 max-w-2xl mx-auto">{service.summary}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <PrimaryButton href={BOOK_CALL_HREF}>{service.cta}</PrimaryButton>
            <SecondaryButton href={PRICING_HREF}>{CTA.explorePlans}</SecondaryButton>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-white/10 bg-[rgba(5,13,31,0.6)]">
        <div className="wrap max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-10 items-start">
          <div>
            <h2 style={{ fontFamily: "var(--font-display)" }} className="text-2xl sm:text-3xl font-bold text-white mb-6">
              What you can use your hours on
            </h2>
            <ul className="space-y-3 list-none p-0">
              {service.includes.map((item) => (
                <li key={item} className="p-4 rounded-xl border border-white/10 bg-white/[0.02] flex items-start gap-3 text-sm text-white/85">
                  <CheckCircle2 size={17} className="text-[#f5d88a] flex-shrink-0 mt-0.5" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <aside className="p-7 rounded-2xl border border-[#c9a84c]/30 bg-[rgba(201,168,76,0.06)]">
            <h2 className="font-bold text-lg text-white mb-3">How it is billed</h2>
            <p className="text-sm text-white/75 leading-relaxed mb-4">
              {service.title} is part of every AK Nexus monthly plan. You choose your weekly hours, and we agree with you how much of that time goes here versus other service areas.
            </p>
            <p className="text-sm text-white/75 mb-5">
              Plans start at <strong className="text-white">{lowestPlan.price}/month</strong> for {lowestPlan.weeklyHours.toLowerCase()}.
            </p>
            <Link href={PRICING_HREF} className="text-sm font-semibold text-[#f5d88a] hover:underline inline-flex items-center gap-1">
              Compare plans <ArrowRight size={14} aria-hidden />
            </Link>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-20 border-t border-white/10">
          <div className="wrap max-w-6xl mx-auto">
            <SectionHeader eyebrow="Related Work" title={`${service.shortTitle} in practice`} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((c) => (
                <CaseStudyCard key={c.slug} study={c} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 border-t border-white/10 bg-[rgba(5,13,31,0.5)]">
        <div className="wrap max-w-5xl mx-auto">
          <h2 className="text-center text-lg font-bold text-white mb-6">Use the same hours across other services</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {others.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="px-4 py-2 rounded-full border border-white/15 bg-white/5 text-sm text-white/80 hover:border-[#c9a84c]/50 hover:text-[#f5d88a]">
                {s.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
