import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "./components/WhatsAppButton";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const SITE_NAME = "Riad Conciergerie";
const SITE_URL = "https://riad-conciergerie.ma";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Conciergerie Airbnb Marrakech & Essaouira`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Confiez votre appartement, riad ou villa à notre conciergerie professionnelle à Marrakech et Essaouira. Gestion complète Airbnb & Booking.com — check-in, ménage, optimisation des revenus.",
  keywords: [
    "conciergerie airbnb marrakech",
    "gestion locative marrakech",
    "conciergerie essaouira",
    "gestion appartement airbnb maroc",
    "conciergerie location courte durée maroc",
    "gestion riad airbnb marrakech",
    "conciergerie booking marrakech",
    "property management marrakech",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Conciergerie Airbnb Marrakech & Essaouira`,
    description:
      "Conciergerie premium pour la gestion de vos locations courte durée à Marrakech et Essaouira.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Riad Conciergerie Marrakech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Conciergerie Airbnb Marrakech & Essaouira`,
    description:
      "Conciergerie premium pour la gestion de vos locations courte durée à Marrakech et Essaouira.",
  },
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_NAME,
  description:
    "Conciergerie Airbnb premium à Marrakech et Essaouira — gestion locative complète.",
  url: SITE_URL,
  telephone: "+212600000000",
  email: "contact@riad-conciergerie.ma",
  priceRange: "€€",
  areaServed: ["Marrakech", "Essaouira"],
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Médina",
      addressLocality: "Marrakech",
      postalCode: "40000",
      addressCountry: "MA",
    },
  ],
  sameAs: [
    "https://www.instagram.com/riadconciergerie",
    "https://www.facebook.com/riadconciergerie",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${playfair.variable} ${dmSans.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-creme font-body">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
