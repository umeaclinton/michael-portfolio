export interface VideoProduction {
  id: string;
  title: string;
  client: string;
  format: string;
  duration: string;
  videoSrc?: string;
  posterSrc?: string;
  externalUrl?: string;
  externalLabel?: string;
  workflowSummary: string;
  topics: string[];
  aspect: "landscape" | "vertical";
  placeholderNote?: string;
}

export interface BrandColor {
  name: string;
  hex: string;
  meaning: string;
}

export interface BrandCaseStudy {
  id: string;
  name: string;
  industry: string;
  tagline: string;
  conceptStory: string;
  gridNotes: string[];
  colors: BrandColor[];
  applications: string[];
  boardImages: string[];
}

export interface MonochromeLogomark {
  id: string;
  name: string;
  category: string;
  imageSrc: string;
  lightBg?: boolean;
}

export interface SocialFlyer {
  id: string;
  title: string;
  client: string;
  category: string;
  imageSrc: string;
}

export const CREATIVE_INTRO = {
  eyebrow: "DESIGN, BRAND IDENTITY & AI VIDEO PRODUCTION",
  headline: "Visual storytelling, brand systems &",
  headlineAccent: "AI-native video.",
  description:
    "Beyond systems engineering, I direct end-to-end AI video pipelines for media brands, craft full brand identity systems from 80mm construction grids to real-world mockups, and design high-converting social media campaign graphics.",
  focusAreas: [
    "End-to-End AI Video Production",
    "Short-Form Video Editing (TikTok / Reels / Shorts)",
    "Brand Identity & Logo Systems",
    "Social Media Marketing Graphics",
  ],
  toolStack: [
    "CapCut",
    "Canva",
    "Figma",
    "Runway",
    "Kling",
    "Veo",
    "ElevenLabs",
  ],
  pipelineSteps: [
    {
      step: "01",
      title: "Scripting & Opening Hooks",
      detail:
        "Research-backed scripts and scroll-stopping 3-second hooks structured for TikTok, Instagram Reels, and YouTube retention.",
    },
    {
      step: "02",
      title: "AI Visuals & Voiceover",
      detail:
        "Scene-by-scene AI video generation in Runway, Kling, and Veo paired with expressive ElevenLabs narration.",
    },
    {
      step: "03",
      title: "CapCut Edit, Captions & Sound",
      detail:
        "Tight rhythmic cuts, dynamic animated subtitles, motion hooks, and layered sound design ready for multi-platform publishing.",
    },
  ],
};

