import type {
  Campaign,
  Category,
  Product,
  SiteSettings,
  Spec,
} from "@/types/catalog";

const ceilingFeatures = [
  "100% copper motor",
  "Double ball bearing",
  "High-speed 400 RPM",
  "High performance with 40% power saving",
  "ISI marked",
  "Made in India",
];

const utilityFanFeatures = [
  "3-speed rotary switch control",
  "Powerful motor",
  "Aerodynamically balanced",
  "Energy saver",
];

function product(
  input: Omit<
    Product,
    | "id"
    | "categoryLabel"
    | "gallery"
    | "published"
    | "seoTitle"
    | "seoDescription"
  > & { categoryLabel: string },
): Product {
  return {
    ...input,
    id: `HL-${String(input.displayOrder).padStart(3, "0")}`,
    sku: `HL-${String(input.displayOrder).padStart(3, "0")}`,
    gallery: [],
    published: true,
    seoTitle: `${input.name} wholesale | Homelite`,
    seoDescription: `${input.name} by Homelite for wholesale, dealer and distributor enquiries across India.`,
  };
}

function ceiling(
  name: string,
  slug: string,
  image: string,
  colours: string[],
  displayOrder: number,
  extra: Partial<Pick<Product, "features" | "specs" | "shortDescription" | "description" | "featured">> = {},
): Product {
  return product({
    slug,
    name,
    category: "ceiling-fans",
    categoryLabel: "Ceiling Fans",
    productType: "Ceiling Fan",
    shortDescription:
      extra.shortDescription ??
      "A high-speed ceiling fan designed for dependable wholesale supply.",
    description:
      extra.description ??
      `${name} combines Homelite's high-speed ceiling-fan platform with a distinct decorative finish for dealer and distributor portfolios.`,
    image: `/products/${image}`,
    colours,
    features: extra.features ?? ceilingFeatures,
    specs: extra.specs ?? [{ label: "Speed", value: "400 RPM" }],
    featured: extra.featured ?? false,
    displayOrder,
  });
}

function torch(
  name: string,
  slug: string,
  image: string,
  displayOrder: number,
  voltage: string,
  capacity: string,
  backup: string,
  features: string[],
  featured = false,
): Product {
  const specs: Spec[] = [
    { label: "Battery voltage", value: voltage },
    { label: "Battery capacity", value: capacity },
    { label: "Backup", value: backup },
  ];

  return product({
    slug,
    name,
    category: "rechargeable-torches",
    categoryLabel: "Rechargeable Torches",
    productType: "Rechargeable LED Torch",
    shortDescription:
      "Rechargeable lighting built for wholesale and rural distribution networks.",
    description: `${name} is a Homelite rechargeable torch configured for dependable everyday illumination and channel distribution.`,
    image: `/products/${image}`,
    colours: [],
    features,
    specs,
    featured,
    displayOrder,
  });
}

