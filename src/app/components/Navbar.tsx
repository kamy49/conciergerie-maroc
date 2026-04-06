"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronRight } from "lucide-react";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À Propos" },
  { href: "/nos-services", label: "Nos Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navBg =
    isHome && !scrolled
      ? "bg-transparent"
      : "bg-[#3C2415]/96 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.25)]";

  return (
    <header className={`fixed top-0 inset-x-0 z-40 transition-all duration-400 ${navBg}`}>
      {/* Bandeau réassurance (uniquement si pas scrollé et page accueil) */}
      {isHome && !scrolled && (
        <div className="hidden lg:flex items-center justify-center gap-8 bg-[#3C2415]/80 py-1.5 text-xs text-[#F5E8C0] tracking-wide">
          {["✓ Partenaire certifié Airbnb & Booking.com", "✓ Équipe locale 7j/7", "✓ Réponse sous 2h", "✓ Estimation gratuite"].map(t => (
            <span key={t}>{t}</span>
          ))}
        </div>
      )}

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
            <div className="w-10 h-10 rounded-full bg-[#C4622D] flex items-center justify-center shadow-[0_2px_12px_rgba(196,98,45,0.4)] group-hover:bg-[#D4845A] transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <div>
              <p className="text-white font-display font-semibold text-[1.05rem] leading-none">
                Riad Conciergerie
              </p>
              <p className="text-[#D4A843] text-[0.6rem] tracking-[0.2em] uppercase mt-0.5">
                Marrakech · Essaouira
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200
                    ${active
                      ? "text-[#D4A843]"
                      : "text-[#F0E8DA]/90 hover:text-white"
                    }`}
                >
                  {label}
                  {active && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#D4A843] rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* CTA + langue */}
          <div className="hidden md:flex items-center gap-3">
            {/* Sélecteur langue */}
            <div className="flex items-center gap-1 text-[#F0E8DA]/60 text-xs border border-white/20 rounded-full px-2.5 py-1">
              <span className="text-white font-medium">FR</span>
              <span>|</span>
              <span className="hover:text-white cursor-pointer">EN</span>
              <span>|</span>
              <span className="hover:text-white cursor-pointer">AR</span>
            </div>
            <Link
              href="/contact"
              className="btn-or text-sm py-2.5 px-5"
            >
              Confier mon bien
              <ChevronRight size={15} />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#3C2415]/98 backdrop-blur-md border-t border-white/10 px-4 py-5 space-y-1">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-base font-medium transition-colors
                ${pathname === href
                  ? "bg-[#C4622D]/20 text-[#D4A843]"
                  : "text-[#F0E8DA] hover:bg-white/10"
                }`}
            >
              {label}
              <ChevronRight size={16} className="opacity-40" />
            </Link>
          ))}
          <div className="pt-3 border-t border-white/10">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn-or w-full justify-center"
            >
              Confier mon bien →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
