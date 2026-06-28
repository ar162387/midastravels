import type { Metadata } from "next";
import { FileCheck, PlaneTakeoff, HandHeart, Hotel, Bus, BookOpenCheck, UtensilsCrossed, Headset } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { PackageCard } from "@/components/sections/package-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Kaaba } from "@/components/ui/icon";
import { FaqSection } from "@/components/sections/faq";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd, serviceSchema } from "@/components/seo/json-ld";
import { hajjPackages, umrahPackages, hajjUmrahFaqs } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hajj & Umrah Packages from Pakistan",
  description:
    "Government-approved Hajj packages (Economy, Shifting & Premium) and year-round Umrah packages from Pakistan. Hotels near the Haram, experienced Muallim, visa & full logistics handled by Midas Travel & Tours.",
  alternates: { canonical: "/hajj-umrah" },
  openGraph: {
    title: "Hajj & Umrah Packages from Pakistan | Midas Travel & Tours",
    description:
      "Approved Hajj & Umrah packages with hotels near the Haram, guided rites and full logistics from Pakistan.",
    url: `${siteConfig.url}/hajj-umrah`,
  },
};

const steps = [
  { icon: BookOpenCheck, title: "Choose your package", text: "Tell us your dates, budget and preferences. We'll recommend the right Hajj or Umrah package." },
  { icon: FileCheck, title: "Book & submit documents", text: "Reserve with a deposit and share your passport, photos and vaccination records." },
  { icon: PlaneTakeoff, title: "Visa & travel prep", text: "We process your Saudi visa, ticketing and a full pre-departure briefing." },
  { icon: HandHeart, title: "Travel & worship", text: "Perform your rites with confidence, supported by our Muallim and on-ground team." },
];

const inclusions = [
  { icon: PlaneTakeoff, label: "Return airfare from Pakistan" },
  { icon: FileCheck, label: "Saudi visa processing" },
  { icon: Hotel, label: "Hotels near the Haramain" },
  { icon: Bus, label: "All ground transport" },
  { icon: Kaaba, label: "Guided ziyarat (Makkah & Madinah)" },
  { icon: UtensilsCrossed, label: "Meals (package dependent)" },
  { icon: BookOpenCheck, label: "Experienced Muallim & group leader" },
  { icon: Headset, label: "24/7 on-ground support" },
];

export default function HajjUmrahPage() {
  return (
    <>
      <PageHero
        eyebrow="Hajj & Umrah"
        title={
          <>
            Your sacred journey to the <span className="text-gradient-gold">House of Allah</span>
          </>
        }
        description="From the obligation of a lifetime to a blessed Umrah at any time of year — Midas arranges every detail with care, so you can focus entirely on your worship."
        bgImage="/images/kaaba.jpg"
        bgAlt="The Holy Kaaba at Masjid al-Haram, Makkah"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Hajj & Umrah", path: "/hajj-umrah" },
        ]}
      />

      <JsonLd
        data={[
          serviceSchema({
            name: "Hajj Packages from Pakistan",
            description:
              "Government-approved Hajj packages including airfare, visa, accommodation near the Haram, Mina & Arafat camps and guided rites.",
            path: "/hajj-umrah",
            serviceType: "Hajj pilgrimage package",
          }),
          serviceSchema({
            name: "Umrah Packages from Pakistan",
            description:
              "Year-round and Ramadan Umrah packages with visa, airfare, hotels near the Haram and guided ziyarat.",
            path: "/hajj-umrah",
            serviceType: "Umrah pilgrimage package",
          }),
        ]}
      />

      {/* HAJJ */}
      <section id="hajj" className="container-page scroll-mt-28 py-16 sm:py-24">
        <SectionHeading
          align="left"
          eyebrow="Hajj 2026"
          title="Hajj packages, thoughtfully arranged"
          description="Choose from three carefully designed tiers — each fully approved, fully guided, and transparently priced. Limited government quota; early booking is strongly advised."
        />
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {hajjPackages.map((pkg, i) => (
            <Reveal key={pkg.name} delay={i * 0.08} className="h-full">
              <PackageCard pkg={pkg} kind="Hajj" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="relative overflow-hidden bg-secondary/60 py-16 sm:py-24">
        <div className="pattern-arabesque absolute inset-0 opacity-40" aria-hidden />
        <div className="container-page relative">
          <SectionHeading
            eyebrow="How it works"
            title="Four simple steps to your pilgrimage"
            description="We handle the complexity so your journey is calm from the very first call."
          />
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <li className="relative h-full rounded-3xl border border-border bg-card p-7">
                  <span className="font-heading text-5xl font-bold text-gold-200">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-700 text-white">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-emerald-950">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* UMRAH */}
      <section id="umrah" className="container-page scroll-mt-28 py-16 sm:py-24">
        <SectionHeading
          align="left"
          eyebrow="Umrah — all year round"
          title="Umrah packages for every family & budget"
          description="Perform Umrah whenever your heart calls. From economical group trips to premium hotels facing the Haram and special Ramadan programmes."
        />
        <div className="mt-12 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {umrahPackages.map((pkg, i) => (
            <Reveal key={pkg.name} delay={i * 0.06} className="h-full">
              <PackageCard pkg={pkg} kind="Umrah" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* INCLUSIONS */}
      <section className="container-page py-8 sm:py-12">
        <Reveal className="overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="eyebrow">
                <span className="h-px w-6 bg-gold-500" aria-hidden />
                What&apos;s included
              </span>
              <h2 className="mt-4 font-heading text-3xl font-bold text-emerald-950">
                Everything taken care of
              </h2>
              <p className="mt-4 text-muted-foreground">
                Every package is all-inclusive by design. Exact inclusions vary by tier — your
                consultant will confirm the full details in writing before you book.
              </p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {inclusions.map((inc) => (
                <li key={inc.label} className="flex items-center gap-3 rounded-2xl bg-secondary/60 px-4 py-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-700 text-white">
                    <inc.icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium text-foreground/85">{inc.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <FaqSection
        faqs={hajjUmrahFaqs}
        eyebrow="Hajj & Umrah FAQ"
        title="Pilgrimage questions, answered"
        description="Clear guidance on documents, packages and Saudi requirements. Need something specific? Just ask."
      />

      <CtaBand
        title="Begin your blessed journey today"
        description="Speak to a dedicated Hajj & Umrah consultant for a free quote and honest, no-pressure advice."
        whatsappMessage="Assalam-o-Alaikum! I'd like information about your Hajj/Umrah packages."
      />
    </>
  );
}
