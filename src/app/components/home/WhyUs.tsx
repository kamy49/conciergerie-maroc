"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Key, TrendingUp, Sparkles, BarChart3 } from "lucide-react";

const args = [
  {
    icon: Key,
    title: "Gestion clé en main",
    text: "Check-in, check-out, accueil personnalisé des voyageurs : nous prenons en charge l'intégralité du processus avec professionnalisme.",
    color: "#C4622D",
  },
  {
    icon: TrendingUp,
    title: "Optimisation de vos revenus",
    text: "Tarification dynamique adaptée aux événements locaux et à la saisonnalité pour maximiser votre taux d'occupation et vos revenus.",
    color: "#D4A843",
  },
  {
    icon: Sparkles,
    title: "Ménage & linge hôtelier",
    text: "Nettoyage professionnel après chaque séjour, fourniture et gestion du linge de maison aux standards des meilleurs hôtels.",
    color: "#2D5016",
  },
  {
    icon: BarChart3,
    title: "Reporting mensuel transparent",
    text: "Tableau de bord détaillé : revenus, taux d'occupation, avis voyageurs — tout est visible en toute transparence chaque mois.",
    color: "#2E6B8A",
  },
];

export default function WhyUs() {
  return (
    <section id="pourquoi" className="py-24 bg-[#FAF7F2] relative overflow-hidden">
      {/* Motif de fond */}
      <div className="absolute inset-0 pattern-zellige opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* En-tête */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block text-[#C4622D] text-xs font-semibold tracking-[0.2em] uppercase mb-4">
            Pour les propriétaires
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#1A1A1A] mb-5 leading-tight">
            Libérez-vous de toutes<br />
            <span className="text-[#C4622D] italic">les contraintes</span>
          </h2>
          <div className="divider-moroccan w-24 mx-auto mb-6 rounded-full" />
          <p className="text-[#6B4A35] text-lg max-w-2xl mx-auto leading-relaxed">
            Nous transformons votre bien en revenus réguliers, sans que vous
            n'ayez rien à gérer. Profitez, nous nous occupons du reste.
          </p>
        </motion.div>

        {/* Arguments */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {args.map((a, i) => {
            const Icon = a.icon;
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className="card-warm p-7 group"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${a.color}18` }}
                >
                  <Icon size={26} style={{ color: a.color }} />
                </div>
                <h3 className="font-display font-semibold text-[#1A1A1A] text-xl mb-3 leading-snug">
                  {a.title}
                </h3>
                <p className="text-[#6B5A4E] text-sm leading-relaxed">{a.text}</p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <Link href="/contact?type=proprietaire" className="btn-primary text-base px-10 py-4">
            Confier mon bien gratuitement →
          </Link>
          <p className="text-[#8A7A6A] text-sm mt-3">
            Estimation gratuite · Sans engagement · Réponse sous 24h
          </p>
        </motion.div>
      </div>
    </section>
  );
}
