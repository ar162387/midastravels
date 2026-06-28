import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { Figure } from "@/components/ui/figure";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { destinations as allDestinations, type Destination } from "@/lib/content";

export function DestinationCard({ d }: { d: Destination }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
      <div className="relative">
        <Figure
          src={d.image}
          alt={`${d.name}, ${d.country} — tour package`}
          gradient={d.theme}
          label={d.name}
          rounded="rounded-none"
          className="aspect-[4/3] w-full"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        />
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-emerald-800 shadow-sm backdrop-blur">
          from {d.price}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 text-gold-600" />
          {d.country}
        </div>
        <h3 className="mt-1 font-heading text-xl font-bold text-emerald-950">{d.tagline}</h3>
        <ul className="mt-4 flex flex-1 flex-col gap-2 text-sm text-foreground/75">
          {d.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4">
          <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            {d.duration}
          </span>
          <Link
            href={`/tours#${d.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 transition-colors hover:text-gold-600"
          >
            View details
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function DestinationsSection() {
  return (
    <section className="container-page py-16 sm:py-24">
      <SectionHeading
        eyebrow="International Tours"
        title="Beyond the pilgrimage — explore the world"
        description="Hand-crafted, halal-friendly holidays with the same care and trust you expect from Midas."
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {allDestinations.map((d, i) => (
          <Reveal key={d.id} delay={i * 0.08} className="h-full">
            <DestinationCard d={d} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
