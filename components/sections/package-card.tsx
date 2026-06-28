import { Check, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/site";
import type { Package } from "@/lib/content";

export function PackageCard({ pkg, kind }: { pkg: Package; kind: string }) {
  return (
    <div
      className={cn(
        "relative flex h-full flex-col rounded-3xl border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card",
        pkg.featured
          ? "border-gold-400/70 shadow-card ring-1 ring-gold-400/40"
          : "border-border"
      )}
    >
      {pkg.featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-500 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-950 shadow-gold">
          Most Popular
        </span>
      )}
      <div className="flex flex-col gap-1">
        <h3 className="font-heading text-xl font-bold text-emerald-950">{pkg.name}</h3>
        <p className="text-sm text-muted-foreground">{pkg.tagline}</p>
      </div>

      <div className="mt-5 flex items-end gap-2">
        <span className="text-xs font-medium text-muted-foreground">from</span>
        <span className="font-heading text-3xl font-bold text-emerald-800">{pkg.price}</span>
      </div>
      <span className="mt-1 text-sm text-muted-foreground">{pkg.duration} · per person</span>

      <ul className="mt-6 flex flex-1 flex-col gap-3">
        {pkg.highlights.map((h) => (
          <li key={h} className="flex items-start gap-3 text-sm text-foreground/80">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
              <Check className="h-3.5 w-3.5" />
            </span>
            {h}
          </li>
        ))}
      </ul>

      <Button
        asChild
        className={cn(
          "mt-7 w-full cursor-pointer rounded-full",
          pkg.featured
            ? "bg-gold-500 text-emerald-950 shadow-gold hover:bg-gold-400"
            : "bg-emerald-700 text-white hover:bg-emerald-800"
        )}
      >
        <a
          href={whatsappLink(`Assalam-o-Alaikum! I'm interested in the "${pkg.name}" ${kind} package.`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle className="h-4 w-4" />
          Enquire about this package
        </a>
      </Button>
    </div>
  );
}
