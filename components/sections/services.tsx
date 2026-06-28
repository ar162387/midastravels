import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/content";
import { cn } from "@/lib/utils";

const themeStyles: Record<string, { ring: string; iconBg: string; iconText: string }> = {
  emerald: { ring: "hover:border-emerald-300", iconBg: "bg-emerald-700", iconText: "text-white" },
  gold: { ring: "hover:border-gold-300", iconBg: "bg-gold-500", iconText: "text-emerald-950" },
  teal: { ring: "hover:border-teal-300", iconBg: "bg-teal-600", iconText: "text-white" },
};

export function ServicesSection() {
  return (
    <section className="container-page py-16 sm:py-24">
      <SectionHeading
        eyebrow="What we do"
        title="One trusted partner for every journey"
        description="From the sacred rites of Hajj and Umrah to unforgettable holidays abroad — we handle every detail."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {services.map((s, i) => {
          const t = themeStyles[s.theme];
          return (
            <Reveal key={s.id} delay={i * 0.1} className="h-full">
              <Link
                href={s.href}
                className={cn(
                  "group flex h-full flex-col rounded-3xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-card",
                  t.ring
                )}
              >
                <span className={cn("inline-flex h-14 w-14 items-center justify-center rounded-2xl", t.iconBg, t.iconText)}>
                  <Icon name={s.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-heading text-2xl font-bold text-emerald-950">{s.title}</h3>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {s.blurb}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
