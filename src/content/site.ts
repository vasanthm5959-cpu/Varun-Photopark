/**
 * PhotoPark: ALL site copy and owner-supplied facts live in this file.
 * Source of truth: docs/content.md.
 *
 * `{{LIKE_THIS}}` = unknown, to be supplied by the business owner. Components render
 * these as highlighted dashed placeholders. To fill one in, replace the string in
 * the `business` block (or the owner-fill lists further down) with the real value.
 * Never invent facts here.
 */
import type { IconName } from "@/components/Icon";

/* -------------------------------------------------------------------------- */
/* 1. OWNER-SUPPLIED FACTS: the one place to replace placeholders             */
/* -------------------------------------------------------------------------- */

export const business = {
  name: "PhotoPark",
  tagline: "Where your pixels become prints.",
  description:
    "PhotoPark is a professional photo and digital printing studio that turns your photographs and designs into beautifully finished physical products.",

  /** Public site address, used for metadata, sitemap and robots. */
  siteUrl: "https://www.photopark.online",

  city: "{{CITY}}",
  address: "{{ADDRESS}}",
  hours: "{{HOURS}}",

  phone: "+91 99447 78491", // display format
  phoneE164: "+919944778491", // for the tel: link
  whatsappDisplay: "+91 99447 78491",
  whatsappDigits: "919944778491", // digits only, for wa.me
  email: "photoparkmdu@gmail.com",

  /** Social links. Leave as "" to hide the icon; otherwise put the full https URL. */
  instagramUrl: "",
  facebookUrl: "",

  googleMapsUrl: "{{GOOGLE_MAPS_URL}}",
};

/** Contact links (static site: links only, no forms). Formats from docs/content.md. */
export const contactLinks = {
  whatsapp: `https://wa.me/${business.whatsappDigits}?text=Hi%20PhotoPark%2C%20I%27d%20like%20a%20quote%20for%20printing.`,
  phone: `tel:${business.phoneE164}`,
  email: `mailto:${business.email}?subject=Print%20quote%20request`,
};

/* -------------------------------------------------------------------------- */
/* 2. SITE-WIDE                                                               */
/* -------------------------------------------------------------------------- */

/** One press spec: a single `value`, or a list of `items` (optionally with colour swatches). */
export interface PressSpec {
  label: string;
  value: string;
  items?: { text: string; swatch?: string[] }[];
}

export interface NavItem {
  label: string;
  href: string;
}

/** Order matters: this drives the navbar and the footer quick links. */
export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "How It Works", href: "/how-it-works/" },
  { label: "Our Studio", href: "/studio/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export const cta = {
  primary: "Get a Quote",
  secondary: "View Gallery",
  whatsapp: "WhatsApp Us",
  call: "Call Us",
  email: "Email Us",
};

export const quoteModal = {
  title: "Request a Print Quote",
  body: "The quickest way to a quote is a message with a few details. Pick whichever suits you.",
  options: [
    { key: "whatsapp", label: "WhatsApp Us", detail: business.whatsappDisplay, icon: "chat" },
    { key: "email", label: "Email Us", detail: business.email, icon: "mail" },
    { key: "phone", label: "Call Us", detail: business.phone, icon: "call" },
  ] satisfies { key: keyof typeof contactLinks; label: string; detail: string; icon: IconName }[],
};

export const footer = {
  blurb:
    "Professional photo and digital printing, with colour you can trust and finishing you can feel.",
  linksHeading: "Quick links",
  contactHeading: "Contact",
  hoursHeading: "Hours",
  /** `{year}` is replaced with the build year. */
  legal: "© {year} PhotoPark. All rights reserved.",
};

/* -------------------------------------------------------------------------- */
/* 3. SERVICES (shared by Home bento and the /services page)                  */
/* -------------------------------------------------------------------------- */

export interface Service {
  id: string;
  icon: IconName;
  title: string;
  /** Short blurb for the Home bento card. */
  blurb: string;
  /** Long description for the /services row. */
  description: string;
  features: string[];
  /** Options chips (sizes / materials): placeholders until confirmed. */
  options: string[];
  /** Real photo for the /services row (4:3 works best). Falls back to `servicePlaceholderImage`. */
  image?: { src: string; width: number; height: number; alt: string };
}

