/**
 * All marketing copy & package data for the site.
 * Edit freely — pages read from here so content stays in one place.
 * Prices are indicative "from" rates (PKR) — update to live pricing.
 */

export type Stat = { value: string; label: string };

export const stats: Stat[] = [
  { value: "15+", label: "Years of trusted service" },
  { value: "25,000+", label: "Pilgrims & travellers served" },
  { value: "30+", label: "Destinations worldwide" },
  { value: "4.9/5", label: "Average client rating" },
];

export type Feature = { icon: string; title: string; description: string };

export const features: Feature[] = [
  {
    icon: "ShieldCheck",
    title: "IATA Certified & Govt. Approved",
    description:
      "A fully licensed agency approved by the Ministry of Religious Affairs — your journey is in safe, accountable hands.",
  },
  {
    icon: "BadgeDollarSign",
    title: "Transparent, All-Inclusive Pricing",
    description:
      "No hidden charges. Flights, visa, hotels, transport and ziyarat are itemised clearly before you pay.",
  },
  {
    icon: "Users",
    title: "Experienced Muallim & Guides",
    description:
      "Knowledgeable religious guides accompany every Hajj & Umrah group to support your rites with confidence.",
  },
  {
    icon: "Hotel",
    title: "Premium Hotels Near the Haram",
    description:
      "Carefully selected accommodation within walking distance of Masjid al-Haram and Masjid an-Nabawi.",
  },
  {
    icon: "Headphones",
    title: "24/7 On-Ground Support",
    description:
      "Dedicated Pakistani staff on the ground in Saudi Arabia and at every destination, around the clock.",
  },
  {
    icon: "PlaneTakeoff",
    title: "Visa & Documentation Handled",
    description:
      "We manage your visa processing, documentation and air ticketing end-to-end so you can travel stress-free.",
  },
];

export type Service = {
  id: string;
  icon: string;
  title: string;
  blurb: string;
  href: string;
  theme: "emerald" | "gold" | "teal";
};

export const services: Service[] = [
  {
    id: "hajj",
    icon: "Kaaba",
    title: "Hajj Packages",
    blurb:
      "Complete, government-approved Hajj packages with guided rites, premium accommodation and full logistics from Pakistan.",
    href: "/hajj-umrah#hajj",
    theme: "emerald",
  },
  {
    id: "umrah",
    icon: "MoonStar",
    title: "Umrah Packages",
    blurb:
      "Year-round and Ramadan Umrah packages for individuals, families and groups — flexible durations and budgets.",
    href: "/hajj-umrah#umrah",
    theme: "gold",
  },
  {
    id: "tours",
    icon: "Globe2",
    title: "International Tours",
    blurb:
      "Curated holidays to Dubai, Thailand, Azerbaijan & Turkey — honeymoons, family trips and group getaways.",
    href: "/tours",
    theme: "teal",
  },
];

export type Package = {
  name: string;
  tagline: string;
  price: string;
  duration: string;
  highlights: string[];
  featured?: boolean;
};

export const hajjPackages: Package[] = [
  {
    name: "Economy Hajj",
    tagline: "Essential, fully-guided Hajj",
    price: "PKR 1,150,000",
    duration: "35–40 days",
    highlights: [
      "Return airfare from Pakistan",
      "Sharing rooms (4–5 bed) near Aziziyah",
      "Mina & Arafat tents (standard category)",
      "Guided rites with experienced Muallim",
      "Visa, transport & ziyarat included",
    ],
  },
  {
    name: "Standard Shifting",
    tagline: "Most popular balance of comfort & value",
    price: "PKR 1,650,000",
    duration: "28–32 days",
    featured: true,
    highlights: [
      "Return airfare + internal transport",
      "3–4 bed rooms, ~750m from Haram",
      "Upgraded Mina tents with cooling",
      "Buffet meals throughout the journey",
      "Madinah stay near Masjid an-Nabawi",
      "Full ziyarat in Makkah & Madinah",
    ],
  },
  {
    name: "Premium Non-Shifting",
    tagline: "5-star comfort, closest to the Haram",
    price: "PKR 2,750,000",
    duration: "21–25 days",
    highlights: [
      "Premium airline, preferred timings",
      "5-star hotels within 300m of Haram",
      "Double/triple rooms, full board",
      "VIP Mina & Arafat (Muaisem) camps",
      "Private guided ziyarat & transport",
      "Dedicated group leader & support desk",
    ],
  },
];

