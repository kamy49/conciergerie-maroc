import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTASection from "../components/home/CTASection";
import CountUp from "../components/CountUp";
import { CheckCircle2, Award, Heart, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "À Propos — Notre Histoire & Notre Équipe",
  description:
    "Découvrez l'histoire de Riad Conciergerie, notre équipe locale passionnée et notre mission : offrir la meilleure gestion locative à Marrakech et Essaouira.",
  alternates: { canonical: "/a-propos" },
};

const values = [
  {
    Icon: Award,
    title: "Excellence locale",
    text: "Notre connaissance approfondie de Marrakech et Essaouira nous permet d'offrir un service d'une qualité incomparable.",
    color: "#C4622D",
  },
  {
    Icon: Heart,
    title: "Confiance & transparence",
    text: "Rapports mensuels détaillés, communication directe et honnêteté totale sur vos revenus et nos actions.",
    color: "#D4A843",
  },
  {
    Icon: Zap,
    title: "Réactivité 7j/7",
    text: "Notre équipe est disponible 7 jours sur 7 pour répondre aux voyageurs et gérer tout incident immédiatement.",
    color: "#2D5016",
  },
];

const team = [
  {
    name: "Youssef El Amrani",
    role: "Fondateur & Directeur",
    bio: "Passionné d'hospitalité et entrepreneur, Youssef a fondé Riad Conciergerie après 10 ans dans l'hôtellerie de luxe à Marrakech.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    city: "Marrakech",
  },
  {
    name: "Fatima Zahra Alaoui",
    role: "Responsable Opérations",
    bio: "Experte en gestion locative, Fatima supervise toutes les opérations à Marrakech avec une rigueur et un sens du détail exemplaires.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    city: "Marrakech",
  },
  {
    name: "Mehdi Bensaid",
    role: "Responsable Essaouira",
    bio: "Natif d'Essaouira, Mehdi connaît chaque recoin de la ville et entretient un réseau solide de partenaires locaux de confiance.",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    city: "Essaouira",
  },
  {
    name: "Amina Cherkaoui",
    role: "Chargée de la Relation Client",
    bio: "Trilingue (français, anglais, arabe), Amina assure une communication fluide et chaleureuse avec propriétaires et voyageurs.",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    city: "Marrakech",
  },
];

const stats = [
  { value: 200, suffix: "+", label: "Propriétés gérées" },
  { value: 98, suffix: "%", label: "Satisfaction clients" },
  { value: 5, suffix: " ans", label: "D'expérience" },
  { value: 900, suffix: "+", label: "Avis 5 étoiles" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <div className="relative h-72 sm:h-96 flex items-end overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1569383746724-6f1b882b8f46?w=1920&q=80"
            alt="Souks de Marrakech"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A00]/80 via-[#1A0A00]/40 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
            <span className="text-[#D4A843] text-xs font-semibold tracking-[0.2em] uppercase">Qui sommes-nous</span>
            <h1 className="font-display text-4xl sm:text-6xl font-bold text-white mt-2">
              Notre Histoire
            </h1>
          </div>
        </div>

        {/* Histoire */}
        <section className="py-20 bg-[#FAF7F2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-[#C4622D] text-xs font-semibold tracking-[0.2em] uppercase mb-4 block">Notre parcours</span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A] mb-5 leading-tight">
                  Une conciergerie née au cœur{" "}
                  <span className="text-[#C4622D] italic">de la médina</span>
                </h2>
                <div className="divider-moroccan w-16 mb-7" />
                <p className="text-[#4A3828] leading-relaxed mb-4">
                  Riad Conciergerie est née en 2019 de la passion de Youssef El Amrani pour
                  l&apos;hospitalité marocaine et d&apos;une conviction profonde : les propriétaires
                  de biens exceptionnels méritent un service à la hauteur de leurs actifs.
                </p>
                <p className="text-[#4A3828] leading-relaxed mb-4">
                  Après avoir observé de nombreux propriétaires submergés par les contraintes
                  opérationnelles de la location courte durée — et des voyageurs déçus par
                  des services médiocres — notre équipe a décidé de créer une conciergerie
                  véritablement professionnelle, ancrée localement, opérant aux plus hauts
                  standards de l&apos;industrie hôtelière.
                </p>
                <p className="text-[#4A3828] leading-relaxed">
                  Aujourd&apos;hui, nous gérons plus de 200 biens à Marrakech et Essaouira,
                  avec une équipe de 15 professionnels dévoués, disponibles 7j/7.
                  Notre croissance repose entièrement sur la confiance que nos propriétaires
                  nous accordent et sur les avis élogieux de nos voyageurs.
                </p>
              </div>
              <div className="relative">
                <div className="relative h-96 rounded-3xl overflow-hidden shadow-warm-xl">
                  <Image
                    src="https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&q=80"
                    alt="Jardin Majorelle Marrakech"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                {/* Encart flottant */}
                <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-[#C4622D] text-white p-5 rounded-2xl shadow-warm-lg">
                  <div className="font-display text-4xl font-bold">5+</div>
                  <div className="text-[#F5E8C0] text-sm mt-0.5">années d&apos;expérience</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-[#3C2415] relative overflow-hidden">
          <div className="absolute inset-0 pattern-zellige-or opacity-15 pointer-events-none" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="font-display text-4xl sm:text-5xl font-bold text-[#D4A843]">
                    <CountUp to={s.value} />{s.suffix}
                  </div>
                  <div className="text-[#C4A882] text-sm mt-2">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Valeurs */}
        <section className="py-20 bg-[#FAF7F2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-[#C4622D] text-xs font-semibold tracking-[0.2em] uppercase mb-4 block">Ce qui nous guide</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A] mb-4">
                Nos Valeurs
              </h2>
              <div className="divider-moroccan w-24 mx-auto" />
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {values.map(({ Icon, title, text, color }) => (
                <div key={title} className="card-warm p-8 text-center">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
                    style={{ backgroundColor: `${color}15` }}
                  >
                    <Icon size={28} style={{ color }} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#1A1A1A] mb-3">{title}</h3>
                  <p className="text-[#6B5A4E] text-sm leading-relaxed">{text}</p>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="mt-12 flex flex-wrap justify-center gap-6">
              {[
                { label: "Partenaire certifié Airbnb", color: "#FF5A5F" },
                { label: "Partenaire certifié Booking.com", color: "#003580" },
                { label: "Équipe francophone & arabophone", color: "#C4622D" },
                { label: "Support 24h/24 · 7j/7", color: "#2D5016" },
              ].map(({ label, color }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 bg-white border rounded-full px-5 py-2.5 shadow-warm text-sm font-medium"
                  style={{ borderColor: `${color}30` }}
                >
                  <CheckCircle2 size={16} style={{ color }} />
                  <span className="text-[#1A1A1A]">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Équipe */}
        <section className="py-20 bg-[#F0E8DA]/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-[#C4622D] text-xs font-semibold tracking-[0.2em] uppercase mb-4 block">Les visages derrière le service</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1A1A] mb-4">
                Notre Équipe
              </h2>
              <div className="divider-moroccan w-24 mx-auto" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((m) => (
                <div key={m.name} className="card-warm overflow-hidden group">
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={m.img}
                      alt={m.name}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute bottom-3 right-3 bg-[#C4622D] text-white text-xs px-2.5 py-1 rounded-full font-medium">
                      {m.city}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-semibold text-[#1A1A1A] text-lg mb-0.5">{m.name}</h3>
                    <p className="text-[#C4622D] text-sm font-medium mb-3">{m.role}</p>
                    <p className="text-[#6B5A4E] text-xs leading-relaxed">{m.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