export const VIDEO_PRODUCTIONS: VideoProduction[] = [
  {
    id: "bcc-long-01",
    title: 'BCC Long-Form YouTube Compilation: "24 Hidden Body Wonders"',
    client: "BCC (Health & Human-Body Science)",
    format: "YouTube Long-Form",
    duration: "14m 53s",
    videoSrc: "/videos/bcc-long-01.mp4",
    posterSrc: "/videos/posters/bcc-long-01.webp",
    workflowSummary:
      "Full 24-chapter human-body science compilation produced from script structure, AI scene generation, and voiceover through final CapCut assembly and pacing.",
    topics: ["24 Body Wonders", "YouTube", "AI Narration", "CapCut Assembly"],
    aspect: "landscape",
  },
  {
    id: "bcc-short-01",
    title: "BCC Short 01: Stent, Vocal Cords, Knee & Eye Lens",
    client: "BCC (TikTok / IG Reels / YT Shorts)",
    format: "Short-Form Multi-Topic",
    duration: "2m 07s",
    videoSrc: "/videos/bcc-short-01.mp4",
    posterSrc: "/videos/posters/bcc-short-01.webp",
    externalUrl: "https://www.tiktok.com/@bio.crystal.clear/video/7713595653665934613",
    externalLabel: "Watch on TikTok",
    workflowSummary:
      "Fast-paced medical explainer reel with visual anatomical hooks, AI voiceover, and dynamic word-by-word captions.",
    topics: ["Stent", "Vocal Cords", "Knee", "Eye Lens"],
    aspect: "vertical",
  },
  {
    id: "bcc-short-02",
    title: "BCC Short 02: Braces, Cochlear, Epidural & LASIK",
    client: "BCC (TikTok / IG Reels / YT Shorts)",
    format: "Short-Form Multi-Topic",
    duration: "2m 17s",
    videoSrc: "/videos/bcc-short-02.mp4",
    posterSrc: "/videos/posters/bcc-short-02.webp",
    externalUrl: "https://www.tiktok.com/@bio.crystal.clear/video/7714030007164620052",
    externalLabel: "Watch on TikTok",
    workflowSummary:
      "End-to-end AI medical visualization breaking down how braces, cochlear implants, epidurals, and LASIK work inside the body.",
    topics: ["Braces", "Cochlear", "Epidural", "LASIK"],
    aspect: "vertical",
  },
  {
    id: "bcc-short-03",
    title: "BCC Short 03: Root Canal, Implant, Pacemaker & Stitches",
    client: "BCC (TikTok / IG Reels / YT Shorts)",
    format: "Short-Form Multi-Topic",
    duration: "2m 30s",
    videoSrc: "/videos/bcc-short-03.mp4",
    posterSrc: "/videos/posters/bcc-short-03.webp",
    externalUrl: "https://www.tiktok.com/@bio.crystal.clear/video/7715113112432577800",
    externalLabel: "Watch on TikTok",
    workflowSummary:
      "High-retention explainer combining custom AI clinical visuals, pacing cuts, and sound cues across four procedures.",
    topics: ["Root Canal", "Implant", "Pacemaker", "Stitches"],
    aspect: "vertical",
  },
  {
    id: "bcc-short-04",
    title: "BCC Short 04: Hip, Sinus, Heart Valve & Glucose",
    client: "BCC (TikTok / IG Reels / YT Shorts)",
    format: "Short-Form Multi-Topic",
    duration: "2m 31s",
    videoSrc: "/videos/bcc-short-04.mp4",
    posterSrc: "/videos/posters/bcc-short-04.webp",
    externalUrl: "https://www.tiktok.com/@bio.crystal.clear/video/7715371229405924629",
    externalLabel: "Watch on TikTok",
    workflowSummary:
      "Visual science storytelling covering joint replacement, sinus mechanics, heart valves, and blood glucose regulation.",
    topics: ["Hip", "Sinus", "Heart Valve", "Glucose"],
    aspect: "vertical",
  },
  {
    id: "bcc-short-05",
    title: "BCC Short 05: How a Broken Bone Rebuilds Itself",
    client: "BCC (TikTok / IG Reels / YT Shorts)",
    format: "Short-Form Single Deep Dive",
    duration: "2m 26s",
    videoSrc: "/videos/bcc-short-05.mp4",
    posterSrc: "/videos/posters/bcc-short-05.webp",
    externalUrl: "https://www.tiktok.com/@bio.crystal.clear/video/7717297818225921301",
    externalLabel: "Watch on TikTok",
    workflowSummary:
      "Focused biological sequence showing bone fracture healing stages from hematoma to remodeling with synced narration.",
    topics: ["Bone Repair", "Anatomy", "AI Scene Gen", "Sound Design"],
    aspect: "vertical",
  },
  {
    id: "bcc-short-06",
    title: "BCC Short 06: 40C Fever",
    client: "BCC (TikTok / IG Reels / YT Shorts)",
    format: "Short-Form Single Deep Dive",
    duration: "2m 07s",
    videoSrc: "/videos/bcc-short-06.mp4",
    posterSrc: "/videos/posters/bcc-short-06.webp",
    externalUrl: "https://www.tiktok.com/@bio.crystal.clear/video/7718054859253173522",
    externalLabel: "Watch on TikTok",
    workflowSummary:
      "AI-visualized immune response breakdown explaining what happens inside the body when temperature spikes to 40C.",
    topics: ["40C Fever", "Immune Response", "AI Visuals", "Captions"],
    aspect: "vertical",
  },
  {
    id: "bcc-short-07",
    title: "BCC Short 07: Ice-Cold Plunge",
    client: "BCC (TikTok / IG Reels / YT Shorts)",
    format: "Short-Form Single Deep Dive",
    duration: "2m 11s",
    videoSrc: "/videos/bcc-short-07.mp4",
    posterSrc: "/videos/posters/bcc-short-07.webp",
    externalUrl: "https://www.tiktok.com/@bio.crystal.clear/video/7718324549137485077",
    externalLabel: "Watch on TikTok",
    workflowSummary:
      "Physiological deep dive into cold shock, vasoconstriction, and dopamine response during an ice-cold plunge.",
    topics: ["Cold Plunge", "Physiology", "ElevenLabs", "CapCut"],
    aspect: "vertical",
  },
  {
    id: "bcc-short-08",
    title: "BCC Short 08: Breath Hold",
    client: "BCC (TikTok / IG Reels / YT Shorts)",
    format: "Short-Form Single Deep Dive",
    duration: "2m 12s",
    videoSrc: "/videos/bcc-short-08.mp4",
    posterSrc: "/videos/posters/bcc-short-08.webp",
    externalUrl: "https://www.tiktok.com/@bio.crystal.clear/video/7720913903449935124",
    externalLabel: "Watch on TikTok",
    workflowSummary:
      "Second-by-second breakdown of oxygen depletion, CO2 buildup, and mammalian dive reflex when holding your breath.",
    topics: ["Breath Hold", "Respiratory", "AI Scene Gen", "Sound Design"],
    aspect: "vertical",
  },
  {
    id: "commercial-product-reels",
    title: "Commercial Product Reels: Kazak & Admos Place",
    client: "Kazak & Admos Place",
    format: "Commercial Promo Edits",
    duration: "0m 50s",
    videoSrc: "/videos/admos-place-reel.mp4",
    posterSrc: "/videos/posters/admos-place-reel.webp",
    workflowSummary:
      "Short-form commercial edits for Kazak and Admos Place featuring motion hooks, UI walkthrough pacing, click sound design, and subtitles built in CapCut.",
    topics: ["Admos Place", "Kazak", "Motion Hooks", "Product Demo"],
    aspect: "landscape",
  },
];

