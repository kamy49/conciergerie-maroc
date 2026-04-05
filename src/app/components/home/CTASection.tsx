"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* Image de fond */}
      <Image
        src="https://images.unsplash.com/photo-1582610116397-edb72278f35b?w=1920&q=80"
        alt="Vue sur les toits de Marrakech au coucher du soleil"
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      {/* Overlay terracotta profond */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#C4622D]/90 via-[#A34E22]/85 to-[#3C2415]/95" />
      {/* Motif */}
      <div className="absolute inset-0 pattern-zellige-or opacity-20" />

      {/* Contenu */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Ornement */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-16 bg-[#D4A843]/60" />
            <span className="text-[#D4A843] text-2xl">✦</span>
            <div className="h-px w-16 bg-[#D4A843]/60" />
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5 leading-tight">
            Prêt à maximiser vos<br />
            <span className="text-[#D4A843] italic">revenus locatifs ?</span>
          </h2>
          <p className="text-[#F0E8DA] text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            Rejoignez les propriétaires qui nous font confiance à Marrakech et Essaouira.
            Estimation gratuite, sans engagement, réponse sous 24h.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="btn-or text-base px-10 py-4 shadow-or"
            >
              Nous contacter
            </Link>
            <a
              href="https://wa.me/212600000000?text=Bonjour%2C%20je%20souhaite%20une%20estimation%20gratuite%20pour%20mon%20bien."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline border-white/60 text-white text-base px-10 py-4 flex items-center gap-3"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp direct
            </a>
          </div>

          {/* Réassurance */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-10 text-[#F0E8DA]/80 text-sm">
            {["✓ Estimation gratuite", "✓ Sans engagement", "✓ Réponse sous 24h", "✓ Équipe locale"].map(r => (
              <span key={r}>{r}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
