import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import FlavorsShowcase from "@/components/FlavorsShowcase";
import WhyUs from "@/components/WhyUs";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Helados Artesanales de La Palma | Inicio",
  description:
    "Helados Tazacorte, la heladería artesanal de referencia en La Palma, Islas Canarias. Más de 40 sabores únicos elaborados con ingredientes naturales y la esencia de la isla.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FlavorsShowcase />
      <WhyUs />
      <CTABanner />
    </>
  );
}