export const BRAND_CASE_STUDIES: BrandCaseStudy[] = [
  {
    id: "nexora",
    name: "Nexora",
    industry: "FinTech Brand",
    tagline: "Smart Banking. Limitless Possibilities.",
    conceptStory:
      "Built around trust, innovation, and forward movement. The geometric N monogram represents growth, connectivity, and seamless digital financial flow.",
    gridNotes: [
      "80mm x 80mm modular grid (4 x 20mm columns)",
      "Ascending line for financial growth",
      "Connecting diagonal for seamless transactions",
      "Stable base for institutional trust",
    ],
    colors: [
      { name: "Obsidian", hex: "#0A0B1D", meaning: "Authority, Security, Depth" },
      { name: "Electric Cobalt", hex: "#2563EB", meaning: "Trust, Technology, Confidence" },
      { name: "Luminous Cyan", hex: "#06B6D4", meaning: "Innovation, Clarity, Speed" },
      { name: "Platinum", hex: "#F8F9FA", meaning: "Clean, Minimal, Modern" },
    ],
    applications: ["Business Card", "Mobile App Icon", "Debit Card", "3D Signage"],
    boardImages: ["/images/creative/brand-nexora.webp"],
  },
  {
    id: "dev-oma",
    name: "Dev-Oma Media Concepts",
    industry: "Creative & Technology Agency",
    tagline: "Design. Develop. Brand. Grow.",
    conceptStory:
      "Combines the letters D and O into a unified circular symbol representing creativity, technical direction, and a client-centered agency approach.",
    gridNotes: [
      "80mm x 80mm modular construction grid",
      "Outer D form for DEV direction and stability",
      "Inner O circle for OMA and client focus",
      "Circular enclosure symbolizing complete creative solutions",
    ],
    colors: [
      { name: "Dark Red", hex: "#8B0000", meaning: "Passion, Energy, Strength" },
      { name: "White", hex: "#FFFFFF", meaning: "Purity, Simplicity, Balance" },
    ],
    applications: ["Business Cards", "Team ID Badge", "Branded Mug", "Wall Signage"],
    boardImages: ["/images/creative/brand-devoma.webp"],
  },
  {
    id: "umeafcn-hub",
    name: "UMEAFCN Hub",
    industry: "Career & Opportunities Platform",
    tagline: "Opportunities. Growth. Impact.",
    conceptStory:
      "Combines U and H with a global wireframe orb and rising pathway to connect individuals to jobs, internships, scholarships, and graduate programs.",
    gridNotes: [
      "80mm x 80mm proportional grid",
      "U-shape anchoring the UMEAFCN community",
      "H-shape representing connection to opportunities",
      "Rising pathway symbolizing career progression",
    ],
    colors: [
      { name: "Deep Navy", hex: "#111111", meaning: "Strength, Authority, Professionalism" },
      { name: "Lime Green", hex: "#9ACD32", meaning: "Growth, Freshness, Opportunities" },
      { name: "Mustard Gold", hex: "#B99625", meaning: "Excellence, Value, Success" },
      { name: "White", hex: "#FFFFFF", meaning: "Purity, Simplicity, Clarity" },
    ],
    applications: ["Business Cards", "Staff ID Badge", "Branded Mug", "Office Signage"],
    boardImages: ["/images/creative/brand-umeafcn.webp"],
  },
  {
    id: "masta-blendz",
    name: "Masta Blendz",
    industry: "Natural Beverage / Zobo Brand",
    tagline: "Eat Healthy, Drink Healthy.",
    conceptStory:
      "A vibrant natural beverage identity system pairing bespoke script lettering and leaf accents with a repeatable brand pattern across packaging and merch.",
    gridNotes: [
      "Custom script wordmark with natural leaf motif",
      "Interlocking geometric brand pattern system",
      "Packaging hierarchy for Zobo Drink bottle labels",
    ],
    colors: [
      { name: "Deep Maroon", hex: "#651525", meaning: "Natural Hibiscus, Richness" },
      { name: "Warm Cream", hex: "#F1D693", meaning: "Organic, Warmth" },
      { name: "Zobo Lime", hex: "#9BC034", meaning: "Freshness, Natural Ingredients" },
      { name: "Charcoal", hex: "#060000", meaning: "Contrast, Boldness" },
    ],
    applications: ["Caps", "T-Shirts", "Tote Bags", "Bottle Labels", "Stationery", "Billboard"],
    boardImages: [
      "/images/creative/brand-masta-blendz-1.webp",
      "/images/creative/brand-masta-blendz-2.webp",
    ],
  },
  {
    id: "trybecoin",
    name: "Trybecoin",
    industry: "Crypto Exchange Brand",
    tagline: "Knowledge, Tranquility, Security, Trust.",
    conceptStory:
      "A clean isometric cube-shield emblem paired with bold lowercase typography designed for high legibility across digital exchange interfaces and merchandise.",
    gridNotes: [
      "3D faceted cube emblem with vertical divider",
      "High-contrast monochrome and cyan lockups",
      "Scalable mark for app icons, apparel, and caps",
    ],
    colors: [
      { name: "Electric Cyan", hex: "#00A6DD", meaning: "Knowledge, Tranquility, Speed" },
      { name: "Pure White", hex: "#FFFFFF", meaning: "Clarity, Trust" },
      { name: "Solar Gold", hex: "#FFD000", meaning: "Value, Accent Energy" },
      { name: "Jet Black", hex: "#000000", meaning: "Security, Authority" },
    ],
    applications: ["Logo System", "Apparel", "Caps", "Campaign Visuals"],
    boardImages: ["/images/creative/brand-trybecoin.webp"],
  },
];

