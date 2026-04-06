import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

function IconInstagram() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}

function IconFacebook() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
    </svg>
  );
}

const footerLinks = {
  navigation: [
    { href: "/", label: "Accueil" },
    { href: "/a-propos", label: "À Propos" },
    { href: "/nos-services", label: "Nos Services" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ],
  services: [
    "Gestion complète des annonces",
    "Check-in / Check-out",
    "Ménage professionnel",
    "Revenue management",
    "Shooting photo",
    "Reporting mensuel",
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-[#C4A882]">
      {/* Bande décorative */}
      <div className="divider-moroccan" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Logo + desc */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5 group">
              <div className="w-10 h-10 rounded-full bg-[#C4622D] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
              </div>
              <div>
                <p className="text-white font-display font-semibold leading-none">Riad Conciergerie</p>
                <p className="text-[#D4A843] text-[0.6rem] tracking-widest uppercase mt-0.5">Marrakech · Essaouira</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-6 text-[#8A7A6A]">
              Votre partenaire de confiance pour la gestion de locations
              courte durée au Maroc. Nous maximisons vos revenus sans contraintes.
            </p>
            {/* Certifications */}
            <div className="flex gap-2 flex-wrap">
              {["Airbnb Partner", "Booking.com Partner"].map(badge => (
                <span key={badge} className="inline-block text-xs bg-[#C4622D]/20 border border-[#C4622D]/30 text-[#D4845A] px-3 py-1 rounded-full">
                  ✓ {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.navigation.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm hover:text-[#D4A843] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
              Nos Services
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map(s => (
                <li key={s} className="text-sm flex items-start gap-2">
                  <span className="text-[#D4A843] mt-0.5 flex-shrink-0">›</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
              Contact
            </h4>
            <ul className="space-y-4 mb-6">
              <li className="flex gap-3 text-sm">
                <MapPin size={15} className="text-[#C4622D] flex-shrink-0 mt-0.5" />
                <span>Médina, Marrakech 40000<br />Maroc</span>
              </li>
              <li className="flex gap-3 text-sm">
                <Phone size={15} className="text-[#C4622D] flex-shrink-0 mt-0.5" />
                <a href="tel:+212600000000" className="hover:text-white transition-colors">
                  +212 6 XX XX XX XX
                </a>
              </li>
              <li className="flex gap-3 text-sm">
                <Mail size={15} className="text-[#C4622D] flex-shrink-0 mt-0.5" />
                <a href="mailto:contact@riad-conciergerie.ma" className="hover:text-white transition-colors">
                  contact@riad-conciergerie.ma
                </a>
              </li>
            </ul>

            {/* Réseaux sociaux */}
            <div className="flex gap-3">
              {[
                { Icon: IconInstagram, label: "Instagram" },
                { Icon: IconFacebook, label: "Facebook" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:bg-[#C4622D] hover:border-[#C4622D] transition-colors"
                >
                  <Icon />
                </a>
              ))}
              {/* TripAdvisor */}
              <a
                href="#"
                aria-label="TripAdvisor"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:bg-[#00AA6C] hover:border-[#00AA6C] transition-colors text-xs font-bold"
              >
                TA
              </a>
            </div>
          </div>
        </div>

        {/* Bas de page */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B5A4E]">
          <p>© {new Date().getFullYear()} Riad Conciergerie — Tous droits réservés</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-[#C4622D] transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-[#C4622D] transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-[#C4622D] transition-colors">CGV</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