export const fallbackProducts: Product[] = [
  ceiling("Polo", "polo", "polo.webp", ["Smoke Brown", "Ivory"], 1, {
    featured: true,
    shortDescription: "Premium high-speed ceiling fan in classic channel-friendly finishes.",
  }),
  ceiling("Octave", "octave", "octave.webp", ["Brown", "Ivory"], 2),
  ceiling("Nexo", "nexo", "nexo.webp", ["Smoke Brown", "Ivory", "Blue"], 3),
  ceiling("Trio", "trio", "trio.webp", ["Smoke Brown", "Ivory"], 4),
  ceiling("Jazz", "jazz", "jazz.webp", ["Smoke Brown", "Blue"], 5),
  ceiling("Rider", "rider", "rider.webp", ["Smoke Brown", "Blue", "Ivory"], 6),
  ceiling("Fantom", "fantom", "fantom.webp", ["Smoke Brown", "Ivory"], 7),
  ceiling("Majestic", "majestic", "majestic.webp", ["Smoke Brown", "Ivory"], 8),
  ceiling("Brio", "brio", "brio.webp", ["Rusty Brown", "Grey"], 9),
  ceiling("Julio", "julio", "julio.webp", ["Rusty Brown"], 10, {
    featured: true,
    shortDescription: "Next-generation BLDC ceiling fan with remote control.",
    description:
      "Julio is Homelite's BLDC ceiling fan for distributors seeking a silent, energy-saving fan with remote operation.",
    features: [
      "Silent BLDC motor",
      "High air thrust",
      "Remote control",
      "65% energy saving",
      "ISI marked",
      "Made in India",
    ],
    specs: [
      { label: "Input voltage", value: "220V" },
      { label: "Power", value: "38W" },
      { label: "Speed", value: "350–380 RPM" },
      { label: "Power factor", value: "0.98" },
    ],
  }),
  product({
    slug: "kink",
    name: "Kink",
    category: "all-purpose-fans",
    categoryLabel: "All Purpose Fans",
    productType: "All Purpose Fan",
    shortDescription: "Compact high-performance fan for broad channel demand.",
    description:
      "Kink is a compact all-purpose Homelite fan designed for versatile dealer and distributor assortments.",
    image: "/products/kink.webp",
    colours: ["White / Aqua"],
    features: utilityFanFeatures,
    specs: [{ label: "Speed", value: "2300 RPM" }],
    featured: true,
    displayOrder: 11,
  }),
  product({
    slug: "zephyr",
    name: "Zephyr",
    category: "all-purpose-fans",
    categoryLabel: "All Purpose Fans",
    productType: "All Purpose Fan",
    shortDescription: "High-performance all-purpose fan for wholesale supply.",
    description:
      "Zephyr extends Homelite's high-performance all-purpose fan range for wholesale buyers.",
    image: "/products/fan-placeholder.svg",
    colours: [],
    features: utilityFanFeatures,
    specs: [{ label: "Speed", value: "2300 RPM" }],
    featured: false,
    displayOrder: 12,
  }),
  product({
    slug: "dream",
    name: "Dream",
    category: "all-purpose-fans",
    categoryLabel: "All Purpose Fans",
    productType: "All Purpose Fan",
    shortDescription: "Three-speed table fan with an energy-saving motor platform.",
    description:
      "Dream is a Homelite all-purpose fan created for practical everyday performance and distribution-ready supply.",
    image: "/products/dream.webp",
    colours: ["White / Blue"],
    features: utilityFanFeatures,
    specs: [{ label: "Speed", value: "2300 RPM" }],
    featured: false,
    displayOrder: 13,
  }),
  product({
    slug: "flora",
    name: "Flora",
    category: "dc-fans",
    categoryLabel: "DC Fans",
    productType: "DC Fan",
    shortDescription: "DC table fan with integrated emergency-light styling.",
    description:
      "Flora brings a practical DC fan format to Homelite's wholesale portfolio for markets that value backup-friendly appliances.",
    image: "/products/flora.webp",
    colours: ["White / Red"],
    features: ["3-speed rotary control", "Powerful motor", "Energy saver"],
    specs: [{ label: "Speed", value: "1300 RPM" }],
    featured: false,
    displayOrder: 14,
  }),
  product({
    slug: "blast",
    name: "Blast",
    category: "pedestal-fans",
    categoryLabel: "Pedestal Fans",
    productType: "Pedestal Fan",
    shortDescription: "16-inch pedestal fan with three-speed rotary control.",
    description:
      "Blast is Homelite's full-height pedestal fan for wholesale buyers serving homes, shops and workspaces.",
    image: "/products/blast.webp",
    colours: ["White / Brown"],
    features: utilityFanFeatures,
    specs: [
      { label: "Sweep", value: '16" (400 mm)' },
      { label: "Speed", value: "2300 RPM" },
    ],
    featured: true,
    displayOrder: 15,
  }),
  product({
    slug: "cooler-pump",
    name: "Cooler Pump",
    category: "cooler-pumps",
    categoryLabel: "Cooler Pumps",
    productType: "Cooler Pump",
    shortDescription: "Strong ABS cooler pump with an 1100 LPH flow rate.",
    description:
      "Homelite Cooler Pump is built as a compact wholesale component for air-cooler and appliance distribution channels.",
    image: "/products/cooler-pump.webp",
    colours: ["Black / White"],
    features: ["Fresh magnet", "Strong ABS body"],
    specs: [
      { label: "Maximum height", value: "1700 mm" },
      { label: "Flow rate", value: "1100 LPH" },
    ],
    featured: false,
    displayOrder: 16,
  }),
  torch("Fauzi", "fauzi", "fauzi.webp", 17, "4V", "7000 mAh", "8–9 hours", [
    "Side SMD light with high/low switch",
    "Laser LED reflector",
    "Mobile charging option",
  ], true),
  torch("Pointer", "pointer", "pointer.webp", 18, "6V", "5000 mAh", "5–6 hours", [
    "Side tube light",
    "Mobile charging option",
  ], true),
  torch("Bullet", "bullet", "bullet.webp", 19, "4V", "7000 mAh", "7–8 hours", [
    "Laser LED reflector",
    "COB side light",
    "Mobile charging option",
  ]),
  torch("Xtra Tej 1313", "xtra-tej-1313", "xtra-tej-1313.webp", 20, "4V", "6000 mAh", "7–8 hours", ["Side tube light"]),
  torch("Tej 35W", "tej-35w", "tej-35w.webp", 21, "4V", "6000 mAh", "7–8 hours", ["Back light"]),
  torch("Rocket", "rocket", "rocket.webp", 22, "4V", "4500 mAh", "6–7 hours", [
    "Side SMD light with high/low switch",
    "Laser LED reflector",
  ]),
  torch("Rudra", "rudra", "rudra.webp", 23, "4V", "4500 mAh", "6–7 hours", [
    "Laser LED reflector",
    "COB side light with high, low and blinking modes",
  ]),
  torch("Nano", "nano", "nano.webp", 24, "4V", "4500 mAh", "6–7 hours", [
    "Deep reflector",
    "COB side light",
  ]),
  torch("Bahubali", "bahubali", "bahubali.webp", 25, "4V", "4500 mAh", "6–7 hours", [
    "Laser LED reflector",
    "Side light",
  ]),
  torch("Alexa", "alexa", "alexa.webp", 26, "4V", "4500 mAh", "6–7 hours", ["Side light"]),
  torch("Rakshak", "rakshak", "rakshak.webp", 27, "4V", "4500 mAh", "6–7 hours", [
    "Deep reflector",
    "SMD side light",
  ]),
  torch("Premium Tarzan", "premium-tarzan", "premium-tarzan.webp", 28, "4V", "4500 mAh", "6–7 hours", ["Rechargeable high-power lighting"]),
  torch("Freedom Plus", "freedom-plus", "freedom-plus.webp", 29, "6V", "5000 mAh", "7–8 hours", [
    "Aluminium reflector",
    "SMD side light",
  ]),
  torch("Jumbo", "jumbo", "jumbo.webp", 30, "6V", "5000 mAh", "7–8 hours", [
    "Deep-focus aluminium reflector",
    "SMD side light",
  ]),
  torch("2222", "2222", "2222.webp", 31, "4V", "3000 mAh", "3–4 hours", [
    "Aluminium reflector",
    "SMD side light",
  ]),
  torch("No. 1", "no-1", "no-1.webp", 32, "4V", "3000 mAh", "3–4 hours", [
    "Aluminium reflector",
    "SMD side light",
  ]),
  torch("1214", "1214", "1214.webp", 33, "3.7V", "1200 mAh lithium", "3 hours", ["Back SMD light"]),
  torch("1025", "1025", "1025.webp", 34, "4V", "500 mAh", "2 hours", ["Side SMD light"]),
  torch("Mega Power", "mega-power", "mega-power.webp", 35, "4V", "5000 mAh", "5–6 hours", [
    "Deep-focus aluminium reflector",
    "SMD side light",
  ], true),
  ...[
    ["4V 4500 mAh High Power Battery", "battery-4v-4500", "battery-4v-4500.webp", "4V", "4500 mAh", false],
    ["4V 6000 mAh High Power Battery", "battery-4v-6000", "battery-4v-6000.webp", "4V", "6000 mAh", false],
    ["6V 5000 mAh High Power Battery", "battery-6v-5000", "battery-6v-5000.webp", "6V", "5000 mAh", false],
    ["12V 8000 mAh Lithium Battery", "battery-12v-8000", "battery-12v-8000.webp", "12V", "8000 mAh", true],
  ].map(([name, slug, image, voltage, capacity, featured], index) =>
    product({
      name: name as string,
      slug: slug as string,
      category: "batteries",
      categoryLabel: "Rechargeable Batteries",
      productType: "Rechargeable Battery",
      shortDescription: "Homelite power source for wholesale lighting supply.",
      description: `${name} for Homelite's wholesale lighting and battery distribution network.`,
      image: `/products/${image}`,
      colours: [],
      features: ["Rechargeable power source"],
      specs: [
        { label: "Voltage", value: voltage as string },
        { label: "Capacity", value: capacity as string },
      ],
      featured: featured as boolean,
      displayOrder: 36 + index,
    }),
  ),
];