export const MONOCHROME_LOGOMARKS: MonochromeLogomark[] = [
  {
    id: "kugo-fits",
    name: "Kugo Fits",
    category: "Fashion Design Firm",
    imageSrc: "/images/creative/logo-kugo-fits.webp",
  },
  {
    id: "h-crypto",
    name: "H",
    category: "Crypto Exchange Firm",
    imageSrc: "/images/creative/logo-h-crypto.webp",
  },
  {
    id: "nimah-ray",
    name: "Nimah Ray",
    category: "Tailoring Business",
    imageSrc: "/images/creative/logo-nimah-ray.webp",
  },
  {
    id: "blue-lily",
    name: "Blue Lily",
    category: "NGO",
    imageSrc: "/images/creative/logo-blue-lily.webp",
  },
  {
    id: "alur-fashion",
    name: "Alur Fashion",
    category: "Fashion Store",
    imageSrc: "/images/creative/logo-alur-fashion.webp",
  },
  {
    id: "campus-express",
    name: "Campus Express",
    category: "Transport Service Company",
    imageSrc: "/images/creative/logo-campus-express.webp",
  },
  {
    id: "vitalix",
    name: "Vitalix",
    category: "Healthcare",
    imageSrc: "/images/creative/logo-vitalix.webp",
    lightBg: true,
  },
];

