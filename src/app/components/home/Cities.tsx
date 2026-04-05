"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const cities = [
  {
    name: "Marrakech",
    subtitle: "La Ville Ocre",
    description:
      "Au cœur de la médina animée ou dans la sérénité de la Palmeraie, nous gérons des riads d'exception, des appartements modernes à Guéliz et des villas avec piscine en périphérie. Marrakech offre une expérience unique entre tradition berbère et modernité.",
    zones: ["Médina", "Guéliz", "Palmeraie", "Hivernage"],
    types: ["Riads", "Appartements", "Villas", "Studios"],
    activities: [
      "Souks de la médina",
      "Jardin Majorelle",
      "Hammam traditionnel",
      "Dîner sur rooftop",
      "Quad dans la Palmeraie",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1553701407-985063e8cbf8?w=800&q=80",
        alt: "Place Jemaa el-Fna, Marrakech",
      },
      {
        src: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80",
        alt: "Patio de riad à Marrakech",
      },
    ],
    accent: "#C4622D",
    bg: "#FAF7F2",
    imageLeft: false,
  },
  {
    name: "Essaouira",
    subtitle: "La Cité des Alizés",
    description:
      "Entre la Médina classée UNESCO et l'Atlantique, Essaouira séduit par son charme authentique et sa douceur de vivre. Ses ruelles bleues et blanches, ses remparts majestueux et son ambiance bohème attirent des voyageurs du monde entier.",
    zones: ["Médina", "Bord de mer", "Kasbah"],
    types: ["Maisons de charme", "Riads en médina", "Appartements vue mer"],
    activities: [
      "Surf & kitesurf",
      "Galeries d'art",
      "Festival Gnaoua",
      "Balades en calèche",
      "Marché aux poissons",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1577702160320-4a3a77d2c0a6?w=800&q=80",
        alt: "Vue sur l'Atlantique depuis Essaouira",
      },
      {
        src: "https://images.unsplash.com/photo-1577493340887-b7bfff550145?w=800&q=80",
        alt: "Rues bleues d'Essaouira",
      },
    ],
    accent: "#2E6B8A",
    bg: "#F0F4F8",
    imageLeft: true,
  },
];

export default function Cities() {
  return (
    <section id="villes" className="py-0 overflow-hidden">
      {cities.map((city, idx) => (
        <div key={city.name} style={{ backgroundColor: city.bg }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
            <div className={`flex flex-col ${city.imageLeft ? "lg:flex-row-reverse" : "lg:flex-row"} gap-12 lg:gap-20 items-center`}>
              {/* Images */}
              <motion.div
                className="w-full lg:w-1/2 relative"
                initial={{ opacity: 0, x: city.imageLeft ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden shadow-warm-xl">
                  <Image
                    src={city.images[0].src}
                    alt={city.images[0].alt}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  {/* Badge ville */}
                  <div
                    className="absolute bottom-4 left-4 text-white px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm"
                    style={{ backgroundColor: `${city.accent}CC` }}
                  >
                    🌹 {city.name}
                  </div>
                </div>
                {/* Image secondaire */}
                <div className={`absolute ${city.imageLeft ? "-left-4 sm:-left-8" : "-right-4 sm:-right-8"} -bottom-6 w-36 sm:w-48 h-36 sm:h-48 rounded-2xl overflow-hidden shadow-warm border-4 border-white`}>
                  <Image
                    src={city.images[1].src}
                    alt={city.images[1].alt}
                    fill
                    className="object-cover"
                    sizes="192px"
                  />
                </div>
              </motion.div>

              {/* Texte */}
              <motion.div
                className="w-full lg:w-1/2"
                initial={{ opacity: 0, x: city.imageLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span
                  className="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-3"
                  style={{ color: city.accent }}
                >
                  Destination #{idx + 1}
                </span>
                <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#1A1A1A] mb-2">
                  {city.name}
                </h2>
                <p
                  className="font-display text-xl italic mb-5"
                  style={{ color: city.accent }}
                >
                  {city.subtitle}
                </p>
                <div
                  className="h-0.5 w-16 rounded-full mb-6"
                  style={{ background: `linear-gradient(90deg, ${city.accent}, transparent)` }}
                />
                <p className="text-[#4A3828] leading-relaxed text-base mb-7">
                  {city.description}
                </p>

                {/* Zones & types */}
                <div className="grid grid-cols-2 gap-5 mb-7">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#8A7A6A] mb-2">
                      <MapPin size={12} className="inline mr-1" />Zones
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {city.zones.map(z => (
                        <span
                          key={z}
                          className="text-xs px-2.5 py-1 rounded-full font-medium border"
                          style={{
                            color: city.accent,
                            borderColor: `${city.accent}40`,
                            backgroundColor: `${city.accent}10`,
                          }}
                        >
                          {z}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#8A7A6A] mb-2">
                      Types de biens
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {city.types.map(t => (
                        <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-white border border-[#D4A843]/30 text-[#3C2415] font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Activités */}
                <div className="mb-8">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#8A7A6A] mb-3">
                    À découvrir
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {city.activities.map(a => (
                      <span key={a} className="text-xs text-[#4A3828] bg-white/80 border border-[#C4A882]/30 px-3 py-1.5 rounded-full">
                        ✦ {a}
                      </span>
                    ))}
                  </div>
                </div>

                <a href="/contact" className="btn-primary text-sm px-7 py-3" style={{
                  background: city.accent,
                  boxShadow: `0 4px 20px ${city.accent}40`,
                }}>
                  Gérer mon bien à {city.name}
                </a>
              </motion.div>
            </div>
          </div>

          {/* Séparateur décoratif entre les villes */}
          {idx === 0 && <div className="divider-moroccan" />}
        </div>
      ))}
    </section>
  );
}
