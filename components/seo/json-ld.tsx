import { siteConfig } from "@/lib/site";

/** Renders a JSON-LD <script> tag. Server component, no client JS. */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // Structured data is static, build-time generated.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Sitewide TravelAgency / LocalBusiness schema. */
export function organizationSchema() {
  const c = siteConfig.contact;
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/opengraph-image`,
    image: `${siteConfig.url}/opengraph-image`,
    telephone: c.phoneDisplay,
    email: c.email,
    foundingDate: String(siteConfig.credentials.established),
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: c.addressLine,
      addressLocality: c.city,
      addressRegion: c.region,
      postalCode: c.postalCode,
      addressCountry: c.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: c.geo.lat,
      longitude: c.geo.lng,
    },
    areaServed: { "@type": "Country", name: "Pakistan" },
    openingHours: "Mo-Sa 10:00-20:00",
    sameAs: Object.values(siteConfig.socials),
    knowsAbout: [
      "Hajj packages",
      "Umrah packages",
      "International tour packages",
      "Visa assistance",
      "Air ticketing",
    ],
  };
}

/** Website schema with search potential (helps sitelinks). */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    publisher: { "@id": `${siteConfig.url}/#organization` },
    inLanguage: "en-PK",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    url: `${siteConfig.url}${opts.path}`,
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: { "@type": "Country", name: "Pakistan" },
  };
}
