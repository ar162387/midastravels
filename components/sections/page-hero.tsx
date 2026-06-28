import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { JsonLd, breadcrumbSchema } from "@/components/seo/json-ld";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  bgImage,
  bgAlt = "",
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  breadcrumb: { name: string; path: string }[];
  bgImage?: string;
  bgAlt?: string;
}) {
  return (
    <section
      className={`relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-36 ${
        bgImage ? "bg-emerald-950" : "bg-mesh-emerald"
      }`}
    >
      <JsonLd data={breadcrumbSchema(breadcrumb)} />
      {bgImage && (
        <>
          <Image
            src={bgImage}
            alt={bgAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-950/85 to-emerald-900/70"
            aria-hidden
          />
        </>
      )}
      <div className="pattern-arabesque absolute inset-0 opacity-50" aria-hidden />
      <div
        className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold-500/20 blur-3xl"
        aria-hidden
      />
      <div className="container-page relative">
        <Reveal>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-emerald-50/70">
              {breadcrumb.map((b, i) => (
                <li key={b.path} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-emerald-50/40" />}
                  {i < breadcrumb.length - 1 ? (
                    <Link href={b.path} className="transition-colors hover:text-gold-300">
                      {b.name}
                    </Link>
                  ) : (
                    <span className="text-gold-300">{b.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </Reveal>
        <Reveal delay={0.08}>
          <span className="eyebrow mt-6 text-gold-300">
            <span className="h-px w-6 bg-gold-500" aria-hidden />
            {eyebrow}
          </span>
        </Reveal>
        <Reveal delay={0.14}>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-bold leading-[1.08] text-white text-balance sm:text-5xl lg:text-[3.5rem]">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-emerald-50/80">{description}</p>
        </Reveal>
      </div>
    </section>
  );
}