export const umrahPackages: Package[] = [
  {
    name: "Economy Umrah",
    tagline: "Affordable spiritual journey",
    price: "PKR 185,000",
    duration: "10–14 days",
    highlights: [
      "Return airfare + Umrah visa",
      "Sharing accommodation",
      "Makkah & Madinah stays",
      "Group transport & ziyarat",
    ],
  },
  {
    name: "Family Umrah",
    tagline: "Comfortable, family-friendly",
    price: "PKR 295,000",
    duration: "12–14 days",
    featured: true,
    highlights: [
      "Return airfare + Umrah visa",
      "4-star hotels near the Haramain",
      "Family/quad rooms with breakfast",
      "Private transport for the family",
      "Guided ziyarat in both cities",
    ],
  },
  {
    name: "Premium Umrah",
    tagline: "5-star, closest to the Haram",
    price: "PKR 450,000",
    duration: "7–10 days",
    highlights: [
      "Premium airline & visa",
      "5-star hotels facing the Haram",
      "Double rooms, full board",
      "Private guided ziyarat & transfers",
    ],
  },
  {
    name: "Ramadan Umrah",
    tagline: "Worship in the blessed nights",
    price: "PKR 520,000",
    duration: "10–15 days",
    highlights: [
      "Peak-season confirmed bookings",
      "Hotels close to the Haram for Taraweeh",
      "Suhoor & Iftar arrangements",
      "Laylatul Qadr itinerary support",
    ],
  },
];

export type Destination = {
  id: string;
  name: string;
  country: string;
  tagline: string;
  duration: string;
  price: string;
  theme: string; // tailwind gradient classes (placeholder fallback)
  image: string; // real photo in /public/images
  highlights: string[];
  experiences: string[];
};

export const destinations: Destination[] = [
  {
    id: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    tagline: "Luxury, skylines & desert magic",
    duration: "4–6 days",
    price: "PKR 165,000",
    theme: "from-amber-500 via-orange-500 to-rose-500",
    image: "/images/dubai.jpg",
    highlights: ["Burj Khalifa & Dubai Mall", "Desert safari with BBQ", "Marina dhow cruise", "Family theme parks"],
    experiences: [
      "At The Top, Burj Khalifa",
      "Evening desert safari",
      "Abu Dhabi & Grand Mosque day trip",
      "Dubai Frame & Old Dubai tour",
    ],
  },
  {
    id: "thailand",
    name: "Thailand",
    country: "Kingdom of Thailand",
    tagline: "Beaches, islands & vibrant cities",
    duration: "5–7 days",
    price: "PKR 195,000",
    theme: "from-emerald-500 via-teal-500 to-cyan-500",
    image: "/images/thailand.jpg",
    highlights: ["Bangkok city & temples", "Phuket & Phi Phi islands", "Pattaya beaches", "Halal-friendly dining"],
    experiences: [
      "Phi Phi island speedboat tour",
      "Bangkok floating markets",
      "Coral Island & water sports",
      "Grand Palace & Wat Arun",
    ],
  },
  {
    id: "azerbaijan",
    name: "Azerbaijan",
    country: "Land of Fire",
    tagline: "Baku's old charm & mountain air",
    duration: "5–6 days",
    price: "PKR 175,000",
    theme: "from-sky-500 via-blue-500 to-indigo-500",
    image: "/images/azerbaijan.jpg",
    highlights: ["Baku old city", "Gabala mountains", "Caspian seaside", "Affordable luxury"],
    experiences: [
      "Old City (Icherisheher) walk",
      "Gabala cable car & waterfalls",
      "Mud volcanoes & fire temple",
      "Caspian Sea boulevard evening",
    ],
  },
  {
    id: "turkey",
    name: "Turkey",
    country: "Türkiye",
    tagline: "Where East meets West",
    duration: "6–8 days",
    price: "PKR 235,000",
    theme: "from-red-500 via-rose-500 to-amber-500",
    image: "/images/turkey.jpg",
    highlights: ["Istanbul & Bosphorus", "Cappadocia balloons", "Blue Mosque & Hagia Sophia", "Halal cuisine"],
    experiences: [
      "Cappadocia hot-air balloon ride",
      "Bosphorus dinner cruise",
      "Blue Mosque & Topkapi Palace",
      "Pamukkale thermal terraces",
    ],
  },
];

