"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const owners = [
  "Création et optimisation des annonces (Airbnb, Booking.com)",
  "Accueil et remise des clés (check-in / check-out)",
  "Ménage professionnel entre chaque séjour",
  "Fourniture et gestion du linge de maison",
  "Tarification dynamique et revenue management",
  "Maintenance et petites réparations",
  "Shooting photo professionnel",
  "Reporting mensuel détaillé",
  "Assistance juridique et fiscale (conseil)",
];

const travelers = [
  "Accueil personnalisé et remise des clés",
  "Recommandations restaurants, activités, excursions",
  "Transferts aéroport disponibles",
  "Panier de bienvenue marocain",
  "Conciergerie disponible 24h/24 et 7j/7",
  "Assistance et support pendant tout le séjour",
  "Réservations et billets (musées, hammam, guides)",
  "Service de pressing et blanchisserie",
];

export default function ServicesSection() {
  const [tab, setTab] = useState<"owners" | "travelers">("owners");

  return (
    <section id="services" className="py-24 bg-[#F0E8DA]/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block text-[#C4622D] text-xs font-semibold tracking-[0.2em] uppercase mb-4">
            Ce que nous faisons
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#1A1A1A] mb-5">
            Nos Services
          </h2>
          <div className="divider-moroccan w-24 mx-auto mb-6 rounded-full" />
        </motion.div>

        {/* Onglets */}
        <div className="flex justify-center mb-10">
          <div className="bg-white rounded-full p-1.5 shadow-warm flex gap-2">
            {([
              { key: "owners", label: "🏠 Propriétaires" },
              { key: "travelers", label: "✈️ Voyageurs" },
            ] as const).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`relative px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  tab === key
                    ? "text-white"
                    : "text-[#6B5A4E] hover:text-[#C4622D]"
                }`}
              >
                {tab === key && (
                  <motion.div
                    layoutId="tab-bg"
                    className="absolute inset-0 bg-[#C4622D] rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Contenu onglets */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, x: tab === "owners" ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="bg-white rounded-3xl p-8 sm:p-12 shadow-warm"
          >
            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-4">
              {(tab === "owners" ? owners : travelers).map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 size={20} className="text-[#C4622D] flex-shrink-0 mt-0.5" />
                  <span className="text-[#3C2415] text-sm leading-relaxed">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Lien vers page services */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <a href="/nos-services" className="inline-flex items-center gap-2 text-[#C4622D] font-semibold hover:gap-3 transition-all">
            Voir tous nos services en détail →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
