"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Karim M.",
    city: "Casablanca",
    role: "Propriétaire — Riad Médina, Marrakech",
    avatar: "KM",
    color: "#C4622D",
    rating: 5,
    text: "J'ai confié mon riad de 4 chambres dans la médina à Riad Conciergerie il y a maintenant deux ans. Le résultat est impressionnant : mon taux d'occupation est passé de 52% à 87%, et mes revenus ont presque doublé. L'équipe est extrêmement réactive, professionnelle et prend soin de mon bien comme si c'était le leur. Les avis des voyageurs sont excellents et je reçois un rapport mensuel très détaillé. Je recommande vivement leurs services à tous les propriétaires au Maroc.",
  },
  {
    name: "Sophie L.",
    city: "Paris",
    role: "Propriétaire — Maison de charme, Essaouira",
    avatar: "SL",
    color: "#2E6B8A",
    rating: 5,
    text: "J'habite à Paris et je possède une belle maison à Essaouira que je ne pouvais pas gérer à distance. Depuis que Riad Conciergerie s'en occupe, je n'ai plus aucune inquiétude. Leur équipe locale connaît parfaitement Essaouira, les voyageurs sont accueillis chaleureusement et mon bien est toujours impeccable. Les photos professionnelles qu'ils ont réalisées ont transformé mon annonce. En six mois, j'ai atteint le statut Superhôte sur Airbnb. C'est tout simplement remarquable.",
  },
  {
    name: "Ahmed B.",
    city: "Rabat",
    role: "Propriétaire — Appartement Guéliz, Marrakech",
    avatar: "AB",
    color: "#2D5016",
    rating: 5,
    text: "En tant qu'investisseur immobilier, j'ai plusieurs biens à Marrakech. Riad Conciergerie gère deux de mes appartements à Guéliz depuis 18 mois. Leur approche de la tarification dynamique est vraiment efficace — ils optimisent les prix en fonction des événements locaux et des saisons. La transparence totale avec les rapports mensuels me rassure énormément. Je viens de leur confier un troisième bien tant je suis satisfait.",
  },
  {
    name: "Marie T.",
    city: "Lyon",
    role: "Voyageuse — Riad, Marrakech",
    avatar: "MT",
    color: "#D4A843",
    rating: 5,
    text: "Quel séjour inoubliable ! Nous avons séjourné dans un riad géré par Riad Conciergerie pendant une semaine. L'accueil à l'aéroport, le panier de bienvenue marocain, les recommandations personnalisées pour les restaurants et les activités… Tout était parfait. L'équipe a été disponible tout au long de notre séjour pour répondre à nos questions. Je n'hésiterai pas à réserver de nouveau via eux lors de notre prochain voyage au Maroc.",
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const prev = useCallback(() => setIdx(i => (i - 1 + testimonials.length) % testimonials.length), []);
  const next = useCallback(() => setIdx(i => (i + 1) % testimonials.length), []);

  const t = testimonials[idx];

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #3C2415 0%, #5A3820 50%, #3C2415 100%)" }}>
      <div className="absolute inset-0 pattern-arabesque opacity-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* En-tête */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block text-[#D4A843] text-xs font-semibold tracking-[0.2em] uppercase mb-4">
            Ils nous font confiance
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Ils ne le regrettent pas.
          </h2>
          <div className="divider-moroccan-light w-24 mx-auto" />
        </motion.div>

        {/* Carrousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="bg-white/8 backdrop-blur border border-white/15 rounded-3xl p-8 sm:p-12"
            >
              <Quote size={36} className="text-[#D4A843] mb-6 opacity-70" />

              {/* Note étoiles */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={18} className="text-[#D4A843] fill-[#D4A843]" />
                ))}
              </div>

              <p className="text-[#F0E8DA] text-lg leading-relaxed italic mb-8">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Auteur */}
              <div className="flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                  style={{ backgroundColor: t.color }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-white text-lg">{t.name}</p>
                  <p className="text-[#D4A843] text-sm">{t.role}</p>
                  <p className="text-[#8A7A6A] text-xs">{t.city}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Flèches */}
          <button
            onClick={prev}
            className="absolute -left-4 sm:-left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-[#C4622D] backdrop-blur rounded-full flex items-center justify-center text-white transition-all border border-white/20"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="absolute -right-4 sm:-right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-[#C4622D] backdrop-blur rounded-full flex items-center justify-center text-white transition-all border border-white/20"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`transition-all duration-300 rounded-full ${i === idx ? "w-8 h-2 bg-[#D4A843]" : "w-2 h-2 bg-white/30 hover:bg-white/60"}`}
            />
          ))}
        </div>

        {/* Note globale */}
        <motion.div
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-3 bg-white/8 border border-white/15 rounded-2xl px-7 py-4">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={22} className="text-[#D4A843] fill-[#D4A843]" />
              ))}
            </div>
            <div>
              <span className="text-white font-bold text-2xl">4.95</span>
              <span className="text-[#C4A882] text-sm"> / 5</span>
            </div>
            <div className="border-l border-white/20 pl-4 text-[#C4A882] text-sm">
              <strong className="text-white">900+</strong> avis<br />
              Airbnb & Booking
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