export type Testimonial = {
  name: string;
  location: string;
  trip: string;
  quote: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Imran & Ayesha Khan",
    location: "Lahore",
    trip: "Premium Umrah 2025",
    quote:
      "From visa to ziyarat, everything was handled with such care. Our hotel was steps from the Haram and the Muallim guided us through every step. Truly a stress-free spiritual journey.",
    rating: 5,
  },
  {
    name: "Hajji Abdul Rehman",
    location: "Faisalabad",
    trip: "Standard Hajj 2024",
    quote:
      "After hearing horror stories from others, Midas restored my faith. The Mina arrangements, food and group leadership were excellent. May Allah reward this team.",
    rating: 5,
  },
  {
    name: "Sara Malik",
    location: "Karachi",
    trip: "Turkey Family Tour",
    quote:
      "The Cappadocia balloon ride was the highlight of our lives! Halal food everywhere, a wonderful guide, and zero hassle. We've already booked Dubai with them for next year.",
    rating: 5,
  },
  {
    name: "Bilal Ahmed",
    location: "Islamabad",
    trip: "Dubai Group Tour",
    quote:
      "Professional, responsive and genuinely caring. The itinerary was perfectly paced and the desert safari was unforgettable. Highly recommend Midas for international travel.",
    rating: 5,
  },
];

export type Faq = { q: string; a: string };

export const generalFaqs: Faq[] = [
  {
    q: "Is Midas Travel & Tours a government-approved Hajj & Umrah operator?",
    a: "Yes. We are an IATA-accredited agency and our Hajj operations are approved by the Ministry of Religious Affairs, Government of Pakistan. We operate fully within official quotas and regulations.",
  },
  {
    q: "Which cities in Pakistan do you operate from?",
    a: "We arrange departures from all major Pakistani cities including Lahore, Karachi, Islamabad, Faisalabad, Multan and Peshawar, subject to airline availability.",
  },
  {
    q: "Do your prices include everything, or are there hidden charges?",
    a: "Our packages are all-inclusive. Airfare, visa, hotels, ground transport and ziyarat are itemised in your quotation. Anything optional is clearly marked before you confirm.",
  },
  {
    q: "How do I book and what are the payment options?",
    a: "Simply contact us via WhatsApp, phone or the enquiry form. We'll share availability and a detailed quote. A deposit confirms your booking, with flexible instalment options available.",
  },
];

export const hajjUmrahFaqs: Faq[] = [
  {
    q: "What documents do I need for Hajj or Umrah?",
    a: "A passport valid for at least 6 months, recent photographs, vaccination certificates (including the required meningitis vaccine) and a completed application form. We guide you through every document.",
  },
  {
    q: "What is the difference between 'shifting' and 'non-shifting' Hajj packages?",
    a: "In shifting packages you move to closer accommodation during the peak Hajj days for better value. Non-shifting (premium) packages keep you in the same 5-star hotel near the Haram throughout, for maximum comfort.",
  },
  {
    q: "Can I perform Umrah at any time of year?",
    a: "Yes, Umrah can be performed throughout the year. Ramadan and school holidays are the busiest periods, so we recommend booking early to secure hotels close to the Haram.",
  },
  {
    q: "Are women required to travel with a Mahram?",
    a: "Saudi regulations on Mahram requirements change periodically. Our team advises you on the latest rules for your age group and package, and arranges group travel where suitable.",
  },
];
