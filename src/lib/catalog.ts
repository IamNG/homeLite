import { cacheLife, cacheTag } from "next/cache";
import { google } from "googleapis";
import { fallbackCampaigns, fallbackCategories, fallbackProducts, fallbackSettings } from "@/data/catalog";
import type { Campaign, CatalogData, Category, FormMode, Product, SiteSettings } from "@/types/catalog";
import { imageSource } from "@/lib/site";

const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID;

function auth() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!email || !key) return null;
  return new google.auth.JWT({ email, key, scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly", "https://www.googleapis.com/auth/drive.readonly"] });
}

function records(values: unknown[][] | null | undefined) {
  if (!values?.length) return [];
  const [headers, ...rows] = values;
  return rows.map((row) => Object.fromEntries(headers.map((key, index) => [String(key), row[index] ?? ""])));
}

const list = (value: unknown) => String(value || "").split("|").map((item) => item.trim()).filter(Boolean);
const flag = (value: unknown) => value === true || ["true", "yes", "1"].includes(String(value).toLowerCase());
const order = (value: unknown, fallback = 999) => Number.isFinite(Number(value)) ? Number(value) : fallback;

export function parseProduct(row: Record<string, unknown>): Product | null {
  if (!flag(row.published) || !row.slug || !row.name || !row.category || !row.image) return null;
  const specs = list(row.specs).map((item) => {
    const [label, ...rest] = item.split("::");
    return { label: label?.trim(), value: rest.join("::").trim() };
  }).filter((item) => item.label && item.value);
  return {
    id: String(row.id || row.slug), slug: String(row.slug), name: String(row.name), category: String(row.category),
    categoryLabel: String(row.category_label || row.category), productType: String(row.product_type || "Product"),
    shortDescription: String(row.short_description || ""), description: String(row.description || ""),
    image: imageSource(String(row.image)), gallery: list(row.gallery).map(imageSource), colours: list(row.colours),
    features: list(row.features), specs, featured: flag(row.featured), published: true,
    displayOrder: order(row.display_order), sku: String(row.sku || row.id || row.slug), mpn: String(row.mpn || "") || undefined, gtin: String(row.gtin || "") || undefined, warranty: String(row.warranty || "") || undefined, seoTitle: String(row.seo_title || `${row.name} wholesale | Homelite`),
    seoDescription: String(row.seo_description || row.short_description || "Homelite wholesale product enquiry."),
  };
}

function parseCategory(row: Record<string, unknown>): Category | null {
  if (!flag(row.published) || !row.slug || !row.name) return null;
  return { slug:String(row.slug), name:String(row.name), eyebrow:String(row.eyebrow||""), description:String(row.description||""), image:imageSource(String(row.image||"/products/fan-placeholder.svg")), displayOrder:order(row.display_order), published:true };
}

function parseCampaign(row: Record<string, unknown>): Campaign | null {
  if (!flag(row.active) || !row.slug || !row.headline) return null;
  const modes: FormMode[] = ["wholesale-quote","product-enquiry","distributor","general"];
  const formMode = modes.includes(row.form_mode as FormMode) ? row.form_mode as FormMode : "wholesale-quote";
  return { slug:String(row.slug), eyebrow:String(row.eyebrow||""), headline:String(row.headline), supportingText:String(row.supporting_text||""), image:imageSource(String(row.image||"/products/pointer.webp")), category:String(row.category||"")||undefined, productSlugs:list(row.product_slugs), cta:String(row.cta||"Request wholesale quote"), formMode, thankYouMessage:String(row.thank_you_message||"Thank you. Our wholesale team will contact you."), active:true };
}

export async function getCatalog(): Promise<CatalogData> {
  "use cache";
  cacheTag("homelite-catalog");
  cacheLife({ stale: 300, revalidate: 300, expire: 86400 });
  const client = auth();
  if (!client || !SPREADSHEET_ID) return { products:fallbackProducts, categories:fallbackCategories, campaigns:fallbackCampaigns, settings:fallbackSettings, source:"local-fallback" };
  try {
    const sheets = google.sheets({ version:"v4", auth:client });
    const result = await sheets.spreadsheets.values.batchGet({ spreadsheetId:SPREADSHEET_ID, ranges:["Products!A:V","Categories!A:G","Campaigns!A:K","Settings!A:C"] });
    const [p,c,ca,s] = result.data.valueRanges ?? [];
    const products = records(p?.values).map(parseProduct).filter((item): item is Product => Boolean(item)).sort((a,b)=>a.displayOrder-b.displayOrder);
    const categories = records(c?.values).map(parseCategory).filter((item): item is Category => Boolean(item)).sort((a,b)=>a.displayOrder-b.displayOrder);
    const campaigns = records(ca?.values).map(parseCampaign).filter((item): item is Campaign => Boolean(item));
    const settings = { ...fallbackSettings } as Record<string,string>;
    for (const row of records(s?.values)) if (row.key && row.value) settings[String(row.key)] = String(row.value);
    return { products: products.length ? products : fallbackProducts, categories: categories.length ? categories : fallbackCategories, campaigns: campaigns.length ? campaigns : fallbackCampaigns, settings: settings as unknown as SiteSettings, source:"google-sheets" };
  } catch (error) {
    console.error("Catalogue refresh failed; serving bundled catalogue.", error);
    return { products:fallbackProducts, categories:fallbackCategories, campaigns:fallbackCampaigns, settings:fallbackSettings, source:"local-fallback" };
  }
}