export const servicePlaceholderImage = {
  src: "/images/placeholders/landscape.svg",
  width: 1200,
  height: 900,
};

export const services: Service[] = [
  {
    id: "photo-prints",
    icon: "prints",
    title: "Photo Prints",
    blurb:
      "Gallery-quality prints in the sizes and papers you choose. Colour-checked before they reach you.",
    description:
      "Rich, true-to-life prints for framing, gifting, or archiving. We check colour and detail so what you see on screen is what you hold.",
    features: [
      "Colour-checked before printing",
      "Choice of paper finishes",
      "Single prints or bulk orders",
    ],
    options: ["{{SIZES}}", "Gloss", "Matte", "Lustre", "{{CONFIRM}}"],
  },
  {
    id: "photo-books",
    icon: "book",
    title: "Photo Books & Albums",
    blurb: "Weddings, travel, family. Stories bound in pages that last.",
    description:
      "Your wedding, trip, or family milestones, laid out and bound into a keepsake. Great for photographers delivering finished albums to clients.",
    features: [
      "Flush, clean page layouts",
      "Premium covers and bindings {{CONFIRM}}",
      "Studio and photographer orders welcome",
    ],
    options: ["{{ALBUM_SIZES}}", "{{COVER_TYPES}}"],
  },
  {
    id: "cards-invitations",
    icon: "card",
    title: "Cards & Invitations",
    blurb:
      "Business cards, wedding and event invitations, greeting cards, with premium stocks and finishes.",
    description:
      "Business cards, wedding and event invitations, and greeting cards printed on quality stocks, with finishes that make them feel premium.",
    features: [
      "Short runs and large runs",
      "Choice of stocks and finishes {{CONFIRM}}",
      "Design help available",
    ],
    options: ["{{CARD_SIZES}}", "{{FINISHES}}"],
  },
  {
    id: "large-format",
    icon: "ratio",
    title: "Posters & Large Format",
    blurb: "Big, bold prints for walls, events, and displays.",
    description:
      "Statement prints for walls, shop fronts, events, and exhibitions. {{CONFIRM_IN_HOUSE_OR_OUTSOURCED}}",
    features: ["Sharp detail at viewing distance", "Custom sizes"],
    options: ["{{MAX_SIZE}}", "{{MATERIALS}}"],
  },
  {
    id: "canvas",
    icon: "frame",
    title: "Canvas & Wall Art",
    blurb: "Your favourite photographs, ready to hang.",
    description:
      "Turn a favourite photograph into wall art with a gallery-style finish. {{CONFIRM_IN_HOUSE_OR_OUTSOURCED}}",
    features: ["Stretched and ready to hang", "Colour-matched to your original"],
    options: ["{{CANVAS_SIZES}}"],
  },
  {
    id: "custom-products",
    icon: "gift",
    title: "Custom Printed Products",
    blurb: "Stationery, gifts, and branded pieces made to your design.",
    description:
      "Stationery, gift items, and branded pieces made to your design. {{CONFIRM_PRODUCT_LIST}}",
    features: ["One-offs or bulk", "Design assistance on request"],
    options: ["{{PRODUCT_LIST}}"],
  },
];

/* -------------------------------------------------------------------------- */
/* 4. HOME                                                                    */
/* -------------------------------------------------------------------------- */

