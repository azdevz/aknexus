import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  UserCheck,
  Gauge,
  Layers,
  Timer,
  ClipboardCheck,
  Wrench,
  AlertCircle,
  Rocket,
  Store,
  Briefcase,
} from "lucide-react";
import {
  SERVICE_PILLARS,
  RETAINER_PLANS,
  RETAINER_STEPS,
  DELIVERY_PROCESS,
  PROBLEM_CARDS,
  AUDIENCES,
  DIFFERENTIATORS,
  CASE_STUDIES,
  RETAINER_FAQS,
  BOOK_CALL_HREF,
  PRICING_HREF,
  CONTACT_HREF,
  CTA,
} from "@/data/retainer";
import {
  SectionHeader,
  PrimaryButton,
  SecondaryButton,
  ServiceCard,
  PlanCard,
  CaseStudyCard,
  NumberedSteps,
  FinalCTA,
  Eyebrow,
} from "@/components/retainer/ui";
import FaqAccordion from "@/components/retainer/FaqAccordion";
import Device from "@/components/device/Device";

export const metadata: Metadata = {
  title: "AK Nexus | Flexible Monthly Execution Support for Founders & Small Teams",
  description:
    "Your right-hand team for getting the work done. Flexible monthly hours across websites, project management, operations, marketing, SEO and customer success.",
  alternates: { canonical: "/" },
};

const differentiatorIcons = [UserCheck, Gauge, Layers, Timer, ClipboardCheck, Wrench];
const audienceIcons = [Rocket, Store, Briefcase];

