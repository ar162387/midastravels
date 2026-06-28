import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig, whatsappLink } from "@/lib/site";

export function CtaBand({
  title = "Ready to begin your journey?",
  description = "Speak to a travel consultant today for a free, no-obligation quote tailored to your dates and budget.",
  whatsappMessage = "Assalam-o-Alaikum! I'd like a quote for one of your packages.",
}: {
  title?: string;
  description?: string;
  whatsappMessage?: string;
}) {
  return (
    <section className="container-page py-16 sm:py-20">
      <Reveal className="relative overflow-hidden rounded-3xl bg-mesh-emerald px-6 py-14 text-center sm:px-12 sm:py-20">
        <div className="pattern-arabesque absolute inset-0 opacity-50" aria-hidden />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="font-heading text-3xl font-bold text-white text-balance sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-emerald-50/80">{description}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="w-full cursor-pointer rounded-full bg-gold-500 text-emerald-950 shadow-gold hover:bg-gold-400 sm:w-auto"
            >
              <a href={whatsappLink(whatsappMessage)} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5" />
                Enquire on WhatsApp
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full cursor-pointer rounded-full border-white/30 bg-white/5 text-white hover:bg-white/15 hover:text-white sm:w-auto"
            >
              <a href={`tel:${siteConfig.contact.phoneHref}`}>
                <Phone className="h-5 w-5" />
                {siteConfig.contact.phoneDisplay}
              </a>
            </Button>
          </div>
          <p className="mt-6 text-sm text-emerald-50/60">
            Or{" "}
            <Link href="/contact" className="font-medium text-gold-300 underline-offset-4 hover:underline">
              send us an enquiry
            </Link>{" "}
            and we&apos;ll get back within hours.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
