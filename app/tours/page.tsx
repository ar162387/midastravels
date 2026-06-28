import type { Metadata } from "next";
import { Clock, Sparkles, MapPin, MessageCircle, Check } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Figure } from "@/components/ui/figure";
import { Button } from "@/components/ui/button";
import { FaqSection } from "@/components/sections/faq";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd, serviceSchema } from "@/components/seo/json-ld";
import { destinations, type Destination, type Faq } from "@/lib/content";
import { siteConfig, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "International Tour Packages — Dubai, Thailand, Azerbaijan & Turkey",
  description:
    "Premium, halal-friendly international tour packages from Pakistan to Dubai, Thailand, Azerbaijan and Turkey. Family holidays, honeymoons and group tours with visa, flights and hotels handled by Midas Travel & Tours.",
  alternates: { canonical: "/tours" },
  openGraph: {
    title: "International Tour Packages from Pakistan | Midas Travel & Tours",
    description:
      "Curated tours to Dubai, Thailand, Azerbaijan & Turkey — visa, flights, hotels and itineraries fully arranged.",
    url: `${siteConfig.url}/tours`,
  },
};

const tourFaqs: Faq[] = [
  {
    q: "Do you handle visas for international tours?",
    a: "Yes. We manage the complete visa process for all our destinations, including documentation guidance, applications and appointment scheduling where required.",
  },
  {
    q: "Are your international tours halal-friendly?",
    a: "Absolutely. We prioritise halal dining options, prayer-time arrangements and family-friendly itineraries across every destination.",
  },
  {
    q: "Can you customise a tour for my family or group?",
    a: "Yes — every itinerary can be tailored to your dates, budget, group size and interests. Honeymoon, family and corporate group packages are all available.",
  },
  {
    q: "What is included in a typical tour package?",
    a: "Most packages include return flights, visa, hotel accommodation, airport transfers, guided sightseeing and selected meals. Your quote itemises everything clearly.",
  },
];

function DestinationDetail({ d, index }: { d: Destination; index: number }) {
  const flip = index % 2 === 1;
  return (
    <section id={d.id} className="container-page scroll-mt-28 py-14 sm:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className={cn(flip && "lg:order-2")}>
          <Figure
            src={d.image}
            alt={`${d.name}, ${d.country} — tour package from Pakistan`}
            gradient={d.theme}
            label={`${d.name}, ${d.country}`}
            className="aspect-[5/4] w-full shadow-card"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </Reveal>

        <Reveal delay={0.1} className={cn(flip && "lg:order-1")}>
          <span className="eyebrow">
            <MapPin className="h-3.5 w-3.5 text-gold-600" />
            {d.country}
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-emerald-950 sm:text-4xl">
            {d.name}
          </h2>
          <p className="mt-2 text-lg text-muted-foreground">{d.tagline}</p>

          <div className="mt-5 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-1.5 text-sm font-medium text-emerald-800">
              <Clock className="h-4 w-4" />
              {d.duration}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-3.5 py-1.5 text-sm font-semibold text-gold-800">
              <Sparkles className="h-4 w-4" />
              from {d.price} per person
            </span>
          </div>

          <div className="mt-7 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-emerald-900">
                Highlights
              </h3>
              <ul className="mt-3 space-y-2">
                {d.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-foreground/80">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-emerald-900">
                Sample experiences
              </h3>
              <ul className="mt-3 space-y-2">
                {d.experiences.map((e) => (
                  <li key={e} className="flex items-start gap-2.5 text-sm text-foreground/80">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Button
            asChild
            className="mt-8 cursor-pointer rounded-full bg-emerald-700 text-white hover:bg-emerald-800"
          >
            <a
              href={whatsappLink(`Assalam-o-Alaikum! I'd like a quote for a ${d.name} tour package.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" />
              Get a {d.name} quote
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

export default function ToursPage() {
  return (
    <>
      <PageHero
        eyebrow="International Tours"
        title={
          <>
            Discover the world, the <span className="text-gradient-gold">Midas</span> way
          </>
        }
        description="Beyond the pilgrimage, we craft unforgettable, halal-friendly holidays. Explore our most-loved destinations — each with flights, visa, hotels and guided experiences fully arranged."
        bgImage="/images/turkey.jpg"
        bgAlt="Hot-air balloons over Cappadocia, Türkiye"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "International Tours", path: "/tours" },
        ]}
      />

      <JsonLd
        data={serviceSchema({
          name: "International Tour Packages from Pakistan",
          description:
            "Curated international tour packages to Dubai, Thailand, Azerbaijan and Turkey including flights, visa, hotels and guided experiences.",
          path: "/tours",
          serviceType: "International tour package",
        })}
      />

      <div className="container-page pt-16">
        <SectionHeading
          eyebrow="Featured destinations"
          title="Four favourites, endless memories"
          description="Don't see your dream destination? We arrange tours across 30+ countries — just ask."
        />
      </div>

      <div className="divide-y divide-border/60">
        {destinations.map((d, i) => (
          <DestinationDetail key={d.id} d={d} index={i} />
        ))}
      </div>

      <FaqSection
        faqs={tourFaqs}
        eyebrow="Tours FAQ"
        title="Planning your trip"
        description="Visas, customisation and what's included — here's what travellers ask us most."
      />

      <CtaBand
        title="Where would you like to go?"
        description="Tell us your dream destination and dates. We'll build a tailored itinerary with transparent, all-inclusive pricing."
        whatsappMessage="Assalam-o-Alaikum! I'd like to plan an international tour."
      />
    </>
  );
}
