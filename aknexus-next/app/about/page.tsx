import type { Metadata } from "next";
import { Eye, Target, MessageSquare, ListChecks, UserCheck } from "lucide-react";
import { SERVICE_PILLARS } from "@/data/retainer";
import { SectionHeader, FinalCTA } from "@/components/retainer/ui";

export const metadata: Metadata = {
  title: "About | AK Nexus — Practical Execution Support",
  description:
    "AK Nexus helps founders and small teams get important work moving, led by Ayaz Chishti with a trusted specialist network.",
  alternates: { canonical: "/about" },
};

const principles = [
  { icon: Target, title: "Clarity", body: "Every week starts with agreed priorities, so everyone knows what matters now." },
  { icon: UserCheck, title: "Ownership", body: "One accountable point of contact who owns the next step, not just the task list." },
  { icon: Eye, title: "Visibility", body: "Shared boards and tracked hours show what is done, in progress, and blocked." },
  { icon: MessageSquare, title: "Communication", body: "Predictable check-ins at times that work for your timezone." },
  { icon: ListChecks, title: "Follow-through", body: "Work is reviewed, closed out, and reported, not left half-finished." },
];

const sectors = ["SaaS & digital products", "Fintech", "AI & data platforms", "Marketplaces", "Local service businesses", "Agencies"];
const tools = ["Jira", "ClickUp", "Asana", "Monday", "HubSpot", "GoHighLevel", "Make", "Zapier", "n8n"];

export default function AboutPage() {
  return (
    <div className="bg-[#020818] text-white selection:bg-[#c9a84c] selection:text-black">
      <section className="pt-36 pb-12 md:pt-44">
        <div className="wrap">
          <SectionHeader
            as="h1"
            eyebrow="About AK Nexus"
            title={<>Practical execution support, backed by <span className="gold-text">technology and delivery experience.</span></>}
            intro="AK Nexus helps founders and small teams get important work moving across digital delivery, project management, operations, marketing, SEO, and customer success."
          />
        </div>
      </section>

      <section className="py-12">
        <div className="wrap max-w-4xl mx-auto space-y-8">
          <div className="p-8 sm:p-10 rounded-3xl border border-white/10 bg-white/[0.02]">
            <h2 style={{ fontFamily: "var(--font-display)" }} className="text-2xl font-bold text-white mb-4">Why flexible execution support</h2>
            <p className="text-white/75 leading-relaxed mb-4">
              Most founders and small teams do not need six specialist hires. They need someone reliable to turn priorities into finished work — a website change this week, a project plan next week, a CRM clean-up after that — without managing a different freelancer for each.
            </p>
            <p className="text-white/75 leading-relaxed">
              AK Nexus combines hands-on project and delivery management with practical experience across SaaS, fintech, digital products, CRM workflows, and business operations. You work through one accountable point of contact, and specialist support is brought in when the work requires it.
            </p>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl border border-white/10 bg-white/[0.02] flex flex-col md:flex-row items-start gap-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#c9a84c] to-[#f5d88a] text-black font-black flex items-center justify-center text-2xl flex-shrink-0 shadow-xl">
              AC
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <h2 className="text-2xl font-bold text-white">Ayaz Chishti</h2>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/10 text-[#f5d88a] font-medium">Founder &amp; Lead Consultant</span>
              </div>
              <p className="text-white/75 leading-relaxed mb-3">
                Ayaz has spent more than 15 years leading technology and delivery programmes across fintech, SaaS platforms, and digital products — planning roadmaps, coordinating cross-functional teams, and keeping delivery on track.
              </p>
              <p className="text-white/70 text-sm leading-relaxed">
                At AK Nexus he is the primary point of contact for clients: agreeing priorities, running the weekly rhythm, and coordinating a small network of trusted specialists where a task needs deeper expertise.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-white/10 bg-[rgba(5,13,31,0.6)]">
        <div className="wrap max-w-6xl mx-auto">
          <SectionHeader eyebrow="Working Principles" title="How we work" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {principles.map(({ icon: Icon, title, body }) => (
              <div key={title} className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
                <div className="w-10 h-10 rounded-xl bg-[#c9a84c]/15 text-[#f5d88a] flex items-center justify-center mb-4">
                  <Icon size={20} aria-hidden />
                </div>
                <h3 className="font-bold text-white mb-2">{title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-white/10">
        <div className="wrap max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-lg font-bold text-white mb-4">Service areas</h2>
            <ul className="space-y-2 list-none p-0 text-sm text-white/75">
              {SERVICE_PILLARS.map((s) => <li key={s.slug}>{s.title}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-bold text-white mb-4">Sectors we know</h2>
            <ul className="space-y-2 list-none p-0 text-sm text-white/75">
              {sectors.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-bold text-white mb-4">Tools we work in</h2>
            <div className="flex flex-wrap gap-2">
              {tools.map((t) => (
                <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/75">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCTA title="Let's talk about what needs to get done." />
    </div>
  );
}
