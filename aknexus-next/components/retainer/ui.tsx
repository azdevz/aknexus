import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { ReactNode } from "react";
import type { RetainerPlan, ServicePillar, CaseStudy } from "@/data/retainer";
import { BOOK_CALL_HREF, CTA } from "@/data/retainer";

import { SERVICE_ICONS } from "./icons";

export { SERVICE_ICONS };

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="text-xs uppercase tracking-widest font-semibold text-[#f5d88a]">{children}</span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-14">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading
        style={{ fontFamily: "var(--font-display)" }}
        className={
          Heading === "h1"
            ? "text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mt-4 mb-6 text-white leading-[1.12]"
            : "text-3xl sm:text-4xl font-bold mt-2 text-white"
        }
      >
        {title}
      </Heading>
      {intro && (
        <p className={Heading === "h1" ? "text-lg sm:text-xl text-white/75 leading-relaxed" : "text-white/65 text-base mt-4 leading-relaxed"}>
          {intro}
        </p>
      )}
    </div>
  );
}

export function PrimaryButton({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`btn-gold w-full sm:w-auto px-8 py-3.5 text-base font-semibold rounded-xl flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d88a] ${className}`}
    >
      <span>{children}</span>
      <ArrowRight size={18} aria-hidden />
    </Link>
  );
}

export function SecondaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-base font-medium border border-white/20 bg-white/5 hover:bg-white/10 text-white transition-all text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d88a]"
    >
      {children}
    </Link>
  );
}

export function ServiceCard({ service }: { service: ServicePillar }) {
  const Icon = SERVICE_ICONS[service.icon];
  return (
    <div className="p-7 rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent hover:border-[#c9a84c]/40 transition-all flex flex-col">
      <div className="w-12 h-12 rounded-xl bg-[#c9a84c]/15 text-[#f5d88a] flex items-center justify-center mb-5">
        <Icon size={24} aria-hidden />
      </div>
      <h3 className="font-bold text-xl mb-2 text-white">{service.title}</h3>
      <p className="text-white/70 text-sm leading-relaxed mb-5">{service.summary}</p>
      <ul className="space-y-2 text-sm text-white/80 list-none p-0 mb-6">
        {service.exampleTasks.map((task) => (
          <li key={task} className="flex items-start gap-2">
            <CheckCircle2 size={15} className="text-[#f5d88a] flex-shrink-0 mt-0.5" aria-hidden />
            <span>{task}</span>
          </li>
        ))}
      </ul>
      <Link
        href={`/services/${service.slug}`}
        className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#f5d88a] hover:underline"
      >
        Explore Service <span className="sr-only">: {service.title}</span>
        <ArrowRight size={15} aria-hidden />
      </Link>
    </div>
  );
}

export function PlanCard({ plan }: { plan: RetainerPlan }) {
  return (
    <div
      className={`p-7 rounded-3xl border flex flex-col relative transition-all ${
        plan.popular
          ? "border-[#c9a84c] bg-gradient-to-b from-[rgba(201,168,76,0.12)] via-[rgba(2,8,24,0.85)] to-[#020818] shadow-2xl"
          : "border-white/10 bg-white/[0.02] hover:border-white/20"
      }`}
    >
      {plan.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#c9a84c] text-black whitespace-nowrap">
          Most Popular
        </span>
      )}
      <h3 className="font-bold text-2xl text-white mb-1">{plan.name}</h3>
      <p className="text-sm font-semibold text-[#f5d88a] mb-4">{plan.weeklyHours}</p>
      <div className="mb-4">
        {plan.pricePrefix && <span className="text-white/60 text-sm mr-1">{plan.pricePrefix}</span>}
        <span className="text-3xl sm:text-4xl font-extrabold text-white">{plan.price}</span>
        <span className="text-white/60 text-sm"> / month</span>
      </div>
      <p className="text-sm text-white/70 leading-relaxed mb-6 min-h-[3.75rem]">{plan.description}</p>
      <ul className="space-y-2.5 text-sm text-white/80 list-none p-0 mb-8">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <CheckCircle2 size={15} className="text-[#f5d88a] flex-shrink-0 mt-0.5" aria-hidden />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Link
        href={`${BOOK_CALL_HREF}?plan=${plan.id}`}
        className={`mt-auto w-full py-3.5 rounded-xl text-center block text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d88a] ${
          plan.popular ? "btn-gold justify-center shadow-lg" : "border border-white/20 bg-white/5 hover:bg-white/10 text-white"
        }`}
      >
        {CTA.discussPlan}
        <span className="sr-only">: {plan.name}</span>
      </Link>
    </div>
  );
}

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="p-7 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-[#c9a84c]/40 transition-all flex flex-col">
      <span className="text-[11px] uppercase tracking-wider font-semibold text-white/50">{study.industry}</span>
      <h3 className="font-bold text-xl text-white mt-1 mb-4">{study.name}</h3>
      <dl className="space-y-3 text-sm mb-5">
        <div>
          <dt className="text-xs uppercase tracking-wider font-semibold text-[#f5d88a] mb-0.5">Challenge</dt>
          <dd className="text-white/75 leading-relaxed">{study.challenge}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider font-semibold text-[#f5d88a] mb-0.5">Our role</dt>
          <dd className="text-white/75 leading-relaxed">{study.role}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider font-semibold text-[#f5d88a] mb-0.5">Delivered</dt>
          <dd className="text-white/75 leading-relaxed">{study.result}</dd>
        </div>
      </dl>
      <div className="mt-auto flex flex-wrap gap-2">
        {study.services.map((s) => (
          <span key={s} className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/70">
            {s}
          </span>
        ))}
      </div>
    </article>
  );
}

export function NumberedSteps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol className="space-y-5 list-none p-0">
      {steps.map((step, idx) => (
        <li
          key={step.title}
          className="p-6 sm:p-7 rounded-2xl border border-white/10 bg-white/[0.02] flex items-start gap-5 hover:border-[#c9a84c]/30 transition-all"
        >
          <span className="w-12 h-12 rounded-xl bg-[#c9a84c]/15 text-[#f5d88a] font-bold text-lg flex items-center justify-center flex-shrink-0">
            {String(idx + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="text-lg font-bold text-white mb-1.5">{step.title}</h3>
            <p className="text-white/70 text-sm leading-relaxed">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function FinalCTA({
  title = "Get the support you need without adding another full-time role.",
  body = "Tell us what is taking up your time. We will help identify the right weekly capacity and the work AK Nexus can take ownership of.",
  secondaryHref = "/pricing",
  secondaryLabel = "View Monthly Plans",
}: {
  title?: string;
  body?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="py-24 relative overflow-hidden border-t border-white/10">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] pointer-events-none opacity-15 blur-[140px] rounded-full"
        style={{ background: "linear-gradient(135deg, #c9a84c, #1e3a5f)" }}
      />
      <div className="wrap text-center max-w-3xl mx-auto relative z-10">
        <h2 style={{ fontFamily: "var(--font-display)" }} className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
          {title}
        </h2>
        <p className="text-lg text-white/70 leading-relaxed mb-8 max-w-xl mx-auto">{body}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <PrimaryButton href={BOOK_CALL_HREF}>{CTA.bookCall}</PrimaryButton>
          <SecondaryButton href={secondaryHref}>{secondaryLabel}</SecondaryButton>
        </div>
      </div>
    </section>
  );
}
