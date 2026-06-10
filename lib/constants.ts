// ─────────────────────────────────────────────
//  SAHA COMPANY LIMITED — Site Constants
// ─────────────────────────────────────────────

// WhatsApp — messaging & ordering only
export const WHATSAPP_NUMBER  = "233554142252";
export const WHATSAPP_DISPLAY = "0554142252";
export const WHATSAPP_URL     = `https://wa.me/${WHATSAPP_NUMBER}`;
export const WHATSAPP_ORDER_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello SAHA! I'd like to place a delivery order. 🚚"
)}`;
export const WHATSAPP_CONTACT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello SAHA! I have a question about your services."
)}`;

// Phone — calls only
export const CALL_NUMBER  = "0505382724";
export const CALL_DISPLAY = "0505382724";
export const CALL_URL     = "tel:+233505382724";

export const COMPANY_NAME = "SAHA COMPANY LIMITED";
export const COMPANY_TAGLINE = "Convenient delivery for modern communities.";
export const COMPANY_LOCATION = "Tamale, Ghana";
export const COMPANY_EMAIL = "sahacompanylimited58@gmail.com";
export const COMPANY_EMAIL_URL = `mailto:${"sahacompanylimited58@gmail.com"}`;

export const NAV_LINKS = [
  { label: "Home",        href: "#home"        },
  { label: "About",       href: "#about"       },
  { label: "Services",    href: "#services"    },
  { label: "How It Works",href: "#how-it-works"},
  { label: "Why Us",      href: "#why-us"      },
  { label: "Contact",     href: "#contact"     },
] as const;

export const SERVICES = [
  {
    id: "water",
    title: "Water Delivery",
    description: "Fresh, clean sachet and bottle water delivered to your doorstep — fast and affordable.",
    icon: "Droplets",
    comingSoon: false,
  },
  {
    id: "food",
    title: "Food Delivery",
    description: "Hot meals from your favourite local restaurants delivered while still fresh.",
    icon: "Utensils",
    comingSoon: false,
  },
  {
    id: "grocery",
    title: "Grocery Delivery",
    description: "Your full grocery list sourced and delivered — so you never have to leave home.",
    icon: "ShoppingCart",
    comingSoon: true,
  },
  {
    id: "errands",
    title: "Household Errands",
    description: "Bill payments, pick-ups, drop-offs, and everyday tasks handled on your behalf.",
    icon: "Home",
    comingSoon: false,
  },
  {
    id: "vendor",
    title: "Vendor Logistics Support",
    description: "End-to-end logistics for small businesses — stock movement, last-mile, and more.",
    icon: "Truck",
    comingSoon: true,
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: "Send a Message",
    description: "Reach us instantly on WhatsApp with your delivery request.",
    icon: "MessageCircle",
  },
  {
    step: 2,
    title: "We Confirm & Dispatch",
    description: "Our team confirms your order and dispatches a rider within minutes.",
    icon: "CheckCircle",
  },
  {
    step: 3,
    title: "Track Your Rider",
    description: "Stay informed with real-time updates from your assigned rider. (Coming Phase 2)",
    icon: "MapPin",
  },
  {
    step: 4,
    title: "Delivered!",
    description: "Your order arrives safely and on time — every time.",
    icon: "PackageCheck",
  },
] as const;

export const WHY_CHOOSE_US = [
  { title: "Lightning Fast",       description: "Most deliveries completed within 45 minutes.",   icon: "Zap"          },
  { title: "Locally Trusted",      description: "Born and built right here in Tamale.",            icon: "Heart"        },
  { title: "Affordable Rates",     description: "Transparent, no-surprise pricing on every order.",icon: "Tag"          },
  { title: "Verified Riders",      description: "All riders are vetted, trained, and insured.",    icon: "ShieldCheck"  },
  { title: "WhatsApp Easy",        description: "Order in seconds — no app download needed.",      icon: "Smartphone"   },
  { title: "Always Available",     description: "Customer support available 7 days a week.",       icon: "Headphones"   },
] as const;

export const HERO_STATS = [
  { label: "Deliveries / Day", value: "200+",  icon: "Package"   },
  { label: "On-Time Rate",     value: "98%",   icon: "Clock"     },
  { label: "Zones Covered",    value: "5+",    icon: "MapPin"    },
  { label: "Happy Customers",  value: "1,000+",icon: "Star"      },
] as const;
