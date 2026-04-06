import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Clock, Tag } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog — Conseils & Actualités Conciergerie Airbnb Maroc",
  description:
    "Conseils pour propriétaires Airbnb au Maroc, tendances du marché locatif à Marrakech et Essaouira, guides pratiques et actualités de la location saisonnière.",
  alternates: { canonical: "/blog" },
};

export const articles = [
  {
    slug: "pourquoi-confier-riad-conciergerie-marrakech",
    title: "Pourquoi confier votre riad à une conciergerie professionnelle à Marrakech ?",
    excerpt:
      "Entre les nuits blanches à répondre aux voyageurs, le ménage d'urgence et les petites réparations, gérer seul son riad sur Airbnb peut vite devenir épuisant. Voici pourquoi déléguer est la meilleure décision.",
    category: "Conseils Propriétaires",
    date: "15 mars 2025",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80",
    imageAlt: "Patio d'un riad traditionnel à Marrakech",
  },
  {
    slug: "essaouira-hotspot-location-saisonniere-maroc",
    title: "Essaouira : le nouveau hotspot de la location saisonnière au Maroc",
    excerpt:
      "Longtemps dans l'ombre de Marrakech, Essaouira connaît une explosion de la demande touristique. Pourquoi les investisseurs se tournent massivement vers la Cité des Alizés.",
    category: "Marché Immobilier",
    date: "28 février 2025",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1577702160320-4a3a77d2c0a6?w=800&q=80",
    imageAlt: "Vue panoramique sur Essaouira et l'Atlantique",
  },
  {
    slug: "optimiser-taux-occupation-airbnb-maroc",
    title: "Comment optimiser le taux d'occupation de votre bien Airbnb au Maroc ?",
    excerpt:
      "Les stratégies concrètes pour maximiser votre taux d'occupation tout au long de l'année : tarification dynamique, qualité des annonces, gestion des avis et bien plus.",
    category: "Revenue Management",
    date: "10 février 2025",
    readTime: "8 min",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    imageAlt: "Appartement moderne à louer à Marrakech",
  },
  {
    slug: "checkin-menage-communication-gestion-locative-reussie",
    title: "Check-in, ménage, communication : les clés d'une gestion locative réussie",
    excerpt:
      "Les 3 piliers qui font la différence entre un bien qui stagne à 3 étoiles et un Superhôte Airbnb avec des avis élogieux. Tout se joue dans les détails.",
    category: "Bonnes Pratiques",
    date: "25 janvier 2025",
    readTime: "7 min",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    imageAlt: "Appartement bien entretenu prêt pour les voyageurs",
  },
  {
    slug: "guide-proprietaire-fiscalite-location-saisonniere-maroc",
    title: "Guide du propriétaire : fiscalité de la location saisonnière au Maroc",
    excerpt:
      "Tout ce qu'un propriétaire doit savoir sur la fiscalité de la location touristique au Maroc : taxe de séjour, impôts sur les revenus locatifs, déclarations obligatoires.",
    category: "Juridique & Fiscal",
    date: "12 janvier 2025",
    readTime: "10 min",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    imageAlt: "Documents administratifs pour la location touristique",
  },
];

const categories = [
  "Tous",
  "Conseils Propriétaires",
  "Marché Immobilier",
  "Revenue Management",
  "Bonnes Pratiques",
  "Juridique & Fiscal",
];

export default function BlogPage() {
  const [featured, ...rest] = articles;

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <div className="bg-[#3C2415] py-16 relative overflow-hidden">
          <div className="absolute inset-0 pattern-zellige-or opacity-10 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
            <span className="text-[#D4A843] text-xs font-semibold tracking-[0.2em] uppercase mb-4 block">
              Ressources & conseils
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-bold text-white mb-4">
              Notre Blog
            </h1>
            <p className="text-[#C4A882] text-lg max-w-2xl mx-auto">
              Conseils pour propriétaires, tendances du marché locatif marocain
              et guides pratiques pour maximiser vos revenus.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Articles */}
            <div className="flex-1 min-w-0">
              {/* Article à la une */}
              <div className="mb-12">
                <h2 className="font-display text-2xl font-bold text-[#1A1A1A] mb-6">
                  À la une
                </h2>
                <Link href={`/blog/${featured.slug}`} className="group block card-warm overflow-hidden">
                  <div className="relative h-64 sm:h-80 overflow-hidden">
                    <Image
                      src={featured.image}
                      alt={featured.imageAlt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 1024px) 100vw, 66vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A00]/60 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-[#C4622D] text-white text-xs font-bold px-3 py-1.5 rounded-full">
                        {featured.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-7">
                    <div className="flex items-center gap-4 text-[#8A7A6A] text-xs mb-3">
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> {featured.readTime} de lecture
                      </span>
                      <span>{featured.date}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#1A1A1A] mb-3 group-hover:text-[#C4622D] transition-colors leading-snug">
                      {featured.title}
                    </h3>
                    <p className="text-[#6B5A4E] text-sm leading-relaxed mb-4">
                      {featured.excerpt}
                    </p>
                    <span className="text-[#C4622D] font-semibold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                      Lire l&apos;article →
                    </span>
                  </div>
                </Link>
              </div>

              {/* Grille articles */}
              <div>
                <h2 className="font-display text-2xl font-bold text-[#1A1A1A] mb-6">
                  Tous les articles
                </h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  {rest.map(article => (
                    <Link
                      key={article.slug}
                      href={`/blog/${article.slug}`}
                      className="group card-warm overflow-hidden"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={article.image}
                          alt={article.imageAlt}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 640px) 100vw, 33vw"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="bg-white/90 text-[#C4622D] text-xs font-bold px-2.5 py-1 rounded-full">
                            {article.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-3 text-[#8A7A6A] text-xs mb-2.5">
                          <span className="flex items-center gap-1"><Clock size={11} /> {article.readTime}</span>
                          <span>{article.date}</span>
                        </div>
                        <h3 className="font-display font-bold text-[#1A1A1A] text-base leading-snug mb-2 group-hover:text-[#C4622D] transition-colors line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-[#6B5A4E] text-xs leading-relaxed line-clamp-2">
                          {article.excerpt}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="w-full lg:w-72 flex-shrink-0 space-y-8">
              {/* Catégories */}
              <div className="bg-white rounded-2xl p-6 shadow-warm">
                <h3 className="font-display font-bold text-[#1A1A1A] text-lg mb-4 flex items-center gap-2">
                  <Tag size={18} className="text-[#C4622D]" />
                  Catégories
                </h3>
                <ul className="space-y-2">
                  {categories.map(cat => (
                    <li key={cat}>
                      <button className="w-full text-left text-sm text-[#4A3828] hover:text-[#C4622D] hover:pl-2 transition-all py-1 border-b border-[#F0E8DA] last:border-0">
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA encart */}
              <div className="bg-[#3C2415] rounded-2xl p-6 text-white relative overflow-hidden">
                <div className="absolute inset-0 pattern-zellige-or opacity-10 pointer-events-none" />
                <div className="relative">
                  <h3 className="font-display font-bold text-xl mb-3">
                    Estimation gratuite
                  </h3>
                  <p className="text-[#C4A882] text-sm mb-4 leading-relaxed">
                    Découvrez combien votre bien peut rapporter avec notre conciergerie.
                  </p>
                  <Link href="/contact" className="btn-or text-sm py-2.5 px-5 block text-center">
                    Je veux une estimation
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