export const home = {
  seo: {
    title: `PhotoPark | Professional Photo & Digital Printing in ${business.city}`,
    description:
      "Fine photo prints, albums, cards and custom printed products, produced on a professional digital press. Get a quote from PhotoPark today.",
  },
  hero: {
    eyebrow: "Photo & Digital Printing Studio",
    headline: "Your pixels, printed beautifully.",
    /** The part of the headline set in the italic serif accent. */
    headlineAccent: "beautifully.",
    subtext:
      "From a single treasured photograph to a full run of custom pieces, PhotoPark brings your digital files to life with rich colour, sharp detail, and finishing done right.",
    badges: ["Colour-calibrated", "Professional digital press", "Custom sizes and finishes"],
    /** Tilted print collage. Placeholder images until real photos arrive. */
    samples: [
      {
        image: "/images/placeholders/portrait.svg",
        width: 900,
        height: 1200,
        caption: "Photo Prints",
        dot: "bg-cyan",
        tilt: "-rotate-2",
        alt: "Placeholder for a photo print sample",
      },
      {
        image: "/images/placeholders/portrait.svg",
        width: 900,
        height: 1200,
        caption: "Posters & Large Format",
        dot: "bg-brand",
        tilt: "rotate-2 translate-y-6",
        alt: "Placeholder for a poster sample",
      },
      {
        image: "/images/placeholders/landscape.svg",
        width: 1200,
        height: 900,
        caption: "Photo Books & Albums",
        dot: "bg-paper-white",
        tilt: "rotate-1 -translate-y-2",
        alt: "Placeholder for an album sample",
      },
      {
        image: "/images/placeholders/square.svg",
        width: 1000,
        height: 1000,
        caption: "Canvas & Wall Art",
        dot: "bg-yellow",
        tilt: "-rotate-1 translate-y-3",
        alt: "Placeholder for a canvas sample",
      },
    ],
  },
  marquee: [
    "Photo Prints",
    "Photo Books & Albums",
    "Cards & Invitations",
    "Posters & Large Format",
    "Canvas",
    "Photo Frames",
    "Custom Products",
  ],
  /** Section heading for the bento. docs/content.md gives none, so this reuses the /services header. */
  servicesIntro: {
    eyebrow: "01 · Services",
    heading: "What we print.",
    headingAccent: "print.",
    body: "Whatever you've captured or created, we can put it on paper, and make it look its best.",
  },
  process: {
    eyebrow: "02 · How It Works",
    heading: "From pixels to print",
    headingAccent: "print",
    steps: [
      { title: "Send your file", body: "Share your photos or designs by WhatsApp or email." },
      {
        title: "We check and proof",
        body: "We review resolution and colour and confirm the details with you.",
      },
      { title: "We print", body: "Your job is produced on our professional digital press." },
      {
        title: "Finished and delivered",
        body: "Trimmed, finished, and ready for pickup or delivery.",
      },
    ],
  },
  technology: {
    eyebrow: "03 · Our Studio",
    headline: "Precision you can see.",
    headlineAccent: "see.",
    body: "Every PhotoPark job is produced on a professional digital press built for consistent colour, fine detail, and a wide range of papers and finishes.",
    linkLabel: "Explore Our Studio",
  },
  featuredGallery: {
    eyebrow: "04 · Gallery",
    heading: "Recent work",
    headingAccent: "work",
    subtext: "A small selection of what we've printed. {{REPLACE_WITH_REAL_PHOTOS}}",
    linkLabel: "See the full gallery",
    /** How many gallery items to show on Home. */
    count: 8,
  },
};

/**
 * Stats band: HIDDEN while this list is empty. When the owner has real numbers, add
 * e.g. `{ value: "12", label: "Years of experience" }`. Do not invent figures.
 * Suggested labels: Years of experience · Prints produced · Happy clients · Max print size
 */
export const stats: { value: string; label: string }[] = [];

/**
 * Testimonials: HIDDEN while this list is empty. Add real client quotes only.
 * (The section heading below is a neutral label of ours: confirm or change it.)
 */
export const testimonials: { quote: string; name: string; role: string }[] = [];
export const testimonialsHeading = { eyebrow: "05 · Clients", title: "Kind words.", accent: "words." };

/* -------------------------------------------------------------------------- */
/* 5. SERVICES PAGE                                                           */
/* -------------------------------------------------------------------------- */

