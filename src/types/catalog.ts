export type Spec = {
  label: string;
  value: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  categoryLabel: string;
  productType: string;
  shortDescription: string;
  description: string;
  image: string;
  gallery: string[];
  colours: string[];
  features: string[];
  specs: Spec[];
  featured: boolean;
  published: boolean;
  displayOrder: number;
  sku?: string;
  mpn?: string;
  gtin?: string;
  warranty?: string;
  seoTitle?: string;
  seoDescription?: string;
};

export type Category = {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  image: string;
  displayOrder: number;
  published: boolean;
};

export type FormMode =
  | "wholesale-quote"
  | "product-enquiry"
  | "distributor"
  | "general";

export type Campaign = {
  slug: string;
  headline: string;
  eyebrow: string;
  supportingText: string;
  image: string;
  category?: string;
  productSlugs: string[];
  cta: string;
  formMode: FormMode;
  thankYouMessage: string;
  active: boolean;
};

export type SiteSettings = {
  brandName: string;
  manufacturerName: string;
  salesEmail: string;
  notificationEmail: string;
  whatsapp: string;
  address: string;
  mapsUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  linkedinUrl: string;
  establishedYear: string;
  facilityDescription: string;
  certifications: string;
  serviceAreas: string;
  aiInfolabsUrl: string;
  mediaFolderUrl: string;
};

export type CatalogData = {
  products: Product[];
  categories: Category[];
  campaigns: Campaign[];
  settings: SiteSettings;
  source: "google-sheets" | "local-fallback";
};
