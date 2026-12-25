"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { SERVICE_PILLARS, BOOK_CALL_HREF } from "@/data/retainer";
import { SERVICE_ICONS } from "@/components/retainer/icons";

const NAV_LINKS = [
  { href: "/how-it-works", label: "How It Works" },
  { href: "/work", label: "Our Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const hasSolidBackground = scrolled || pathname !== "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdownOpen(false);
    };
    const handleKey = (e: KeyboardEvent) => e.key === "Escape" && setDropdownOpen(false);
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const linkClass = (active: boolean) =>
    `text-sm font-medium transition-colors no-underline ${active ? "text-[#f5d88a]" : "text-white/80 hover:text-[#f5d88a]"}`;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: hasSolidBackground ? "rgba(2,8,24,0.95)" : "rgba(2,8,24,0.6)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(201,168,76,0.18)",
        padding: hasSolidBackground ? "0.75rem 0" : "1.1rem 0",
      }}
    >
      <div className="wrap flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 no-underline" aria-label="AK Nexus home">
          <Image src="/logo-square.png" alt="" width={36} height={36} style={{ borderRadius: "0.625rem", display: "block" }} priority />
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 900,
              fontSize: "1.45rem",
              color: "#fff",
              letterSpacing: "0.08em",
              lineHeight: 1,
              textTransform: "uppercase",
            }}
          >
            NEXUS
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main">
          <div className="relative" ref={dropdownRef} onMouseLeave={() => setDropdownOpen(false)}>
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-controls="services-menu"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              onMouseEnter={() => setDropdownOpen(true)}
              className={`flex items-center gap-1 bg-transparent border-none cursor-pointer p-0 ${linkClass(pathname.startsWith("/services"))}`}
            >
              <span>Services</span>
              <ChevronDown size={14} aria-hidden className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180 text-[#f5d88a]" : ""}`} />
            </button>

            {dropdownOpen && (
              <div id="services-menu" className="absolute top-full left-0 pt-3 w-80 z-50">
                <div className="rounded-2xl p-3 shadow-2xl border border-[rgba(201,168,76,0.25)] bg-[rgba(2,8,24,0.98)] backdrop-blur-2xl">
                  <div className="space-y-1">
                    {SERVICE_PILLARS.map((s) => {
                      const Icon = SERVICE_ICONS[s.icon];
                      const href = `/services/${s.slug}`;
                      return (
                        <Link
                          key={s.slug}
                          href={href}
                          onClick={() => setDropdownOpen(false)}
                          className={`flex items-center gap-3 p-2.5 rounded-xl no-underline transition-all ${
                            pathname === href ? "bg-[rgba(201,168,76,0.15)]" : "hover:bg-white/5"
                          }`}
                        >
                          <span className="w-8 h-8 rounded-lg bg-[#c9a84c]/15 text-[#f5d88a] flex items-center justify-center flex-shrink-0">
                            <Icon size={16} aria-hidden />
                          </span>
                          <span className="text-xs font-bold text-white">{s.title}</span>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="pt-2 mt-2 border-t border-white/10 px-2">
                    <Link
                      href="/services"
                      onClick={() => setDropdownOpen(false)}
                      className="text-[11px] font-semibold text-[#f5d88a] hover:underline block text-center py-1"
                    >
                      All services overview →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(pathname === l.href || pathname.startsWith(`${l.href}/`))}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link href={BOOK_CALL_HREF} className="btn-gold text-xs" style={{ padding: "0.6rem 1.4rem" }}>
            Book a 20-Minute Call
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden p-2 rounded-lg text-white bg-white/10 border-none cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          className="lg:hidden mt-2 mx-4 rounded-2xl p-5 max-h-[80vh] overflow-y-auto"
          style={{ background: "rgba(2,8,24,0.98)", border: "1px solid rgba(201,168,76,0.25)", backdropFilter: "blur(20px)" }}
        >
          <nav className="flex flex-col gap-4" aria-label="Mobile">
            <div className="pb-3 border-b border-white/10">
              <Link href="/services" onClick={() => setOpen(false)} className="text-xs uppercase tracking-widest font-semibold text-[#f5d88a] block mb-2">
                Services
              </Link>
              <div className="grid grid-cols-1 gap-1">
                {SERVICE_PILLARS.map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className="text-sm text-white/75 hover:text-[#f5d88a] py-1 block no-underline" onClick={() => setOpen(false)}>
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={linkClass(pathname === l.href)} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            <Link href={BOOK_CALL_HREF} className="btn-gold text-center justify-center mt-2" onClick={() => setOpen(false)}>
              Book a 20-Minute Call
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
