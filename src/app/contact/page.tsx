import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact — Parlez-nous de votre bien",
  description:
    "Contactez Riad Conciergerie pour une estimation gratuite de votre bien à Marrakech ou Essaouira. Réponse sous 24h, sans engagement.",
  alternates: { canonical: "/contact" },
};

const infos = [
  {
    Icon: MapPin,
    label: "Marrakech",
    value: "Médina, Marrakech 40000\nMaroc",
    color: "#C4622D",
  },
  {
    Icon: MapPin,
    label: "Essaouira",
    value: "Médina, Essaouira 44000\nMaroc",
    color: "#2E6B8A",
  },
  {
    Icon: Phone,
    label: "Téléphone & WhatsApp",
    value: "+212 6 XX XX XX XX",
    color: "#2D5016",
  },
  {
    Icon: Mail,
    label: "Email",
    value: "contact@riad-conciergerie.ma",
    color: "#D4A843",
  },
  {
    Icon: Clock,
    label: "Disponibilité",
    value: "7j/7 · 8h – 22h (heure marocaine)",
    color: "#C4622D",
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <div className="relative h-56 sm:h-72 flex items-end overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1569383746724-6f1b882b8f46?w=1920&q=80"
            alt="Marrakech vue aérienne"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A00]/80 to-[#1A0A00]/30" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
            <span className="text-[#D4A843] text-xs font-semibold tracking-[0.2em] uppercase">Parlons de votre projet</span>
            <h1 className="font-display text-4xl sm:text-6xl font-bold text-white mt-2">Contact</h1>
          </div>
        </div>

        <section className="py-16 bg-[#FAF7F2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-5 gap-12 items-start">
              {/* Formulaire */}
              <div className="lg:col-span-3">
                <div className="mb-8">
                  <h2 className="font-display text-3xl font-bold text-[#1A1A1A] mb-3">
                    Demande de renseignements
                  </h2>
                  <p className="text-[#6B5A4E]">
                    Estimation gratuite et sans engagement. Réponse sous 24h garanti.
                  </p>
                </div>
                <ContactForm />
              </div>

              {/* Infos */}
              <div className="lg:col-span-2 space-y-5">
                {/* Carte infos */}
                <div className="bg-white rounded-2xl p-6 shadow-warm">
                  <h3 className="font-display font-bold text-[#1A1A1A] text-xl mb-6">
                    Nos coordonnées
                  </h3>
                  <div className="space-y-5">
                    {infos.map(({ Icon, label, value, color }) => (
                      <div key={label} className="flex gap-4">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${color}15` }}
                        >
                          <Icon size={18} style={{ color }} />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#8A7A6A] uppercase tracking-widest mb-0.5">
                            {label}
                          </p>
                          <p className="text-[#1A1A1A] text-sm font-medium whitespace-pre-line">
                            {value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/212600000000?text=Bonjour%2C%20je%20souhaite%20une%20estimation%20pour%20mon%20bien."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-[#25D366] hover:bg-[#1DA851] text-white rounded-2xl p-5 transition-colors shadow-[0_4px_20px_rgba(37,211,102,0.3)]"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="white">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-lg">WhatsApp direct</p>
                    <p className="text-white/80 text-sm">Réponse garantie sous 2h</p>
                  </div>
                </a>

                {/* Certifications */}
                <div className="bg-[#3C2415] rounded-2xl p-5 text-white">
                  <p className="font-semibold mb-3 text-[#D4A843]">Partenaires certifiés</p>
                  <div className="flex flex-wrap gap-2">
                    {["✓ Airbnb Partner", "✓ Booking.com Partner", "✓ VRBO", "✓ Abritel"].map(b => (
                      <span key={b} className="text-xs bg-white/10 border border-white/20 px-3 py-1.5 rounded-full text-[#F0E8DA]">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
