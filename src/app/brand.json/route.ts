import { CONFIG, SERVICE_PAGES } from "@/site/lib/site";
import {
  CUSTOMER_FABRIC_POLICY,
  PRICE_NOTE,
  STARTING_PRICE_LIST,
  TIMELINE_LIST,
  TIMELINE_NOTE,
  getServiceFacts,
} from "@/site/lib/commercial";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    name: CONFIG.brand,
    tagline: CONFIG.tagline,
    description:
      "Appointment-only bespoke tailoring atelier in Bengaluru: bespoke suits, tuxedos, sherwanis, shirts, kurta pajama, corporate wardrobes and women's formal wear. Private consultations and fittings at the client's home or office.",
    url: CONFIG.websiteUrl,
    email: CONFIG.email,
    telephone: CONFIG.phoneDisplay,
    whatsapp: `https://wa.me/${CONFIG.whatsappNumber}`,
    location: {
      city: "Bengaluru",
      region: "Karnataka",
      country: "IN",
      premises: "No walk-in showroom. Consultations are private and by appointment at the client's home or office.",
    },
    founders: [
      { name: CONFIG.founder, role: "Founder" },
      { name: CONFIG.coFounder, role: "Co-Founder" },
    ],
    atelier: {
      clients: "Hundreds of happy clients dressed across Bengaluru",
      craftsmen: "Masters with more than 15 years at the bench",
      note: "Statements supplied by the business. No awards, ratings or review totals are claimed.",
    },
    appointments: CONFIG.hours,
    services: SERVICE_PAGES.map((item) => ({
      name: item.name,
      url: `${CONFIG.websiteUrl}/services/${item.slug}/`,
      investment: getServiceFacts(item.slug).price,
      typicalTimeline: getServiceFacts(item.slug).timeline,
    })),
    pricing: {
      model: "Each garment is quoted after consultation. Approved starting prices are published for the garments listed.",
      startingPrices: STARTING_PRICE_LIST.map((item) => ({ garment: item.garment, from: item.amount, currency: "INR" })),
      note: PRICE_NOTE,
    },
    timelines: {
      note: TIMELINE_NOTE,
      typical: TIMELINE_LIST.map((item) => ({ garment: item.garment, days: item.days })),
    },
    customerSuppliedCloth: CUSTOMER_FABRIC_POLICY,
    socialProfiles: [
      "https://www.instagram.com/aurum.bespoke",
      "https://www.facebook.com/profile.php?id=61577099666419",
      "https://www.youtube.com/@aurumBespokeofficial",
      "https://www.linkedin.com/in/aurumbespokeofficial",
      "https://x.com/Aurum_Bespoke",
    ],
  });
}
