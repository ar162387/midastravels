import Link from "next/link";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/ui/social-icons";
import { Logo } from "./logo";
import { NAV_LINKS, siteConfig, whatsappLink } from "@/lib/site";

const serviceLinks = [
  { label: "Hajj Packages", href: "/hajj-umrah#hajj" },
  { label: "Umrah Packages", href: "/hajj-umrah#umrah" },
  { label: "Dubai Tours", href: "/tours#dubai" },
  { label: "Thailand Tours", href: "/tours#thailand" },
  { label: "Azerbaijan Tours", href: "/tours#azerbaijan" },
  { label: "Turkey Tours", href: "/tours#turkey" },
];

export function SiteFooter() {
  const c = siteConfig.contact;
  return (
    <>
      <footer className="relative mt-24 overflow-hidden bg-emerald-950 text-emerald-50">
        <div className="pattern-arabesque absolute inset-0 opacity-60" aria-hidden />
        <div className="container-page relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-emerald-100/70">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 text-xs font-medium text-gold-300">
                {siteConfig.credentials.iata}
              </span>
              <span className="rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 text-xs font-medium text-gold-300">
                Since {siteConfig.credentials.established}
              </span>
            </div>
            <div className="mt-6 flex gap-3">
              <SocialLink href={siteConfig.socials.facebook} label="Facebook">
                <FacebookIcon className="h-4 w-4" />
              </SocialLink>
              <SocialLink href={siteConfig.socials.instagram} label="Instagram">
                <InstagramIcon className="h-4 w-4" />
              </SocialLink>
              <SocialLink href={siteConfig.socials.youtube} label="YouTube">
                <YoutubeIcon className="h-4 w-4" />
              </SocialLink>
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <h2 className="font-heading text-base font-semibold text-white">Explore</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-emerald-100/70 transition-colors hover:text-gold-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-heading text-base font-semibold text-white">Our Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-emerald-100/70 transition-colors hover:text-gold-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-heading text-base font-semibold text-white">Get in Touch</h2>
            <ul className="mt-4 space-y-3.5 text-sm text-emerald-100/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>
                  {c.addressLine}, {c.city}, {c.country}
                </span>
              </li>
              <li>
                <a href={`tel:${c.phoneHref}`} className="flex gap-3 transition-colors hover:text-gold-300">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  {c.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${c.email}`} className="flex gap-3 transition-colors hover:text-gold-300">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  {c.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>{c.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-emerald-100/60 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
            </p>
            <p>
              {siteConfig.tagline} · {siteConfig.credentials.morah}
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp action button */}
      <a
        href={whatsappLink("Assalam-o-Alaikum! I'd like to enquire about your packages.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-900/30 transition-transform duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-emerald-100/80 transition-colors hover:border-gold-400/50 hover:text-gold-300"
    >
      {children}
    </a>
  );
}
