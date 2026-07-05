// ============================================================
// site-config.ts — single source of truth for all copy + brand
// Cobalt Books — independent neighborhood bookstore
// ============================================================

export const siteConfig = {
  // -- Brand identity ---------------------------------------------
  company: {
    name: "Cobalt Books",
    tagline: "Books worth the detour",
    description:
      "Cobalt Books is an independent neighborhood bookstore — a warm, well-lit room full of new releases, secondhand finds, and staff picks chosen by people who actually read them.",
    email: "hello@cobaltbooks.com",
    phone: "(212) 555-0138",
    location: "128 Marlowe Street, Brooklyn, NY 11217",
  },

  brand: {
    primary: "#3B6FE0",
    accent: "#7FA8FF",
    bg: "#070B18",
  },

  typography: {
    display: "Space Grotesk",
    body: "Inter",
    mono: "IBM Plex Mono",
  },

  // -- SEO + meta + sitemap ---------------------------------------
  seo: {
    siteUrl: "https://cobaltbooks.com",
    locale: "en_US",
    htmlLang: "en",
    defaultTitle: "Cobalt Books — Books worth the detour",
    defaultDescription:
      "An independent neighborhood bookstore in Brooklyn. New releases, rare and secondhand books, author events, and a reading club — chosen and hosted by people who love books.",
    defaultOgImage: "https://cobaltbooks.com/og-default.png",
    twitterHandle: "@cobaltbooks",
    noindexPaths: ["/account", "/admin", "/auth", "/api"],
    googleSiteVerification: "",
    structuredData: {
      businessType: "BookStore",
      address: {
        streetAddress: "128 Marlowe Street",
        addressLocality: "Brooklyn",
        addressRegion: "NY",
        postalCode: "11217",
        addressCountry: "US",
      },
      hours: [
        { days: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "10:00", closes: "20:00" },
        { days: ["Friday", "Saturday"], opens: "10:00", closes: "22:00" },
        { days: ["Sunday"], opens: "11:00", closes: "18:00" },
      ],
      priceRange: "$$",
      geo: { latitude: 40.6829, longitude: -73.9772 },
      rating: null,
      starRating: null,
      amenities: [],
      cuisine: [],
    },
  },

  // -- Social profiles -------------------------------------------
  socials: {
    instagram: "https://instagram.com/cobaltbooks",
    twitter: "https://twitter.com/cobaltbooks",
    facebook: "https://facebook.com/cobaltbooks",
    linkedin: "",
    youtube: "",
    tiktok: "https://tiktok.com/@cobaltbooks",
    whatsapp: "",
  },

  // -- Hero ------------------------------------------------------
  hero: {
    h1: [
      { text: "A room full of", accent: false },
      { text: "good books", accent: true },
      { text: "and better company", accent: false },
    ],
  },

  tagline: "Books worth the detour",

  // -- Services (our shelves & programs) --------------------------
  servicesHeading: "What lives on our shelves",

  services: [
    {
      name: "New Arrivals",
      slug: "new-arrivals",
      description:
        "The freshest fiction, nonfiction, and poetry — restocked weekly and handpicked, never algorithm-fed. If it just came out and it's worth your time, it's on the front table.",
      highlights: [
        "Weekly restock of new releases",
        "Signed first editions when we can get them",
        "Preorders held at the counter, no shipping fees",
      ],
    },
    {
      name: "Used & Rare",
      slug: "used-rare",
      description:
        "A quiet back wall of secondhand paperbacks, out-of-print gems, and the occasional first edition. Trade in your old books for store credit — we're always buying.",
      highlights: [
        "Secondhand paperbacks from $4",
        "Rare and collectible first editions",
        "Buy, sell, and trade for store credit",
      ],
    },
    {
      name: "Staff Picks",
      slug: "staff-picks",
      description:
        "Every shelf-talker is handwritten by someone who finished the book and couldn't stop thinking about it. This is how we recommend — one reader to another.",
      highlights: [
        "Handwritten recommendations on every pick",
        "Monthly 'Cobalt Five' curated shortlist",
        "Ask any bookseller — they've read it",
      ],
    },
    {
      name: "Author Events",
      slug: "author-events",
      description:
        "Readings, launches, and in-conversation nights with writers you love and writers you're about to. Intimate rooms, real Q&A, signed copies, and usually wine.",
      highlights: [
        "Weekly readings and book launches",
        "Free to attend, seats first-come",
        "Signed copies available on the night",
      ],
    },
    {
      name: "Reading Club",
      slug: "reading-club",
      description:
        "One book a month, one long conversation, and a standing table at the back with good coffee. New members always welcome — no homework guilt, just show up.",
      highlights: [
        "Monthly pick with 15% member discount",
        "First-Thursday discussion nights",
        "Coffee and pastries on the house",
      ],
    },
  ] as Array<{
    name: string;
    slug: string;
    description: string;
    highlights?: string[];
  }>,

  // -- Rooms (n/a) -----------------------------------------------
  rooms: [] as Array<{
    slug: string;
    name: string;
    description: string;
    pricePerNight: number;
    currency: string;
    maxGuests: number;
    squareMeters?: number;
    image?: string;
    images?: string[];
    amenities?: string[];
  }>,

  // -- Locations (single location) -------------------------------
  locations: [] as Array<{
    slug: string;
    name: string;
    address: {
      streetAddress: string;
      city: string;
      region?: string;
      postalCode?: string;
      country: string;
    };
    phone?: string;
    email?: string;
    geo?: { latitude: number; longitude: number };
    hours?: Array<{ days: string[]; opens: string; closes: string }>;
    images?: string[];
    description?: string;
  }>,

  // -- Site-wide gallery (our space) -----------------------------
  gallery: [
    { src: "", alt: "Tall shelves along the main aisle of Cobalt Books" },
    { src: "", alt: "A stack of books and reading glasses on a wooden table" },
    { src: "", alt: "The reading corner armchair by the window" },
    { src: "", alt: "Coffee and a paperback on the café table" },
    { src: "", alt: "The storefront window lit up in the evening" },
    { src: "", alt: "Hands holding an open book near the poetry shelf" },
  ] as Array<{
    src: string;
    alt: string;
    caption?: string;
    width?: number;
    height?: number;
  }>,

  // -- Why us ----------------------------------------------------
  whyUs: {
    heading: "Why readers keep coming back",
    items: [
      { title: "Chosen by readers", description: "No bestseller autopilot. Every book on our tables earned its place because a bookseller loved it." },
      { title: "A place to linger", description: "Pull up the armchair, order a coffee, and stay. Nobody's rushing you out." },
      { title: "Rooted in the block", description: "We host the neighborhood's readings, clubs, and rainy-Sunday browsing — and we're not going anywhere." },
    ] as Array<{ title: string; description: string }>,
  },

  // -- Process (how we curate) -----------------------------------
  process: [
    { step: 1, title: "We read first", description: "Before a book hits the front table, one of us has finished it and made the case." },
    { step: 2, title: "We shelve with intent", description: "Sections are curated, not alphabetized into oblivion — every corner has a point of view." },
    { step: 3, title: "We hand-sell", description: "Tell us one book you loved and we'll find you three more. That's the whole job." },
  ] as Array<{ step: number; title: string; description: string }>,

  // -- About -----------------------------------------------------
  aboutHeading: "A bookstore, the old-fashioned way",
  aboutStory:
    "Cobalt Books opened on Marlowe Street because the neighborhood lost its last bookshop and nobody could stand it. We started with a few thousand titles, a secondhand espresso machine, and a stubborn belief that a good bookstore is a public good. Years later the shelves are deeper, the events calendar is fuller, and the armchair by the window has a permanent dent — but the idea hasn't changed. Come in, get lost for an hour, leave with something you didn't know you needed.",
  manifesto:
    "We believe a bookstore should feel like the smartest, kindest friend you have — the one who always knows exactly what you should read next.",
  values: [
    { title: "Curation over volume", description: "A tightly chosen shelf beats an endless catalog. We'd rather stock one great book than ten forgettable ones." },
    { title: "Independent and proud", description: "No chain, no head office, no quarterly mandate. Just booksellers answering to readers." },
    { title: "The store is a commons", description: "Free events, warm seats, and open doors. The shop belongs to the block as much as to us." },
  ] as Array<{ title: string; description: string }>,

  // -- Work (events & our space) ---------------------------------
  work: [] as Array<{ title: string; client: string; service: string; result: string }>,

  // -- Stats -----------------------------------------------------
  stats: [
    { value: "40k+", label: "Titles in store" },
    { value: "120+", label: "Events a year" },
    { value: "9", label: "Years on Marlowe St" },
    { value: "1", label: "Very well-worn armchair" },
  ] as Array<{ value: string; label: string }>,

  // -- Features --------------------------------------------------
  features: [] as Array<{ title: string; description: string }>,

  sectionThemeWord: "Read",

  narrative: [] as Array<{ speaker: string; text: string }>,

  mixedMedia: {
    skipSecondaryVideo: true as boolean,
    accentEyebrow: "",
    accentLine: "",
  },

  // -- CTA -------------------------------------------------------
  cta: {
    primary: "Plan your visit",
    secondary: "See what's on",
  },

  ctaBlock: {
    heading: "Come find your next book",
    description:
      "The door's open, the coffee's on, and the front table just got restocked. Stop by Marlowe Street or say hello — we'd love to point you to something good.",
  },

  trustBar: [
    "New Releases",
    "Used & Rare",
    "Author Events",
    "Reading Club",
    "Staff Picks",
  ] as string[],

  // -- Cinematic config ------------------------------------------
  scrollHero: {
    archetype: "E" as "A" | "B" | "C" | "D" | "E" | "F" | "G",
    styleId: "midnight-azure",
    assetMode: "live-generate" as "live-generate" | "prompt-only",
    imageUrl: "",
    scrollDistance: 2400,
  },

  headerVariant: "transparent-ghost" as const,
  footerVariant: "FT5" as const,

  motion: {
    scrollProgress: true as boolean,
    cursorFollower: false as boolean,
    intensity: "medium" as "low" | "medium" | "high",
  },
} as const;

export type SiteConfig = typeof siteConfig;
