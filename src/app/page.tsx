import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/home/Hero";
import WhyUs from "./components/home/WhyUs";
import ServicesSection from "./components/home/ServicesSection";
import Cities from "./components/home/Cities";
import HowItWorks from "./components/home/HowItWorks";
import Testimonials from "./components/home/Testimonials";
import CTASection from "./components/home/CTASection";

export const metadata: Metadata = {
  title: "Conciergerie Airbnb Marrakech & Essaouira — Gestion Locative Premium",
  description:
    "Confiez votre appartement, riad ou villa à notre conciergerie professionnelle à Marrakech et Essaouira. Gestion complète Airbnb & Booking.com — check-in, ménage, optimisation des revenus.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhyUs />
        <ServicesSection />
        <Cities />
        <HowItWorks />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
