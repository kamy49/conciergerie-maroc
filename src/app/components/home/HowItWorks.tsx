"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Contactez-nous",
    desc: "Échange gratuit et sans engagement. Discutons de votre bien et de vos objectifs en 15 minutes.",
    icon: "💬",
    color: "#C4622D",
  },
  {
    num: "02",
    title: "Évaluation gratuite",
    desc: "Visite de votre bien et estimation précise de vos revenus potentiels. Nous vous présentons notre offre sur mesure.",
    icon: "📊",
    color: "#D4A843",
  },
  {
    num: "03",
    title: "Nous gérons tout",
    desc: "De A à Z, 24h/24 : annonces, voyageurs, ménage, maintenance. Vous n'avez plus rien à faire.",
    icon: "🔑",
    color: "#2D5016",
  },
  {
    num: "04",
    title: "Vous encaissez",
    desc: "Virement mensuel automatique + rapport détaillé. Regardez vos revenus grandir sereinement.",
    icon: "💰",
    color: "#2E6B8A",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-[#3C2415] relative overflow-hidden">
      {/* Motif arabesque */}
      <div className="absolute inset-0 pattern-zellige-or opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block text-[#D4A843] text-xs font-semibold tracking-[0.2em] uppercase mb-4">
            Simple & transparent
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Comment ça marche ?
          </h2>
          <div className="divider-moroccan-light w-24 mx-auto" />
        </motion.div>

        {/* Timeline desktop */}
        <div className="hidden md:block relative">
          {/* Ligne de connexion */}
          <div className="absolute top-12 left-[calc(12.5%)] right-[calc(12.5%)] h-0.5 bg-gradient-to-r from-[#C4622D] via-[#D4A843] to-[#2E6B8A]" />

          <div className="grid grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Cercle */}
                <div
                  className="relative w-24 h-24 rounded-full flex items-center justify-center text-4xl mb-6 z-10 border-4 border-[#3C2415]"
                  style={{ backgroundColor: step.color, boxShadow: `0 0 0 4px ${step.color}40` }}
                >
                  {step.icon}
                </div>
                <div
                  className="text-xs font-bold tracking-widest uppercase mb-1"
                  style={{ color: step.color }}
                >
                  Étape {step.num}
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-[#C4A882] text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Timeline mobile */}
        <div className="md:hidden space-y-0">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="flex gap-5 relative"
            >
              {/* Ligne verticale */}
              {i < steps.length - 1 && (
                <div
                  className="absolute left-6 top-14 bottom-0 w-0.5"
                  style={{ background: `linear-gradient(to bottom, ${step.color}, ${steps[i+1].color})` }}
                />
              )}
              {/* Cercle */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0 z-10 border-2 border-[#3C2415]"
                style={{ backgroundColor: step.color }}
              >
                {step.icon}
              </div>
              <div className="pb-8">
                <div className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: step.color }}>
                  Étape {step.num}
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-[#C4A882] text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA bas */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <a href="/contact" className="btn-or text-base px-10 py-4">
            Commencer maintenant — C'est gratuit
          </a>
        </motion.div>
      </div>
    </section>
  );
}