export default function HomePage() {
  return (
    <div className="bg-[#020818] text-white selection:bg-[#c9a84c] selection:text-black">
      {/* HERO */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-24 overflow-hidden">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] pointer-events-none opacity-20 blur-[140px] rounded-full"
          style={{ background: "linear-gradient(135deg, #c9a84c, #1e3a5f)" }}
        />
        <div className="wrap relative z-10 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[rgba(201,168,76,0.3)] bg-[rgba(201,168,76,0.08)] mb-8 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#f5d88a]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#f5d88a]">
              Flexible Monthly Support for Founders &amp; Small Teams
            </span>
          </div>
          <h1
            style={{ fontFamily: "var(--font-display)" }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.12] mb-6 text-white"
          >
            Your right-hand team for <span className="gold-text">getting the work done.</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/75 leading-relaxed mb-10 max-w-2xl mx-auto">
            AK Nexus gives startups, small businesses, and agency owners flexible execution support across websites,
            project management, operations, marketing, SEO, and customer success — without hiring and coordinating
            multiple people.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <PrimaryButton href={BOOK_CALL_HREF}>{CTA.bookCall}</PrimaryButton>
            <SecondaryButton href={PRICING_HREF}>{CTA.explorePlans}</SecondaryButton>
          </div>
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs sm:text-sm text-white/60">
            {["One point of contact", "Flexible weekly hours", "Tracked delivery", "Remote-first support"].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-[#f5d88a]" aria-hidden />
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF STRIP — only claims that can be supported */}
      <section className="border-y border-white/10 bg-[rgba(5,13,31,0.85)] py-8" aria-label="Credentials">
        <div className="wrap max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { value: "15+ Yrs", label: "Founder delivery experience", note: "Technology, SaaS & fintech programmes" },
            { value: "6", label: "Core service areas", note: "One retainer, one point of contact" },
            { value: "20–120+", label: "Hours per week", note: "Choose the capacity you need" },
            { value: "5", label: "Priority markets", note: "US · Canada · Australia · Germany · UAE" },
          ].map((item) => (
            <div key={item.label} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col items-center justify-center">
              <span style={{ fontFamily: "var(--font-display)" }} className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#f5d88a] mb-1">
                {item.value}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-white/90">{item.label}</span>
              <span className="text-[11px] text-white/50 mt-0.5">{item.note}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-24 border-b border-white/10 bg-[rgba(5,13,31,0.5)]">
        <div className="wrap max-w-5xl mx-auto">
          <SectionHeader
            eyebrow="The Problem"
            title="Too much work. Too many people to coordinate. Not enough time to move things forward."
            intro="You may need a website update, a project manager, someone to organise operations, help with marketing, better search visibility, and consistent customer follow-up. Hiring each role separately is expensive. Managing multiple freelancers takes time you do not have."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
            {PROBLEM_CARDS.map((p) => (
              <div key={p} className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] flex items-start gap-4">
                <AlertCircle size={20} className="text-[#f5d88a] flex-shrink-0 mt-0.5" aria-hidden />
                <p className="text-white/85 text-base leading-relaxed">{p}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-lg font-semibold text-white">
            AK Nexus gives you <span className="text-[#f5d88a]">one accountable partner</span> to coordinate priorities and get the work delivered.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 border-b border-white/10" id="services">
        <div className="wrap">
          <SectionHeader
            eyebrow="Core Services"
            title="One partner across the work your business needs every week."
            intro="Use your allocated hours across the AK Nexus service areas. We agree the priorities, assign the right work, and track the time against delivery."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {SERVICE_PILLARS.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
          <div className="p-5 rounded-2xl border border-[#c9a84c]/30 bg-[rgba(201,168,76,0.06)] flex flex-col sm:flex-row items-start sm:items-center gap-3 text-sm">
            <Sparkles size={18} className="text-[#f5d88a] flex-shrink-0" aria-hidden />
            <p className="text-white/80">
              <strong className="text-white">AI automation and connected workflows</strong> help reduce repetitive work across every service area — from CRM routing to reporting.
            </p>
            <Link href="/services#automation" className="sm:ml-auto text-[#f5d88a] font-semibold whitespace-nowrap hover:underline">
              See examples
            </Link>
          </div>
        </div>
      </section>

      {/* HOW THE RETAINER WORKS */}
      <section className="py-24 border-b border-white/10 bg-[rgba(5,13,31,0.6)]">
        <div className="wrap max-w-6xl mx-auto">
          <SectionHeader eyebrow="The Retainer Model" title="Flexible hours. Clear priorities. Work that keeps moving." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {RETAINER_STEPS.map((step, idx) => (
              <div key={step.title} className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
                <span style={{ fontFamily: "var(--font-display)" }} className="text-3xl font-black text-[#f5d88a]">
                  {idx + 1}
                </span>
                <h3 className="font-bold text-lg text-white mt-3 mb-2">{step.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-center">
            <PrimaryButton href={PRICING_HREF}>See Monthly Plans</PrimaryButton>
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="py-24 border-b border-white/10">
        <div className="wrap max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="text-center lg:text-left">
              <Eyebrow>Featured Work</Eyebrow>
              <h2 style={{ fontFamily: "var(--font-display)" }} className="text-3xl sm:text-4xl font-bold mt-2 text-white">
                Practical work across digital delivery, operations, and growth.
              </h2>
              <p className="text-white/65 text-base mt-4 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Websites and digital products built to work on every screen — from the first conversation to a live,
                tracked delivery.
              </p>
            </div>
            <div className="w-full max-w-[440px] mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <Device />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {CASE_STUDIES.map((c) => (
              <CaseStudyCard key={c.slug} study={c} />
            ))}
          </div>
          <div className="flex justify-center">
            <SecondaryButton href="/work">View All Work</SecondaryButton>
          </div>
        </div>
      </section>

      {/* WHO WE WORK WITH */}
      <section className="py-24 border-b border-white/10 bg-[rgba(5,13,31,0.5)]">
        <div className="wrap max-w-6xl mx-auto">
          <SectionHeader eyebrow="Who We Work With" title="Built for people who need execution support, not another layer of management." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {AUDIENCES.map((a, idx) => {
              const Icon = audienceIcons[idx];
              return (
                <div key={a.title} className="p-7 rounded-2xl border border-white/10 bg-white/[0.02]">
                  <div className="w-11 h-11 rounded-xl bg-[#c9a84c]/15 text-[#f5d88a] flex items-center justify-center mb-5">
                    <Icon size={22} aria-hidden />
                  </div>
                  <h3 className="font-bold text-lg text-white mb-2">{a.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{a.body}</p>
                </div>
              );
            })}
          </div>
          <div className="flex justify-center">
            <SecondaryButton href={CONTACT_HREF}>Tell Us What You Need Help With</SecondaryButton>
          </div>
        </div>
      </section>

      {/* WHY AK NEXUS */}
      <section className="py-24 border-b border-white/10">
        <div className="wrap max-w-5xl mx-auto">
          <SectionHeader eyebrow="Why AK Nexus" title="Senior oversight. Practical execution. One accountable relationship." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {DIFFERENTIATORS.map((d, idx) => {
              const Icon = differentiatorIcons[idx];
              return (
                <div key={d.title} className="flex gap-4">
                  <div className="w-9 h-9 rounded-lg bg-[#c9a84c]/20 text-[#f5d88a] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={18} aria-hidden />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base mb-1">{d.title}</h3>
                    <p className="text-white/70 text-sm leading-relaxed">{d.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="p-8 rounded-2xl border border-white/10 bg-white/[0.02] flex flex-col md:flex-row items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#c9a84c] to-[#f5d88a] text-black font-extrabold flex items-center justify-center text-xl flex-shrink-0 shadow-lg">
              AC
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold text-lg text-white">Ayaz Chishti</h3>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/10 text-white/70">Founder &amp; lead consultant</span>
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                15+ years leading technology and delivery programmes across fintech, SaaS, and digital products. You work
                with Ayaz as your primary point of contact, with trusted specialists brought in when the work requires it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERY PROCESS */}
      <section className="py-24 border-b border-white/10 bg-[rgba(5,13,31,0.6)]">
        <div className="wrap max-w-4xl mx-auto">
          <SectionHeader
            eyebrow="Delivery Process"
            title="From first conversation to a working rhythm."
            intro="Kickoff can usually begin within 48 hours after scope, agreement, and access are complete."
          />
          <NumberedSteps steps={DELIVERY_PROCESS} />
        </div>
      </section>

      {/* PRICING PREVIEW */}
      <section className="py-24 border-b border-white/10" id="pricing">
        <div className="wrap max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Monthly Plans"
            title="Choose the hours. Set the priorities. Keep the work moving."
            intro="Choose a monthly plan based on the weekly capacity you need. Use your allocated hours across the AK Nexus service areas, with agreed priorities and transparent time tracking."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10 pt-3">
            {RETAINER_PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>
          <p className="text-center text-sm text-white/70">
            Not sure how many hours you need?{" "}
            <Link href={BOOK_CALL_HREF} className="text-[#f5d88a] font-semibold hover:underline inline-flex items-center gap-1">
              Book a fit call <ArrowRight size={14} aria-hidden />
            </Link>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[rgba(5,13,31,0.5)]">
        <div className="wrap max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <Eyebrow>Common Questions</Eyebrow>
            <h2 style={{ fontFamily: "var(--font-display)" }} className="text-3xl sm:text-4xl font-bold mt-2 text-white">
              Straight answers about the retainer.
            </h2>
          </div>
          <FaqAccordion faqs={RETAINER_FAQS.slice(0, 8)} />
          <p className="text-center text-sm text-white/60 mt-8">
            More questions answered on the{" "}
            <Link href={PRICING_HREF} className="text-[#f5d88a] hover:underline">pricing page</Link>.
          </p>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
