import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { articles } from "../page";
import { Clock, ArrowLeft, Tag } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return articles.map(a => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find(a => a.slug === slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
  };
}

const fullContent: Record<string, { intro: string; sections: { h2: string; body: string }[] }> = {
  "pourquoi-confier-riad-conciergerie-marrakech": {
    intro:
      "Posséder un riad à Marrakech est une chance extraordinaire. Ces joyaux de l'architecture marocaine attirent des voyageurs du monde entier, prêts à payer le prix fort pour une expérience authentique. Mais entre la magie du lieu et la réalité de la gestion quotidienne, il y a parfois un fossé que seule une conciergerie professionnelle peut combler.",
    sections: [
      {
        h2: "Le défi de la gestion quotidienne",
        body: "Répondre aux messages à 23h, organiser le ménage en urgence après un départ tardif, gérer une fuite d'eau le dimanche matin — la location courte durée est prenante. De nombreux propriétaires sous-estiment le temps et l'énergie nécessaires pour maintenir un niveau de service à la hauteur des attentes des voyageurs modernes.",
      },
      {
        h2: "Ce que vous perdez sans gestion professionnelle",
        body: "Sans optimisation des prix, vous laissez potentiellement 30 à 40% de vos revenus sur la table. Sans photos professionnelles, votre annonce est noyée parmi des milliers d'autres. Sans accueil chaleureux et personnel, vos avis stagnent en dessous de 4,5 étoiles. Chacun de ces points impacte directement votre résultat financier.",
      },
      {
        h2: "Les avantages d'une conciergerie locale",
        body: "Une conciergerie ancrée localement comme Riad Conciergerie connaît Marrakech dans ses moindres détails. Elle dispose d'un réseau d'artisans de confiance, d'équipes de ménage formées, et d'une compréhension fine de la saisonnalité locale. Résultat : votre bien est géré avec une efficacité et une qualité difficiles à atteindre seul depuis Paris, Lyon ou Casablanca.",
      },
      {
        h2: "Le retour sur investissement",
        body: "En moyenne, nos clients voient leurs revenus augmenter de 35 à 50% après nous avoir confié leur bien. La commission que nous prélevons est largement compensée par l'optimisation des prix, le taux d'occupation amélioré et la réduction des périodes creuses. Sans compter le gain de temps et la tranquillité d'esprit, qui n'ont pas de prix.",
      },
      {
        h2: "Comment choisir la bonne conciergerie ?",
        body: "Privilégiez une équipe locale (pas un opérateur national qui sous-traite tout), vérifiez les avis de leurs propriétaires clients, demandez un rapport mensuel type pour juger de la transparence, et assurez-vous qu'ils gèrent eux-mêmes le ménage et l'accueil — les sous-traitances en cascade nuisent à la qualité.",
      },
    ],
  },
  "essaouira-hotspot-location-saisonniere-maroc": {
    intro:
      "Pendant des années, Marrakech a concentré l'essentiel des investissements locatifs touristiques au Maroc. Mais depuis 2022, un changement silencieux s'opère sur la côte Atlantique. Essaouira, la cité des alizés classée au patrimoine UNESCO, est en train de devenir le marché le plus dynamique du pays pour la location saisonnière.",
    sections: [
      {
        h2: "Un tourisme en pleine explosion",
        body: "Les nuitées touristiques à Essaouira ont augmenté de 47% entre 2022 et 2024. Portée par une clientèle internationale (française, britannique, nordique) à la recherche d'authenticité et d'alternatives à Marrakech saturée, la ville attire désormais une clientèle premium avec un fort pouvoir d'achat.",
      },
      {
        h2: "Pourquoi Essaouira séduit les investisseurs",
        body: "Les prix d'achat restent significativement inférieurs à Marrakech pour des rendements locatifs comparables, voire supérieurs en haute saison. Une maison en médina à Essaouira peut s'acquérir entre 500 000 et 2 millions de dirhams et générer 60 000 à 180 000 dirhams de revenus locatifs annuels.",
      },
      {
        h2: "Le profil du voyageur Essaouira",
        body: "Le touriste d'Essaouira est différent de celui de Marrakech. Plus calme, plus culturel, souvent en quête d'authenticité et de ressourcement. Les séjours sont plus longs (5-7 nuits en moyenne vs 3-4 à Marrakech) et les avis sont généralement meilleurs car les attentes sont plus facilement satisfaites.",
      },
      {
        h2: "Les événements qui boostent la demande",
        body: "Le Festival Gnaoua et Musiques du Monde (juin) génère une semaine de demande exceptionnelle avec des tarifs multipliés par 3 ou 4. La saison du surf et du kitesurf (automne/hiver) attire une clientèle sportive et européenne. Le film festival international (printemps) complète une saisonnalité déjà bien équilibrée.",
      },
      {
        h2: "Nos recommandations pour investir",
        body: "Les meilleurs emplacements sont ceux dans la médina (à pied des remparts et de la mer), idéalement avec une terrasse ou une vue. Privilégiez les maisons avec un caractère architectural fort (murs bleus et blancs, fontaine traditionnelle) car elles se distinguent sur les plateformes. Comptez 6 à 9 mois de rénovation pour un bien acheté en état.",
      },
    ],
  },
  "optimiser-taux-occupation-airbnb-maroc": {
    intro:
      "Le taux d'occupation est l'indicateur clé de la performance d'un bien en location courte durée. En dessous de 65%, votre bien ne génère probablement pas son plein potentiel. Voici les stratégies concrètes que nous appliquons pour nos clients pour atteindre régulièrement 80-90% de taux d'occupation.",
    sections: [
      {
        h2: "La tarification dynamique : fondamental",
        body: "Le prix fixe est l'ennemi du taux d'occupation optimal. Une tarification dynamique ajuste vos prix en temps réel selon la demande, les événements locaux, les congés scolaires français et européens, et la concurrence. À Marrakech, les prix peuvent varier du simple au quadruple entre une semaine creuse de janvier et un week-end de la Fashion Week.",
      },
      {
        h2: "Des photos qui convertissent",
        body: "80% des voyageurs prennent leur décision de réservation sur la base des photos. Des photos professionnelles (lumière naturelle, cadrage soigné, mise en scène) peuvent augmenter votre taux de clics de 40% et votre taux de conversion de 25%. C'est l'investissement avec le meilleur ROI dans la gestion locative.",
      },
      {
        h2: "Le titre et la description",
        body: "Votre titre doit contenir les 3 éléments clés que recherchent les voyageurs : le type de bien, la localisation, et l'argument différenciant. « Riad authentique avec patio — Cœur Médina » performe bien mieux que « Beau logement Marrakech ». La description doit répondre aux questions avant qu'elles ne soient posées.",
      },
      {
        h2: "La gestion des avis",
        body: "Le score moyen est déterminant. En dessous de 4,7, vous perdez de la visibilité algorithmique sur Airbnb. Pour maintenir un score élevé : accueil irréprochable, logement exactement conforme aux photos, réponse rapide aux incidents, et surtout — demandez systématiquement un avis à vos voyageurs 24h après leur départ.",
      },
      {
        h2: "Multiplateforme : Airbnb + Booking.com",
        body: "Être présent sur Booking.com en plus d'Airbnb peut augmenter votre taux d'occupation de 15 à 25% supplémentaires. Les profils de voyageurs sont différents (Booking attire davantage d'Européens de l'Est, d'Asiatiques et de voyageurs d'affaires) et les périodes creuses ne se recoupent pas toujours.",
      },
    ],
  },
  "checkin-menage-communication-gestion-locative-reussie": {
    intro:
      "Dans la location courte durée, trois éléments opérationnels font toute la différence entre un bien médiocre et un Superhôte Airbnb apprécié. Le check-in, le ménage et la communication ne sont pas de simples tâches logistiques — ce sont des moments de vérité qui définissent l'expérience globale du voyageur.",
    sections: [
      {
        h2: "Le check-in : première impression, impression durable",
        body: "L'accueil est la première vraie interaction humaine entre le propriétaire (ou son représentant) et le voyageur. Un accueil chaleureux, personnalisé, avec un petit mot de bienvenue et quelques recommandations locales sincères peut à lui seul transformer un séjour correct en expérience mémorable. Nous formons nos équipes à l'art de l'accueil marocain : thé à la menthe, sourire et disponibilité.",
      },
      {
        h2: "Le ménage : la base non négociable",
        body: "La propreté est le facteur numéro 1 cité dans les avis négatifs. Une seule tache sur les draps, une odeur persistante, ou une salle de bain mal nettoyée peuvent ruiner une note de 5 étoiles. Notre protocole de nettoyage est calqué sur les standards hôteliers : liste de contrôle par pièce, rotation du linge à chaque séjour, vérification systématique avant l'arrivée des voyageurs.",
      },
      {
        h2: "La communication : rapidité et empathie",
        body: "Le temps de réponse moyen aux messages influence directement votre algorithme Airbnb. Un objectif de réponse sous 1 heure (idéalement sous 30 minutes) est indispensable. Les voyageurs marocains et étrangers apprécient une communication claire, chaleureuse et anticipatrice — répondre avant que la question ne soit posée est la marque d'un professionnel.",
      },
      {
        h2: "La checklist du parfait gestionnaire",
        body: "Confirmez la réservation immédiatement, envoyez les instructions d'arrivée 48h avant, accueillez le voyageur en personne (ou via vidéo si self check-in), vérifiez sa satisfaction à J+1, résolvez tout problème sous 4 heures, effectuez l'état des lieux de sortie, et demandez un avis dans les 24h suivant le départ.",
      },
    ],
  },
  "guide-proprietaire-fiscalite-location-saisonniere-maroc": {
    intro:
      "La location saisonnière est une activité économique encadrée par la loi au Maroc. Nombreux sont les propriétaires qui opèrent sans comprendre pleinement leurs obligations fiscales, s'exposant à des redressements futurs. Ce guide vous donne les fondamentaux pour être en règle tout en optimisant légalement votre situation.",
    sections: [
      {
        h2: "La taxe de séjour",
        body: "Depuis 2016, une taxe de séjour doit être collectée auprès des voyageurs et reversée aux autorités locales. Son montant varie selon la catégorie de l'hébergement (de 15 à 25 DH par nuit et par personne). Airbnb collecte automatiquement cette taxe dans certaines villes, mais Booking.com la laisse généralement à la charge du propriétaire.",
      },
      {
        h2: "L'imposition sur les revenus locatifs",
        body: "Les revenus de la location saisonnière sont imposables à l'IR (Impôt sur le Revenu) au Maroc. Le régime du revenu foncier s'applique avec un abattement de 40% sur les revenus bruts. Au-delà de 30 000 DH de revenus annuels, la déclaration devient obligatoire. Un expert-comptable peut vous aider à optimiser légalement via le régime réel si vos charges sont importantes.",
      },
      {
        h2: "La TVA et le statut professionnel",
        body: "Si vos revenus locatifs dépassent 500 000 DH par an, ou si vous gérez plusieurs biens dans un cadre professionnel, vous pouvez être assujetti à la TVA et devoir créer une structure juridique (SARL, auto-entrepreneur). La réglementation marocaine est en évolution : il est essentiel de se tenir informé des dernières modifications.",
      },
      {
        h2: "Les obligations déclaratives",
        body: "Vous devez déclarer vos revenus locatifs annuels avant le 1er mars de l'année suivante. Conservez tous vos justificatifs de charges (travaux, abonnements, commissions conciergerie) car ils sont déductibles. Une tenue de comptabilité rigoureuse, même simplifiée, est indispensable.",
      },
      {
        h2: "Nos conseils pratiques",
        body: "Ouvrez un compte bancaire dédié à votre activité locative pour séparer vos flux financiers. Demandez un reçu pour toutes vos dépenses. Faites appel à un expert-comptable spécialisé dans l'immobilier au Maroc — le coût de ce conseil est souvent déductible et se récupère largement en optimisation fiscale. Riad Conciergerie peut vous mettre en relation avec nos partenaires experts.",
      },
    ],
  },
};

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find(a => a.slug === slug);
  if (!article) notFound();

  const content = fullContent[slug];
  const related = articles.filter(a => a.slug !== slug).slice(0, 2);

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero article */}
        <div className="relative h-72 sm:h-[28rem] overflow-hidden">
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A00]/80 via-[#1A0A00]/40 to-transparent" />
          <div className="relative z-10 h-full flex flex-col justify-end max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
            <span className="inline-flex items-center gap-1.5 bg-[#C4622D] text-white text-xs font-bold px-3 py-1.5 rounded-full mb-4 w-fit">
              <Tag size={11} />
              {article.category}
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              {article.title}
            </h1>
            <div className="flex items-center gap-4 mt-4 text-[#C4A882] text-sm">
              <span className="flex items-center gap-1.5"><Clock size={14} /> {article.readTime} de lecture</span>
              <span>{article.date}</span>
            </div>
          </div>
        </div>

        {/* Contenu */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Corps de l'article */}
            <article className="flex-1 min-w-0">
              <Link href="/blog" className="inline-flex items-center gap-2 text-[#C4622D] text-sm font-medium mb-8 hover:gap-3 transition-all">
                <ArrowLeft size={16} /> Retour au blog
              </Link>

              {content ? (
                <div className="prose prose-lg max-w-none">
                  <p className="text-[#4A3828] text-lg leading-relaxed mb-8 font-medium">
                    {content.intro}
                  </p>
                  {content.sections.map(section => (
                    <div key={section.h2} className="mb-8">
                      <h2 className="font-display text-2xl font-bold text-[#1A1A1A] mb-4">
                        {section.h2}
                      </h2>
                      <p className="text-[#4A3828] leading-relaxed">{section.body}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[#4A3828] text-lg leading-relaxed">{article.excerpt}</p>
              )}

              {/* CTA article */}
              <div className="mt-12 bg-[#3C2415] rounded-3xl p-8 text-white text-center relative overflow-hidden">
                <div className="absolute inset-0 pattern-zellige-or opacity-10 pointer-events-none" />
                <div className="relative">
                  <h3 className="font-display text-2xl font-bold mb-3">
                    Prêt à confier votre bien ?
                  </h3>
                  <p className="text-[#C4A882] mb-5">
                    Estimation gratuite et sans engagement. Notre équipe vous répond sous 24h.
                  </p>
                  <Link href="/contact" className="btn-or">Demander mon estimation →</Link>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="w-full lg:w-72 flex-shrink-0 space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-warm">
                <h3 className="font-display font-bold text-[#1A1A1A] text-lg mb-4">
                  Articles connexes
                </h3>
                <div className="space-y-4">
                  {related.map(r => (
                    <Link key={r.slug} href={`/blog/${r.slug}`} className="flex gap-3 group">
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                        <Image src={r.image} alt={r.imageAlt} fill className="object-cover group-hover:scale-110 transition-transform" sizes="64px" />
                      </div>
                      <div>
                        <p className="text-xs text-[#8A7A6A] mb-1">{r.category}</p>
                        <p className="text-sm font-semibold text-[#1A1A1A] group-hover:text-[#C4622D] transition-colors leading-snug line-clamp-2">
                          {r.title}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="bg-[#FAF7F2] rounded-2xl p-6 border border-[#D4A843]/20">
                <h3 className="font-display font-bold text-[#1A1A1A] text-lg mb-3">
                  Estimation gratuite
                </h3>
                <p className="text-[#6B5A4E] text-sm mb-4">
                  Combien peut rapporter votre bien avec notre gestion ?
                </p>
                <Link href="/contact" className="btn-primary text-sm w-full justify-center">
                  Calculer mes revenus
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
