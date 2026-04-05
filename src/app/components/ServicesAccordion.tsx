"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const ownerServices = [
  {
    title: "Gestion complète des annonces",
    icon: "📝",
    content: "Création ou optimisation de vos annonces Airbnb et Booking.com avec titre accrocheur, description SEO-optimisée, tarification compétitive et mise en valeur de vos atouts. Nous gérons également la synchronisation des calendriers entre toutes les plateformes pour éviter les doublons.",
  },
  {
    title: "Check-in / Check-out professionnel",
    icon: "🔑",
    content: "Accueil personnalisé de vos voyageurs à toute heure, remise des clés en mains propres, présentation du bien, réponse aux questions. Au départ, état des lieux complet et gestion de tout incident. Nous offrons aussi des solutions de self check-in sécurisé (boîtes à clés connectées).",
  },
  {
    title: "Ménage & linge hôtelier",
    icon: "🧹",
    content: "Nettoyage professionnel après chaque séjour : désinfection complète, changement du linge (draps, serviettes), réapprovisionnement des consommables. Nos équipes formées aux standards hôteliers garantissent un bien toujours impeccable pour vos voyageurs.",
  },
  {
    title: "Revenue Management & tarification dynamique",
    icon: "💹",
    content: "Analyse continue du marché, des événements locaux (Festival Gnaoua, Marathon de Marrakech, etc.) et de la saisonnalité pour optimiser vos prix en temps réel. Notre objectif : maximiser votre RevPAR (revenu par nuit disponible) tout au long de l'année.",
  },
  {
    title: "Maintenance & suivi technique",
    icon: "🔧",
    content: "Réseau de prestataires locaux de confiance pour toute intervention : plomberie, électricité, climatisation, serrurerie. Inspection régulière de votre bien et signalement immédiat de tout problème. Gestion complète des devis et interventions en votre nom.",
  },
  {
    title: "Shooting photo professionnel",
    icon: "📸",
    content: "Séance photo professionnelle de votre bien avec un photographe spécialisé en décoration d'intérieur. Retouche, mise en lumière, sélection des meilleures prises. Des photos de qualité peuvent augmenter votre taux de réservation de 40% en moyenne.",
  },
  {
    title: "Reporting mensuel détaillé",
    icon: "📊",
    content: "Chaque mois, vous recevez un rapport complet : revenus bruts et nets, taux d'occupation, nuitées vendues, analyse des avis voyageurs, comparatif avec le marché. Transparence totale sur chaque centime généré et dépensé pour votre compte.",
  },
  {
    title: "Accompagnement juridique & fiscal",
    icon: "⚖️",
    content: "Conseil sur la réglementation marocaine de la location touristique, collecte et reversement de la taxe de séjour, aide à la conformité légale. Nous travaillons avec des experts-comptables partenaires pour optimiser votre fiscalité en toute légalité.",
  },
];

const travelerServices = [
  {
    title: "Accueil personnalisé",
    icon: "🤝",
    content: "Notre équipe vous accueille chaleureusement dès votre arrivée, vous remet les clés en main propres et vous présente votre logement. Nous répondons à toutes vos questions et nous assurons que vous êtes installés confortablement.",
  },
  {
    title: "Transferts & logistique",
    icon: "🚗",
    content: "Transferts aéroport / riad disponibles 24h/24 avec des chauffeurs professionnels. Organisation de vos déplacements pendant votre séjour : taxi, voiture avec chauffeur, calèche pour les romantiques.",
  },
  {
    title: "Activités & excursions sur mesure",
    icon: "🏜️",
    content: "Grâce à notre réseau local, nous organisons pour vous les meilleures expériences : quad dans la Palmeraie, excursion dans le désert d'Agafay, hammam royal, cours de cuisine marocaine, journée d'escapade à Essaouira.",
  },
  {
    title: "Conciergerie 24h/24",
    icon: "📞",
    content: "Notre équipe est joignable à toute heure par WhatsApp, téléphone ou email. Problème dans le logement, question sur Marrakech, besoin d'une réservation urgente — nous sommes là pour vous en quelques minutes.",
  },
];

function AccordionItem({ item }: { item: { title: string; icon: string; content: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[#D4A843]/20 rounded-2xl overflow-hidden bg-white">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-[#FAF7F2] transition-colors"
      >
        <div className="flex items-center gap-4">
          <span className="text-2xl">{item.icon}</span>
          <span className="font-display font-semibold text-[#1A1A1A] text-lg">{item.title}</span>
        </div>
        <ChevronDown
          size={20}
          className={`text-[#C4622D] transition-transform duration-300 flex-shrink-0 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-[#4A3828] text-sm leading-relaxed border-t border-[#F0E8DA] pt-4">
              {item.content}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ServicesAccordion() {
  const [tab, setTab] = useState<"owners" | "travelers">("owners");

  return (
    <section className="py-16 bg-[#F0E8DA]/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Onglets */}
        <div className="flex justify-center mb-10">
          <div className="bg-white rounded-full p-1.5 shadow-warm flex gap-2">
            {([
              { key: "owners", label: "🏠 Services Propriétaires" },
              { key: "travelers", label: "✈️ Services Voyageurs" },
            ] as const).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`relative px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  tab === key ? "bg-[#C4622D] text-white shadow-warm" : "text-[#6B5A4E] hover:text-[#C4622D]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Accordéon */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-3"
          >
            {(tab === "owners" ? ownerServices : travelerServices).map(item => (
              <AccordionItem key={item.title} item={item} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