export const servicesPage = {
  seo: {
    title: "Printing Services | PhotoPark",
    description:
      "Photo prints, albums, invitations, posters, canvas and custom printed products from PhotoPark.",
  },
  header: {
    /** Page name for the header's registration bar. */
    label: "Services",
    title: "What we print.",
    accent: "print.",
    subtitle:
      "Whatever you've captured or created, we can put it on paper, and make it look its best.",
  },
  rowCtaLabel: "Get a quote for this",
  optionsLabel: "Options",
  bottomCta: {
    body: "Not sure what you need? Tell us what you're planning and we'll suggest the best option.",
  },
};

/* -------------------------------------------------------------------------- */
/* 6. GALLERY                                                                 */
/* -------------------------------------------------------------------------- */

export const galleryCategories = [
  "Photo Prints",
  "Albums & Books",
  "Cards & Invitations",
  "Large Format",
  "Canvas",
  "Custom",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export interface GalleryItem {
  image: string;
  /** Aspect of the placeholder image, so the grid reserves space (no layout shift). */
  width: number;
  height: number;
  category: GalleryCategory;
  title: string;
  caption?: string;
}

/** Neutral placeholders until the owner supplies real photos (see public/images/placeholders). */
const placeholderImages = [
  { image: "/images/placeholders/portrait.svg", width: 900, height: 1200 },
  { image: "/images/placeholders/landscape.svg", width: 1200, height: 900 },
  { image: "/images/placeholders/square.svg", width: 1000, height: 1000 },
];

/** 16 slots, categories spread evenly. Replace `image`, `title`, `caption` per item. */
export const galleryItems: GalleryItem[] = Array.from({ length: 16 }, (_, i) => ({
  ...placeholderImages[i % placeholderImages.length],
  category: galleryCategories[i % galleryCategories.length],
  title: `Print sample ${String(i + 1).padStart(2, "0")}`,
}));

export const galleryPage = {
  seo: {
    title: "Print Gallery | PhotoPark",
    description:
      "Browse examples of photo prints, albums, canvas and custom printing by PhotoPark.",
  },
  header: { label: "Gallery", title: "Our work.", accent: "work.", subtitle: "A look at what comes off the press." },
  allLabel: "All",
  filterLabel: "Filter gallery by category",
  /** Lightbox controls (screen-reader labels). */
  lightbox: { close: "Close", previous: "Previous image", next: "Next image", open: "View larger" },
  closingLine: "Want to see something specific? Ask us for samples.",
};

/* -------------------------------------------------------------------------- */
/* 7. HOW IT WORKS                                                            */
/* -------------------------------------------------------------------------- */

export const howItWorksPage = {
  seo: {
    title: "How It Works | PhotoPark",
    description:
      "From sending your file to receiving your print: here's how PhotoPark works, plus a guide to preparing your files.",
  },
  header: {
    label: "How It Works",
    title: "Simple from start to finish.",
    accent: "finish.",
    subtitle: "Here's what happens after you get in touch.",
  },
  steps: [
    {
      title: "Tell us what you need",
      body: "Product, size, quantity, and when you need it.",
    },
    {
      title: "Send your files",
      body: "By WhatsApp or email. Not sure they're ready? We'll check them.",
    },
    {
      title: "Proof and approve",
      body: "We confirm the details, and a proof where it applies, before printing.",
    },
    { title: "Printing", body: "Produced on our professional digital press." },
    { title: "Finishing", body: "Trimming, binding, and any special finishes." },
    {
      title: "Pickup or delivery",
      body: "Ready when we agreed. {{DELIVERY_OPTIONS}}",
    },
  ],
  prepare: {
    heading: "Prepare your files.",
    accent: "files.",
    items: [
      { title: "Formats", body: "JPG, PNG, TIFF, or PDF. {{CONFIRM}}" },
      {
        title: "Resolution",
        body: "Aim for 300 DPI at the final print size. Larger prints can sometimes use less. Ask us.",
      },
      {
        title: "Colour",
        body: "Send in sRGB or Adobe RGB if you can. We'll handle conversion for print.",
      },
      {
        title: "Bleed and margins",
        body: "For designs that run to the edge, add about 3 mm of bleed and keep important text inside a safe margin. {{CONFIRM}}",
      },
    ],
    note: { title: "Not sure?", body: "Send what you have and we'll tell you honestly what will work." },
  },
  faq: {
    heading: "Good to know.",
    accent: "know.",
    items: [
      {
        question: "What file types do you accept?",
        answer: "JPG, PNG, TIFF, and PDF are all fine. {{CONFIRM}}",
      },
      {
        question: "How long does an order take?",
        answer:
          "It depends on the product and quantity. Tell us your deadline and we'll confirm what's possible. {{TURNAROUND}}",
      },
      { question: "Do you offer design help?", answer: "Yes, on request. {{CONFIRM}}" },
      {
        question: "Can I get a sample first?",
        answer: "Ask us, and we'll tell you what's available. {{CONFIRM}}",
      },
      { question: "Do you deliver?", answer: "{{DELIVERY_ANSWER}}" },
      { question: "Is there a minimum order?", answer: "{{MINIMUM_ORDER_ANSWER}}" },
      { question: "How do I pay?", answer: "{{PAYMENT_ANSWER}}" },
      {
        question: "My photo is low resolution. Can you still print it?",
        answer: "Often yes at a smaller size. Send it over and we'll advise.",
      },
    ],
  },
};

/* -------------------------------------------------------------------------- */
/* 8. OUR STUDIO                                                              */
/* -------------------------------------------------------------------------- */

export const studioPage = {
  seo: {
    title: "Our Studio & Technology | PhotoPark",
    description:
      "Inside PhotoPark: our professional digital press, colour-managed workflow, and quality checks.",
  },
  header: {
    label: "Our Studio",
    title: "Built for print quality.",
    accent: "quality.",
    subtitle: "The press, the process, and the people behind every print.",
  },
  heroStatement: "Great prints start with great equipment, and with people who check the details.",
  press: {
    heading: "The press",
    accent: "press",
    pressModel: "{{PRESS_MODEL}}",
    body: "Our production runs on a professional digital press ({{PRESS_MODEL}}), built for consistent colour, fine detail, and a wide range of media. It lets us produce everything from a single custom piece to a full run without compromising quality.",
    /** Real values only: replace each placeholder with a confirmed spec. */
    specs: [
      { label: "Max sheet size", value: "13 × 19 inches" },
      { label: "Print resolution", value: "1200 DPI" },
      {
        label: "Electro Ink",
        value: "",
        items: [
          { text: "CMYK", swatch: ["#00aeef", "#ec008c", "#ffd400", "#1a1a1a"] },
          { text: "Vivid Green", swatch: ["#00b140"] },
          { text: "Vivid Pink", swatch: ["#ff2d95"] },
          { text: "Light Cyan", swatch: ["#7fd8f6"] },
          { text: "Light Magenta", swatch: ["#f58ac4"] },
          { text: "Orange", swatch: ["#ff7a00"] },
          { text: "Violet", swatch: ["#7b3fe4"] },
        ],
      },
      {
        label: "Media range",
        value: "",
        items: [
          { text: "Non-Tearable Sheets" },
          { text: "Needle Point Print" },
          { text: "Any Substrate from 90 GSM to 400 GSM" },
        ],
      },
    ] as PressSpec[],
  },
  colour: {
    heading: "Colour-managed workflow",
    accent: "workflow",
    body: "We manage colour from file to finished print, so tones stay faithful and consistent from job to job.",
  },
  materials: {
    heading: "Materials & finishes",
    accent: "finishes",
    items: ["{{PAPERS}}", "{{STOCKS}}", "{{FINISHES}}"],
  },
  quality: {
    heading: "Quality control",
    accent: "control",
    checks: [
      { title: "File check", body: "Resolution and colour reviewed before printing." },
      { title: "Press check", body: "First output inspected against the proof." },
      { title: "Finish check", body: "Trimming, binding, and surface inspected." },
      { title: "Final check", body: "Counted, packed, and handed over carefully." },
    ],
  },
  behindTheScenes: {
    heading: "Behind the scenes",
    accent: "scenes",
    /** Placeholders until real photos arrive. */
    photos: [
      { image: "/images/placeholders/landscape.svg", alt: "Placeholder for a studio photo" },
      { image: "/images/placeholders/portrait.svg", alt: "Placeholder for a studio photo" },
      { image: "/images/placeholders/square.svg", alt: "Placeholder for a studio photo" },
      { image: "/images/placeholders/landscape.svg", alt: "Placeholder for a studio photo" },
    ],
  },
};

/** The press photo supplied by the owner. */
export const pressPhoto = {
  src: "/images/machine/press.jpg",
  width: 1278,
  height: 453,
  alt: "The studio's professional digital press, with feeder on the left and output stacker on the right",
};

/* -------------------------------------------------------------------------- */
/* 9. ABOUT                                                                   */
/* -------------------------------------------------------------------------- */

export const aboutPage = {
  seo: {
    title: "About PhotoPark | Photo & Digital Printing",
    description:
      "Learn about PhotoPark, our story, our values, and the team turning your files into prints.",
  },
  header: { label: "About", title: "Prints made with care.", accent: "care." },
  story:
    "PhotoPark exists because a photograph deserves better than a screen. We started with a simple idea: make professional-grade printing feel personal, whether the job is a single frame for a living room or a run of albums for a photographer's clients. {{OWNER_TO_ADD: founding year, founder story, local roots}}",
  mission: {
    heading: "Our mission",
    accent: "mission",
    body: "To turn digital memories and designs into physical products people are proud to hold, display, and share.",
  },
  values: [
    { title: "Quality first", body: "Colour, detail, and finish checked, every time." },
    {
      title: "Honest advice",
      body: "If a file won't print well, we'll tell you, and show you what will.",
    },
    {
      title: "Respect for your work",
      body: "Your photographs and designs are treated with care and kept private.",
    },
  ],
  /** Milestones: HIDDEN while empty. Add `{ year, title, body }` when the owner supplies them. */
  milestones: [] as { year: string; title: string; body: string }[],
  /** Team (up to 4): HIDDEN while empty. Add `{ name, role, photo }` (photo = path under /public). */
  team: [] as { name: string; role: string; photo: string }[],
  /** Section headings for the two hidden lists above. docs/content.md gives none: neutral labels of ours. */
  milestonesHeading: { title: "Our journey", accent: "journey" },
  teamHeading: { title: "The team", accent: "team" },
  /** Placeholder until a real studio photo is supplied. */
  storyImage: { src: "/images/placeholders/landscape.svg", alt: "Placeholder for a photo of the studio" },
};

/* -------------------------------------------------------------------------- */
/* 10. CONTACT                                                                */
/* -------------------------------------------------------------------------- */

export const contactPage = {
  seo: {
    title: "Contact PhotoPark | Get a Print Quote",
    description: "Get in touch with PhotoPark for a print quote. WhatsApp, call, or email us.",
  },
  header: {
    label: "Contact",
    title: "Let's print something.",
    accent: "something.",
    subtitle: "The quickest way to a quote is a message with a few details.",
  },
  cards: {
    whatsapp: { label: "WhatsApp", button: "Chat on WhatsApp" },
    phone: { label: "Phone", button: "Call Now" },
    email: { label: "Email", button: "Send an Email" },
    visit: { label: "Visit us" },
    hours: { label: "Hours" },
  },
  checklist: {
    heading: "What to include in your message",
    items: [
      "What you want printed (prints, album, cards, poster…)",
      "Size and quantity",
      "Paper or finish preference, if any",
      "Your deadline",
      "Your files, or a sample if they're large",
    ],
  },
  map: { linkLabel: "Open in Google Maps" },
};

/** 404 page. Not in docs/content.md: neutral wording of ours. */
export const notFoundPage = {
  title: "Page not found.",
  body: "That page doesn't exist, or it has moved. Head back to the home page and start again.",
  button: "Back to Home",
};

/* -------------------------------------------------------------------------- */
/* 11. SHARED CLOSING CTA BAND (appears at the bottom of most pages)          */
/* -------------------------------------------------------------------------- */

export const closingCta = {
  headline: "Have a photo worth printing?",
  headlineAccent: "printing?",
  body: "Tell us what you have in mind and we'll come back with options and a quote.",
};