export const fallbackCategories: Category[] = [
  {
    slug: "rechargeable-torches",
    name: "Rechargeable Torches",
    eyebrow: "Rural & general trade lighting",
    description:
      "High-capacity rechargeable torches with multiple reflector, side-light and charging configurations.",
    image: "/products/fauzi.webp",
    displayOrder: 1,
    published: true,
  },
  {
    slug: "ceiling-fans",
    name: "Ceiling Fans",
    eyebrow: "Decorative high-speed range",
    description:
      "Copper-motor ceiling fans spanning premium, decorative and BLDC channel requirements.",
    image: "/products/polo.webp",
    displayOrder: 2,
    published: true,
  },
  {
    slug: "all-purpose-fans",
    name: "All Purpose Fans",
    eyebrow: "Compact high-performance range",
    description:
      "Three-speed table and all-purpose fans for wide dealer and distributor demand.",
    image: "/products/kink.webp",
    displayOrder: 3,
    published: true,
  },
  {
    slug: "pedestal-fans",
    name: "Pedestal Fans",
    eyebrow: "Full-height air delivery",
    description: "Channel-ready pedestal fans for domestic and commercial demand.",
    image: "/products/blast.webp",
    displayOrder: 4,
    published: true,
  },
  {
    slug: "dc-fans",
    name: "DC Fans",
    eyebrow: "Backup-friendly cooling",
    description: "Practical DC fan formats for power-conscious markets.",
    image: "/products/flora.webp",
    displayOrder: 5,
    published: true,
  },
  {
    slug: "batteries",
    name: "Rechargeable Batteries",
    eyebrow: "Power for dependable lighting",
    description: "Rechargeable battery formats supporting Homelite's lighting ecosystem.",
    image: "/products/battery-12v-8000.webp",
    displayOrder: 6,
    published: true,
  },
  {
    slug: "cooler-pumps",
    name: "Cooler Pumps",
    eyebrow: "Compact appliance components",
    description: "ABS-body pumps for air-cooler and appliance distribution channels.",
    image: "/products/cooler-pump.webp",
    displayOrder: 7,
    published: true,
  },
];

