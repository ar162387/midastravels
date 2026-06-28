import { Star, Quote } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/content";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={i < rating ? "h-4 w-4 fill-gold-500 text-gold-500" : "h-4 w-4 text-gold-200"}
          aria-hidden
        />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="container-page py-16 sm:py-24">
      <SectionHeading
        eyebrow="Testimonials"
        title="Loved by pilgrims & travellers"
        description="Real words from real clients who trusted us with their journeys."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={(i % 4) * 0.08} className="h-full">
            <figure className="flex h-full flex-col rounded-3xl border border-border bg-card p-7">
              <Quote className="h-8 w-8 text-gold-400" aria-hidden />
              <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-foreground/80">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-border/70 pt-5">
                <Stars rating={t.rating} />
                <div className="mt-3 font-heading font-semibold text-emerald-950">{t.name}</div>
                <div className="text-sm text-muted-foreground">
                  {t.location} · {t.trip}
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
