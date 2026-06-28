/**
 * Central business + SEO configuration for Midas Travel & Tours.
 * Edit these values to match the real agency details.
 */

export const siteConfig = {
  name: "Midas Travel & Tours",
  shortName: "Midas Travel",
  legalName: "Midas Travel & Tours (Pvt) Ltd.",
  tagline: "Sacred Journeys & World Adventures",
  description:
    "Pakistan's trusted travel partner for Hajj & Umrah packages and premium international tours to Dubai, Thailand, Azerbaijan and Turkey. IATA-certified, fully guided, with transparent pricing.",
  // Used for canonical URLs, sitemap and Open Graph. Update to the live domain.
  url: "https://www.midastravels.pk",
  locale: "en_PK",
  ogImage: "/og-image.png",

  contact: {
    phoneDisplay: "+92 42 111 234 567",
    phoneHref: "+924211123467",
    whatsappDisplay: "+92 300 123 4567",
    whatsappNumber: "923001234567", // digits only, country code, no +
    email: "info@midastravels.pk",
    addressLine: "1st Floor, Eden Tower, Main Boulevard, Gulberg III",
    city: "Lahore",
    region: "Punjab",
    postalCode: "54000",
    country: "Pakistan",
    countryCode: "PK",
    hours: "Mon – Sat, 10:00 AM – 8:00 PM (PKT)",
    geo: { lat: 31.5204, lng: 74.3587 },
  },

  socials: {
    facebook: "https://facebook.com/midastravels",
    instagram: "https://instagram.com/midastravels",
    youtube: "https://youtube.com/@midastravels",
  },

  credentials: {
    iata: "IATA Accredited Agent",
    morah: "Approved by Ministry of Religious Affairs",
    established: 2009,
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Hajj & Umrah", href: "/hajj-umrah" },
  { label: "International Tours", href: "/tours" },
  { label: "Contact", href: "/contact" },
] as const;

/** Pre-filled WhatsApp deep link. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${siteConfig.contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
