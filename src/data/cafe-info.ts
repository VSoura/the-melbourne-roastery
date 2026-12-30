export const CAFE_INFO = {
  name: "The Melbourne Roastery",
  shortName: "Melbourne Roastery",
  tagline: "Mindful brewing, honest plates, and quiet daylight in Salt Lake.",
  founder: "Sreyoshi Pal",
  sisterBrand: "The Melbourne Café",
  sisterLocations: ["Jodhpur Park, South Kolkata", "DB Block, Sector 1, Salt Lake"],
  address: {
    line1: "AK-30, AK Block, Sector 2",
    line2: "Salt Lake (Bidhannagar), Kolkata",
    postal: "West Bengal 700091, India",
    full: "AK-30, AK Block, Sector 2, Salt Lake (Bidhannagar), Kolkata, West Bengal 700091, India",
    coordinatesLabel: "22.5907° N, 88.4266° E",
  },
  hours: {
    summary: "Daily · 9:00 AM – 11:00 PM",
    short: "9 AM – 11 PM",
    lastReservationTime: "22:00",
    schedule: [
      { day: "Monday – Sunday", time: "9:00 AM – 11:00 PM" },
    ],
    note: "Walk-ins are always welcome. Last table seating is at 10:00 PM.",
  },
  contact: {
    phoneDisplay: "+91 97487 70363",
    phoneHref: "tel:+919748770363",
    whatsappNumber: "919748770363",
    altPhoneDisplay: "+91 98300 40060",
    altPhoneSource: "Listed on The Kolkata Buzz directory",
    emailNotice: "Direct public email address is not listed online — use our inquiry form or phone/WhatsApp.",
  },
  links: {
    googleMapsShare: "https://share.google/mTpsSqMwcHZKZD477",
    googleMapsDirections:
      "https://www.google.com/maps/search/?api=1&query=The+Melbourne+Roastery+AK-30+Sector+2+Salt+Lake+Kolkata+700091",
    googleMapsEmbed:
      "https://www.google.com/maps?q=AK-30,+Sector+2,+Salt+Lake,+Kolkata,+West+Bengal+700091&output=embed",
    instagramFamily: "https://www.instagram.com/themelbournecafeindia/",
    instagramFamilyHandle: "@themelbournecafeindia",
    indulgeArticle:
      "https://www.indulgexpress.com/food/food-calcutta/2026/Jul/14/discover-how-this-newest-place-in-kolkata-combines-mindful-honest-brewing-with-childhood-nostalgia",
    districtListing:
      "https://www.district.in/dining/kolkata/the-melbourne-roastery-sector-2-salt-lake",
    swiggyDineout:
      "https://www.swiggy.com/restaurants/1451780/dineout",
  },
  ratings: [
    { source: "Google (via Swiggy Dineout)", score: "4.5", count: "163 ratings" },
    { source: "District", score: "4.4", count: "93 ratings · 4.8 Service" },
  ],
  costForTwo: "₹800 – ₹1,300 approx. for two",
  features: [
    "Pet-friendly space",
    "Manual V60 pour-over & cold brew bar",
    "In-house bakery & daily bread station",
    "Calm indoor seating with natural light",
    "All-day breakfast, bowls & continental plates",
    "Plant-milk options (oat, almond, soya)",
  ],
} as const;

export interface VerifiedReview {
  quote: string;
  author: string;
  platform: string;
  rating?: string;
  highlight: string;
}

export const VERIFIED_REVIEWS: VerifiedReview[] = [
  {
    quote:
      "Cool, calm and a place of tranquility blended with a lavish spread of bakery and aromatic beverages.",
    author: "Mrsverbivore",
    platform: "District Diner Review",
    rating: "5.0",
    highlight: "Tranquil vibe & bakery spread",
  },
  {
    quote:
      "The place is way too aesthetic. I absolutely fell in love with their butter croissant and cranberry cold brew. The pizza and the strawberry matcha were good as well — and this place is even pet friendly!",
    author: "San",
    platform: "District Diner Review",
    rating: "5.0",
    highlight: "Croissant, Cranberry Cold Brew & Pet Friendly",
  },
  {
    quote:
      "Stepping into the newly opened The Melbourne Roastery in Salt Lake makes you pause. Settling for a minimalist aesthetic, the café features stark white walls lined with warm wooden panels and furniture.",
    author: "Dharitri Ganguly",
    platform: "Indulge Express, July 2026",
    highlight: "Editorial Feature",
  },
  {
    quote:
      "Over the years, I realised that people weren’t just coming for the coffee. They were coming for a vibe — a chance to slow down, connect with their community, and disconnect from the noise outside.",
    author: "Sreyoshi Pal",
    platform: "Founder, quoted in Indulge Express",
    highlight: "Philosophy",
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CAFE_INFO.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
