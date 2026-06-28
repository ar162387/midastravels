import { Reveal } from "@/components/ui/reveal";
import { stats } from "@/lib/content";

export function StatsBand() {
  return (
    <section className="container-page -mt-10 sm:-mt-14">
      <Reveal className="relative z-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border shadow-card lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-card px-6 py-7 text-center">
            <div className="font-heading text-3xl font-bold text-emerald-800 sm:text-4xl">
              {s.value}
            </div>
            <div className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground sm:text-sm">
              {s.label}
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
