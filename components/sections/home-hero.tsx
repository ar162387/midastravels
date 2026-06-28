import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle, Star, ShieldCheck, PlaneTakeoff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Icon, Kaaba } from "@/components/ui/icon";
import { whatsappLink } from "@/lib/site";

const trust = [
  { icon: "ShieldCheck", label: "Govt. Approved" },
  { icon: "PlaneTakeoff", label: "IATA Certified" },
  { icon: "Users", label: "25,000+ Travellers" },
];

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-mesh-emerald pb-24 pt-28 sm:pb-28 sm:pt-32 lg:pt-40">
      <div className="pattern-arabesque absolute inset-0 opacity-50" aria-hidden />
      <div
        className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold-500/20 blur-3xl"
        aria-hidden
      />
      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy */}
        <div className="max-w-xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300 backdrop-blur">
              <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
              Pakistan&apos;s trusted travel partner since 2009
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.05] text-white text-balance sm:text-5xl lg:text-6xl">
              Sacred journeys &amp; <span className="text-gradient-gold">world adventures</span>,
              perfectly arranged.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-emerald-50/80">
              From government-approved Hajj &amp; Umrah packages to curated tours of Dubai, Thailand,
              Azerbaijan and Turkey — travel with comfort, clarity and complete peace of mind.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="cursor-pointer rounded-full bg-gold-500 text-emerald-950 shadow-gold hover:bg-gold-400"
              >
                <Link href="/hajj-umrah">
                  Explore Hajj &amp; Umrah
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="cursor-pointer rounded-full border-white/30 bg-white/5 text-white hover:bg-white/15 hover:text-white"
              >
                <a
                  href={whatsappLink("Assalam-o-Alaikum! I'd like to enquire about your packages.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.32}>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
              {trust.map((t) => (
                <li key={t.label} className="flex items-center gap-2 text-sm text-emerald-50/75">
                  <Icon name={t.icon} className="h-4 w-4 text-gold-400" />
                  {t.label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Visual */}
        <Reveal delay={0.2} className="relative hidden lg:block">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <div className="absolute inset-0 rotate-3 rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur" />
            <div className="absolute inset-0 -rotate-2 overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
              <Image
                src="/images/kaaba.jpg"
                alt="The Holy Kaaba at Masjid al-Haram, Makkah"
                fill
                priority
                sizes="(min-width: 1024px) 28rem, 100vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/55 to-emerald-900/20"
                aria-hidden
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 p-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-500/20 text-gold-300 ring-1 ring-gold-400/40 backdrop-blur">
                  <Kaaba className="h-8 w-8" />
                </span>
                <p className="font-heading text-2xl font-semibold text-white drop-shadow">
                  Labbaik Allahumma Labbaik
                </p>
                <p className="text-sm text-emerald-50/80">
                  Begin your blessed journey to the House of Allah with a team that treats your
                  pilgrimage as sacred.
                </p>
              </div>
            </div>
            {/* Floating accent cards */}
            <div className="absolute -left-6 top-10 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/90 px-4 py-3 shadow-xl backdrop-blur">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-white">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div className="text-left">
                <div className="text-xs text-muted-foreground">Approved by</div>
                <div className="text-sm font-semibold text-emerald-900">Min. of Religious Affairs</div>
              </div>
            </div>
            <div className="absolute -bottom-5 -right-4 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/90 px-4 py-3 shadow-xl backdrop-blur">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500 text-emerald-950">
                <PlaneTakeoff className="h-5 w-5" />
              </span>
              <div className="text-left">
                <div className="text-xs text-muted-foreground">Tours to</div>
                <div className="text-sm font-semibold text-emerald-900">Dubai · Thailand · Türkiye</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
