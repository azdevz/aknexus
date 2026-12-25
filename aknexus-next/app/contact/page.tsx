import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, Calendar, Clock, Globe2 } from "lucide-react";
import { SectionHeader } from "@/components/retainer/ui";
import EnquiryForm from "./EnquiryForm";

export const metadata: Metadata = {
  title: "Contact | Tell Us What Needs to Get Done — AK Nexus",
  description:
    "Share the work you need help with, your tools and the weekly capacity you have in mind. AK Nexus will review the fit and suggest a practical starting point.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-[#020818] text-white selection:bg-[#c9a84c] selection:text-black">
      <section className="pt-36 pb-24 md:pt-44">
        <div className="wrap max-w-6xl mx-auto">
          <SectionHeader
            as="h1"
            eyebrow="Contact"
            title={<>Tell us what <span className="gold-text">needs to get done.</span></>}
            intro="Share the work you need help with, the systems you use, and the weekly capacity you have in mind. We will review the fit and suggest a practical starting point."
          />
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 items-start">
            <aside className="space-y-5">
              <div className="p-6 rounded-2xl border border-[#c9a84c]/30 bg-[rgba(201,168,76,0.06)]">
                <h2 className="font-bold text-white mb-2 flex items-center gap-2">
                  <Calendar size={18} className="text-[#f5d88a]" aria-hidden /> Prefer to talk?
                </h2>
                <p className="text-sm text-white/75 mb-4">Pick a time for a 20-minute fit call.</p>
                <Link href="/book" className="btn-gold w-full justify-center text-sm">Book a 20-Minute Fit Call</Link>
              </div>
              <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-3 text-sm">
                <h2 className="font-bold text-white mb-1">Working remotely with</h2>
                <p className="flex items-start gap-2 text-white/75">
                  <Globe2 size={16} className="text-[#f5d88a] flex-shrink-0 mt-0.5" aria-hidden />
                  Clients in the United States, Canada, Australia, Germany, and the UAE.
                </p>
                <p className="flex items-start gap-2 text-white/75">
                  <Clock size={16} className="text-[#f5d88a] flex-shrink-0 mt-0.5" aria-hidden />
                  Working hours and timezone overlap are agreed with each client on the fit call.
                </p>
              </div>
              <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-2 text-sm">
                <h2 className="font-bold text-white mb-1">Direct contact</h2>
                <a href="mailto:hello@mail.aknexus.co" className="flex items-center gap-2 text-white/80 hover:text-[#f5d88a]">
                  <Mail size={15} className="text-[#f5d88a]" aria-hidden /> hello@mail.aknexus.co
                </a>
                <a href="tel:+13074030755" className="flex items-center gap-2 text-white/80 hover:text-[#f5d88a]">
                  <Phone size={15} className="text-[#f5d88a]" aria-hidden /> +1 307 403 0755
                </a>
                <a href="tel:+971541308844" className="flex items-center gap-2 text-white/80 hover:text-[#f5d88a]">
                  <Phone size={15} className="text-[#f5d88a]" aria-hidden /> +971 54 130 8844
                </a>
              </div>
            </aside>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
