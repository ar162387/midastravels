import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { ContactForm } from "@/components/sections/contact-form";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Midas Travel & Tours in Lahore, Pakistan. Enquire about Hajj, Umrah or international tour packages by phone, WhatsApp or email — we reply within hours.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Midas Travel & Tours",
    description: "Enquire about Hajj, Umrah and international tour packages. We reply within hours.",
    url: `${siteConfig.url}/contact`,
  },
};

const c = siteConfig.contact;
const mapQuery = encodeURIComponent(
  `${c.addressLine}, ${c.city}, ${c.country}`
);

const cards = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: c.whatsappDisplay,
    href: whatsappLink("Assalam-o-Alaikum! I'd like to enquire about your packages."),
    accent: "bg-[#25D366]",
    note: "Fastest response",
  },
  {
    icon: Phone,
    label: "Call us",
    value: c.phoneDisplay,
    href: `tel:${c.phoneHref}`,
    accent: "bg-emerald-700",
    note: c.hours,
  },
  {
    icon: Mail,
    label: "Email",
    value: c.email,
    href: `mailto:${c.email}`,
    accent: "bg-gold-500",
    note: "We reply within hours",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s plan your <span className="text-gradient-gold">next journey</span>
          </>
        }
        description="Whether it's the pilgrimage of a lifetime or a holiday abroad, our consultants are ready to help. Reach out and we'll respond quickly with honest, tailored advice."
        bgImage="/images/lahore.jpg"
        bgAlt="Badshahi Mosque, Lahore — our home city"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          {/* Contact details */}
          <div>
            <Reveal>
              <span className="eyebrow">
                <span className="h-px w-6 bg-gold-500" aria-hidden />
                Get in touch
              </span>
              <h2 className="mt-4 font-heading text-3xl font-bold text-emerald-950">
                We&apos;re here to help
              </h2>
              <p className="mt-3 text-muted-foreground">
                Choose whatever is easiest for you. Our team speaks Urdu, Punjabi and English.
              </p>
            </Reveal>

            <div className="mt-8 flex flex-col gap-4">
              {cards.map((card, i) => (
                <Reveal key={card.label} delay={i * 0.08}>
                  <a
                    href={card.href}
                    target={card.label === "WhatsApp" ? "_blank" : undefined}
                    rel={card.label === "WhatsApp" ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card"
                  >
                    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white ${card.accent}`}>
                      <card.icon className="h-6 w-6" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        {card.label}
                      </span>
                      <span className="block truncate font-heading text-lg font-semibold text-emerald-950">
                        {card.value}
                      </span>
                      <span className="block text-xs text-muted-foreground">{card.note}</span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <div className="mt-4 flex items-start gap-4 rounded-2xl border border-border bg-secondary/50 p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white">
                  <MapPin className="h-6 w-6" />
                </span>
                <div>
                  <span className="block text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Visit our office
                  </span>
                  <p className="mt-0.5 font-medium text-emerald-950">
                    {c.addressLine}, {c.city}, {c.country}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {c.hours}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-border bg-card p-7 shadow-card sm:p-9">
              <h2 className="font-heading text-2xl font-bold text-emerald-950">
                Send us an enquiry
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Fill in the form and we&apos;ll continue the conversation on WhatsApp.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="container-page pb-20">
        <Reveal className="overflow-hidden rounded-3xl border border-border shadow-card">
          <iframe
            title={`Map showing ${siteConfig.name} office location`}
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            width="100%"
            height="420"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block w-full grayscale-[0.2]"
          />
        </Reveal>
      </section>
    </>
  );
}
