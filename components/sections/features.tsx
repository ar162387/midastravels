import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { features } from "@/lib/content";

export function FeaturesSection() {
  return (
    <section className="relative overflow-hidden bg-secondary/60 py-16 sm:py-24">
      <div className="pattern-arabesque absolute inset-0 opacity-40" aria-hidden />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Why Midas"
          title="Travel with total peace of mind"
          description="Thousands of Pakistani families trust us with their most important journeys. Here's why."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal
              key={f.title}
              delay={(i % 3) * 0.08}
              className="group bg-card p-8 transition-colors duration-300 hover:bg-emerald-50/40"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition-colors group-hover:bg-emerald-700 group-hover:text-white">
                <Icon name={f.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-semibold text-emerald-950">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
