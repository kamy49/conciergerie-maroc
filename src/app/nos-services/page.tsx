import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTASection from "../components/home/CTASection";
import ServicesAccordion from "../components/ServicesAccordion";

export const metadata: Metadata = {
  title: "Nos Services — Gestion Locative Complète Airbnb & Booking",
  description:
    "Services complets de conciergerie à Marrakech et Essaouira : gestion d'annonces, check-in/out, ménage, revenue management, shooting photo et plus encore.",
  alternates: { canonical: "/nos-services" },
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <div className="relative h-72 sm:h-96 flex items-end overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80"
            alt="Villa de luxe gérée par Riad Conciergerie"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A00]/80 via-[#1A0A00]/40 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
            <span className="text-[#D4A843] text-xs font-semibold tracking-[0.2em] uppercase">Ce que nous faisons</span>
            <h1 className="font-display text-4xl sm:text-6xl font-bold text-white mt-2">
              Nos Services
            </h1>
          </div>
        </div>

        {/* Intro */}
        <section className="py-16 bg-[#FAF7F2]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <p className="text-[#4A3828] text-lg leading-relaxed">
              De la création de votre annonce à la remise des clés, en passant par le ménage,
              la maintenance et l&apos;optimisation de vos revenus — nous prenons en charge
              <strong className="text-[#C4622D]"> l&apos;intégralité </strong>
              de votre gestion locative.
            </p>
          </div>
        </section>

        {/* Accordéons services */}
        <ServicesAccordion />

        {/* Grille tarifaire */}
        <section className="py-20 bg-[#FAF7F2]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A] mb-4">
                Nos Formules
              </h2>
              <div className="divider-moroccan w-24 mx-auto" />
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: "Essentiel",
                  commission: "15%",
                  desc: "Pour les propriétaires qui souhaitent déléguer l'essentiel.",
                  features: ["Création & optimisation annonce", "Check-in / Check-out", "Ménage professionnel", "Support voyageurs"],
                  highlighted: false,
                  color: "#C4622D",
                },
                {
                  name: "Premium",
                  commission: "20%",
                  desc: "Notre formule la plus populaire — gestion complète.",
                  features: ["Tout Essentiel +", "Revenue management", "Shooting photo pro", "Reporting mensuel", "Maintenance incluse"],
                  highlighted: true,
                  color: "#D4A843",
                },
                {
                  name: "Elite",
                  commission: "Sur devis",
                  desc: "Pour les biens de prestige nécessitant un service sur mesure.",
                  features: ["Tout Premium +", "Conciergerie 24/7", "Conseil juridique & fiscal", "Account manager dédié", "Garantie de revenus"],
                  highlighted: false,
                  color: "#2D5016",
                },
              ].map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-3xl p-8 ${
                    plan.highlighted
                      ? "bg-[#3C2415] text-white shadow-warm-xl scale-105"
                      : "bg-white card-warm"
                  }`}
                >
                  {plan.highlighted && (
                    <div className="bg-[#D4A843] text-[#1A1A1A] text-xs font-bold px-3 py-1 rounded-full inline-block mb-4">
                      ⭐ Plus populaire
                    </div>
                  )}
                  <h3 className={`font-display text-2xl font-bold mb-1 ${plan.highlighted ? "text-white" : "text-[#1A1A1A]"}`}>
                    {plan.name}
                  </h3>
                  <div className="text-4xl font-display font-bold mb-1" style={{ color: plan.color }}>
                    {plan.commission}
                  </div>
                  <p className={`text-sm mb-6 ${plan.highlighted ? "text-[#C4A882]" : "text-[#6B5A4E]"}`}>
                    {plan.desc}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map(f => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <span style={{ color: plan.color }} className="mt-0.5 flex-shrink-0">✓</span>
                        <span className={plan.highlighted ? "text-[#F0E8DA]" : "text-[#4A3828]"}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="/contact"
                    className={`block text-center rounded-full py-3 font-semibold text-sm transition-all ${
                      plan.highlighted
                        ? "bg-[#D4A843] text-[#1A1A1A] hover:bg-[#E8C56A]"
                        : "border-2 text-[#C4622D] border-[#C4622D] hover:bg-[#C4622D] hover:text-white"
                    }`}
                  >
                    Demander un devis
                  </a>
                </div>
              ))}
            </div>
            <p className="text-center text-[#8A7A6A] text-sm mt-8">
              * Les commissions s&apos;appliquent uniquement sur les revenus générés. Aucun frais fixe.
            </p>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