export const fallbackCampaigns: Campaign[] = [
  {
    slug: "wholesale-partners",
    eyebrow: "For dealers, distributors & wholesalers",
    headline: "Build your market with the Homelite range.",
    supportingText:
      "Tell us your territory and product interest. Our wholesale team will review your requirement and respond with the next commercial steps.",
    image: "/products/pointer.webp",
    productSlugs: ["pointer", "polo", "julio", "blast"],
    cta: "Request wholesale quote",
    formMode: "wholesale-quote",
    thankYouMessage: "Your wholesale requirement has been shared with our sales team.",
    active: true,
  },
  {
    slug: "distributor-network",
    eyebrow: "Expand with Homelite",
    headline: "Bring a broad electrical range to your territory.",
    supportingText:
      "Apply to discuss distribution opportunities for Homelite torches, fans, batteries and appliance products.",
    image: "/products/polo.webp",
    productSlugs: ["fauzi", "mega-power", "polo", "kink"],
    cta: "Become a distributor",
    formMode: "distributor",
    thankYouMessage: "Your distributor application has been received for review.",
    active: true,
  },
];

export const fallbackSettings: SiteSettings = {
  brandName: "Homelite",
  manufacturerName: "Speedex Batteries (India)",
  salesEmail: "sales@thehomelite.com",
  notificationEmail: "sales@thehomelite.com",
  whatsapp: "+919313170171",
  address: "F-1685, DSIDC Industrial Area, Narela, Delhi 110040",
  mapsUrl: "https://maps.app.goo.gl/zvknpw7LRm9zt1VD7",
  instagramUrl: "https://www.instagram.com/homelite_india_",
  youtubeUrl: "",
  linkedinUrl: "",
  establishedYear: "",
  facilityDescription: "",
  certifications: "",
  serviceAreas: "",
  aiInfolabsUrl: "https://scalepoint.aiinfolabs.in",
  mediaFolderUrl:
    "https://drive.google.com/drive/folders/1YS0lldIhqI7vCYwX51XxpeoWNh2Z5fs4",
};
