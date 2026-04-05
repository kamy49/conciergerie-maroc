"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import CountUp from "../CountUp";

const slides = [
  {
    src: "https://images.unsplash.com/photo-1548013146-72479768bada?w=1920&q=85",
    alt: "Patio d'un riad traditionnel à Marrakech",
    city: "Marrakech",
    caption: "La Ville Ocre",
  },
  {
    src: "https://images.unsplash.com/photo-1553701407-985063e8cbf8?w=1920&q=85",
    alt: "Place Jemaa el-Fna, Marrakech",
    city: "Marrakech",
    caption: "Médina Vivante",
  },
  {
    src: "https://images.unsplash.com/photo-1577702160320-4a3a77d2c0a6?w=1920&q=85",
    alt: "Bord de mer à Essaouira",
    city: "Essaouira",
    caption: "La Cité des Alizés",
  },
  {
    src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=85",
    alt: "Villa de luxe avec piscine au Maroc",
    city: "Marrakech",
    caption: "Villas d'Exception",
  },
];

const stats = [
  { value: 200, suffix: "+", label: "Propriétés gérées" },
  { value: 98, suffix: "%", label: "Taux de satisfaction" },
  { value: 5, suffix: " ans", label: "D'expérience" },
  { value: 2, suffix: "", label: "Villes d'expertise" },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  const next = useCallback(() => setCurrent(c => (c + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent(c => (c - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    if (!autoplay) return;
    const id = setInterval(next, 5500);
    return () => clearInterval(id);
  }, [autoplay, next]);

  return (
    <section className="relative h-screen min-h-[600px] flex flex-col overflow-hidden">
      {/* Slideshow */}
      <AnimatePresence initial={false}>
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <Image
            src={slides[current].src}
            alt={slides[current].alt}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      {/* Overlay gradient chaud */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A0A00]/75 via-[#1A0A00]/45 to-[#1A0A00]/80 z-10" />

      {/* Motif zellige subtil */}
      <div className="absolute inset-0 z-10 pattern-zellige-or opacity-30" />

      {/* Contenu principal */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 max-w-5xl mx-auto w-full pt-24">
        {/* Badge ville */}
        <motion.div
          key={`badge-${current}`}
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-2 bg-[#C4622D]/25 backdrop-blur border border-[#D4A843]/40 text-[#F5E8C0] text-xs font-medium px-5 py-2 rounded-full mb-6 tracking-[0.15em] uppercase"
        >
          ✦ {slides[current].city} — {slides[current].caption} ✦
        </motion.div>

        {/* Titre */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-bold leading-[1.05] mb-5"
        >
          Votre bien,{" "}
          <span
            className="italic"
            style={{ color: "#D4A843", textShadow: "0 0 40px rgba(212,168,67,0.4)" }}
          >
            notre passion.
          </span>
        </motion.h1>

        {/* Sous-titre */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="text-[#F0E8DA] text-lg sm:text-xl md:text-2xl max-w-3xl leading-relaxed mb-3"
        >
          La conciergerie premium de{" "}
          <strong className="text-white">Marrakech</strong> &{" "}
          <strong className="text-white">Essaouira</strong>.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="text-[#C4A882] text-base sm:text-lg max-w-2xl leading-relaxed mb-10"
        >
          Confiez-nous votre appartement, villa ou studio.
          Nous gérons tout, vous encaissez sereinement.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Link href="/contact?type=proprietaire" className="btn-or text-base px-8 py-4">
            Je suis propriétaire
          </Link>
          <Link
            href="/contact?type=voyageur"
            className="btn-outline text-white border-white/50 text-base px-8 py-4 hover:bg-white/10"
          >
            Je suis voyageur
          </Link>
        </motion.div>
      </div>

      {/* Statistiques animées */}
      <div className="relative z-20 w-full">
        <div className="bg-[#1A0A00]/70 backdrop-blur-sm border-t border-[#D4A843]/20">
          <div className="max-w-5xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-3xl sm:text-4xl font-bold text-[#D4A843]">
                  <CountUp to={s.value} />{s.suffix}
                </div>
                <div className="text-[#C4A882] text-xs sm:text-sm mt-1 tracking-wide">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Contrôles slideshow */}
      <div className="absolute bottom-24 sm:bottom-28 right-4 sm:right-6 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => { setCurrent(i); setAutoplay(false); }}
            className={`transition-all duration-300 rounded-full ${
              i === current ? "w-6 h-2 bg-[#D4A843]" : "w-2 h-2 bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Diapositive ${i + 1}`}
          />
        ))}
      </div>

      <button
        onClick={() => { prev(); setAutoplay(false); }}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-black/30 hover:bg-[#C4622D]/70 backdrop-blur rounded-full flex items-center justify-center text-white transition-all"
        aria-label="Précédent"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={() => { next(); setAutoplay(false); }}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-black/30 hover:bg-[#C4622D]/70 backdrop-blur rounded-full flex items-center justify-center text-white transition-all"
        aria-label="Suivant"
      >
        <ChevronRight size={20} />
      </button>

      {/* Flèche scroll */}
      <a href="#pourquoi" className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 text-white/60 hover:text-[#D4A843] transition-colors animate-bounce">
        <ChevronDown size={32} />
      </a>
    </section>
  );
}