export const SOCIAL_FLYERS: SocialFlyer[] = [
  {
    id: "hcf-clinical-grid",
    title: "HCF Clinics - Holiday Urgent Care & Psychiatry",
    client: "Healthy Choice Family Clinic",
    category: "Healthcare / Campaign Flyer",
    imageSrc: "/images/creative/flyer-hcf-clinical-grid.webp",
  },
  {
    id: "hcf-bold-blue",
    title: "HCF Clinics - Mental Health Holiday Support",
    client: "Healthy Choice Family Clinic",
    category: "Healthcare / Campaign Flyer",
    imageSrc: "/images/creative/flyer-hcf-bold-blue.webp",
  },
  {
    id: "hcf-deep-navy",
    title: "HCF Clinics - Deep Navy Editorial",
    client: "Healthy Choice Family Clinic",
    category: "Healthcare / Campaign Flyer",
    imageSrc: "/images/creative/flyer-hcf-deep-navy.webp",
  },
  {
    id: "hcf-blue-gradient",
    title: "HCF Clinics - Blue Gradient Program",
    client: "Healthy Choice Family Clinic",
    category: "Healthcare / Campaign Flyer",
    imageSrc: "/images/creative/flyer-hcf-blue-gradient.webp",
  },
  {
    id: "hcf-warm-editorial",
    title: "HCF Clinics - Warm Editorial Appointment",
    client: "Healthy Choice Family Clinic",
    category: "Healthcare / Campaign Flyer",
    imageSrc: "/images/creative/flyer-hcf-warm-editorial.webp",
  },
  {
    id: "jonzing-boy",
    title: "The Jonzing Boy Podcast",
    client: "The Jonzing Boy",
    category: "Entertainment / Podcast",
    imageSrc: "/images/creative/flyer-jonzing-boy.webp",
  },
  {
    id: "hardex-oil",
    title: "Hardex Oil - Happy New Month",
    client: "Hardex",
    category: "Automotive / Product Promo",
    imageSrc: "/images/creative/flyer-hardex-oil.webp",
  },
  {
    id: "revive-argan",
    title: "Revive Argan Oil - Product Infographic",
    client: "Revive Haircare Products",
    category: "Beauty / Infographic",
    imageSrc: "/images/creative/flyer-revive-argan.webp",
  },
  {
    id: "dream-rich-hotel",
    title: "Dream & Rich Hotel & Suites - Grand Opening",
    client: "Dream & Rich Hotel & Suites",
    category: "Hospitality",
    imageSrc: "/images/creative/flyer-dream-rich-hotel.webp",
  },
  {
    id: "anfani",
    title: "Anfani Innovators Challenge",
    client: "Anfani Association",
    category: "Tech / Innovation Event",
    imageSrc: "/images/creative/flyer-anfani.webp",
  },
  {
    id: "legacies-exchange",
    title: "Legacies Exchange - New Year Campaign",
    client: "Legacies Exchange",
    category: "FinTech / Exchange",
    imageSrc: "/images/creative/flyer-legacies-exchange.webp",
  },
  {
    id: "christ-chapel",
    title: "Christ Chapel 70th Birthday Celebration",
    client: "Christ Chapel Church Worldwide",
    category: "Milestone Event",
    imageSrc: "/images/creative/flyer-christ-chapel-70.webp",
  },
  {
    id: "temitope-johnson",
    title: "Temitope Johnson Campaign",
    client: "Club & Society Representative",
    category: "Campaign Manifesto",
    imageSrc: "/images/creative/flyer-temitope.webp",
  },
  {
    id: "trybe-giftcard",
    title: "Trybe - Redeem Your Gift Card",
    client: "Trybecoin",
    category: "Crypto / Gift Card Promo",
    imageSrc: "/images/creative/flyer-trybe-giftcard.webp",
  },
];
