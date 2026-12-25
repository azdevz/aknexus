"use client";
import { SERVICE_PILLARS } from "@/data/retainer";

import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(160deg, #020818 0%, #050d1f 60%, #0a1628 100%)",
        borderTop: "1px solid rgba(201,168,76,0.18)",
        color: "#fff",
      }}
      className="pt-16 pb-12"
    >
      <div className="wrap">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4 no-underline">
              <Image
                src="/logo-square.png"
                alt="AK Nexus"
                width={36}
                height={36}
                style={{ borderRadius: "0.625rem" }}
              />
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 900,
                  fontSize: "1.45rem",
                  color: "#fff",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                NEXUS
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-sm">
              Your right-hand team for getting the work done. Flexible monthly support across websites, project delivery, operations, marketing, SEO, and customer success for founders and small teams.
            </p>
            <Link
              href="/book"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#f5d88a] hover:underline"
            >
              Book a 20-Minute Fit Call <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* Column 2: Industries */}
          <div>
            <h4
              style={{ fontFamily: "var(--font-display)" }}
              className="text-white font-bold text-sm uppercase tracking-wider mb-4"
            >
              Services
            </h4>
            <ul className="space-y-2.5 text-sm list-none p-0 m-0">
              {SERVICE_PILLARS.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="text-white/70 hover:text-[#f5d88a] transition-colors no-underline">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Platform */}
          <div>
            <h4
              style={{ fontFamily: "var(--font-display)" }}
              className="text-white font-bold text-sm uppercase tracking-wider mb-4"
            >
              Company
            </h4>
            <ul className="space-y-2.5 text-sm list-none p-0 m-0">
              <li>
                <Link href="/how-it-works" className="text-white/70 hover:text-[#f5d88a] transition-colors no-underline">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-white/70 hover:text-[#f5d88a] transition-colors no-underline">
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-white/70 hover:text-[#f5d88a] transition-colors no-underline">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/70 hover:text-[#f5d88a] transition-colors no-underline">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/70 hover:text-[#f5d88a] transition-colors no-underline">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-white/70 hover:text-[#f5d88a] transition-colors no-underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="text-white/70 hover:text-[#f5d88a] transition-colors no-underline">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4
              style={{ fontFamily: "var(--font-display)" }}
              className="text-white font-bold text-sm uppercase tracking-wider mb-4"
            >
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-white/70 list-none p-0 m-0">
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-[#f5d88a] flex-shrink-0" />
                <a
                  href="mailto:hello@mail.aknexus.co"
                  className="text-white/70 hover:text-[#f5d88a] transition-colors no-underline"
                >
                  hello@mail.aknexus.co
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-[#f5d88a] flex-shrink-0" />
                <a
                  href="tel:+13074030755"
                  className="text-white/70 hover:text-[#f5d88a] transition-colors no-underline"
                >
                  +1 307 403 0755
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-[#f5d88a] flex-shrink-0" />
                <a href="tel:+971541308844" className="text-white/70 hover:text-[#f5d88a] transition-colors no-underline">
                  +971 54 130 8844
                </a>
              </li>
              <li className="flex items-start gap-2 text-xs leading-relaxed text-white/60">
                <MapPin size={15} className="text-[#f5d88a] flex-shrink-0 mt-0.5" />
                <span>
                  AK NEXUS LLC<br />
                  30 N Gould St Ste R<br />
                  Sheridan, WY 82801, USA
                </span>
              </li>
              <li className="flex items-start gap-2 text-xs leading-relaxed text-white/60">
                <MapPin size={15} className="text-[#f5d88a] flex-shrink-0 mt-0.5" />
                <span>
                  AK NEXUS FZ LLC<br />
                  RAKEZ Compass Coworking<br />
                  Ras Al Khaimah, UAE
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-white/50">
          <p className="max-w-2xl leading-relaxed m-0">
            AK Nexus provides remote execution, operations, and technology services. We do not guarantee search rankings, leads, or revenue. AK NEXUS LLC (USA) · AK NEXUS FZ LLC (UAE).
          </p>
          <div className="flex-shrink-0">
            © {new Date().getFullYear()} AK Nexus. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
