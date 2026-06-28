import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/home-hero";
import { StatsBand } from "@/components/sections/stats-band";
import { ServicesSection } from "@/components/sections/services";
import { FeaturesSection } from "@/components/sections/features";
import { DestinationsSection } from "@/components/sections/destinations";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { FaqSection } from "@/components/sections/faq";
import { CtaBand } from "@/components/sections/cta-band";
import { generalFaqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Hajj, Umrah & International Tours from Pakistan",
  description:
    "Midas Travel & Tours — Pakistan's trusted agency for government-approved Hajj & Umrah packages and premium tours to Dubai, Thailand, Azerbaijan & Turkey. IATA-certified, transparent pricing, 24/7 support.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <StatsBand />
      <ServicesSection />
      <FeaturesSection />
      <DestinationsSection />
      <TestimonialsSection />
      <FaqSection faqs={generalFaqs} />
      <CtaBand />
    </>
  );
}
