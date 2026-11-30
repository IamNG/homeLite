import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Consent } from "@/components/consent";
import { JsonLd } from "@/components/json-ld";
import { getCatalog } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site";
import "./globals.css";
import "./responsive-fixes.css";
import "./interactions.css";
import "./brand-audit.css";
import "./seo-growth.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Homelite | Wholesale Torches, Fans & Electrical Products", template: "%s | Homelite" },
  description: "Explore Homelite products manufactured by Speedex Batteries (India). Wholesale, dealer and distributor enquiries across India.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "Homelite", title: "Homelite Wholesale Product Catalogue", description: "Torches, fans, batteries and electrical products for wholesale channel partners.", images: [{ url: "/brand/homelite-torch-logo.png", width: 790, height: 250, alt: "Homelite Torch" }] },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION, other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined },
};

export const viewport: Viewport = { themeColor: "#062b49", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { settings } = await getCatalog();
  const socialProfiles = [settings.instagramUrl, settings.youtubeUrl, settings.linkedinUrl].filter(Boolean);
  const serviceAreas = settings.serviceAreas.split("|").map((area) => area.trim()).filter(Boolean);
  const organization = { "@type": "Organization", name: "Homelite", legalName: settings.manufacturerName, url: SITE_URL, email: settings.salesEmail, telephone: settings.whatsapp, address: { "@type": "PostalAddress", streetAddress: settings.address, addressCountry: "IN" }, sameAs: socialProfiles, ...(settings.establishedYear ? { foundingDate: settings.establishedYear } : {}), ...(serviceAreas.length ? { areaServed: serviceAreas.map((name) => ({ "@type": "AdministrativeArea", name })) } : {}) };
  return <html lang="en-IN"><body className={`${geist.variable} ${mono.variable}`}><Header /><main>{children}</main><Footer settings={settings} /><Consent /><Analytics /><SpeedInsights /><JsonLd data={{ "@context": "https://schema.org", "@graph": [organization, { "@type": "Brand", name: "Homelite", logo: `${SITE_URL}/brand/homelite-torch-logo.png`, manufacturer: { "@type": "Organization", name: settings.manufacturerName } }, { "@type": "WebSite", name: "Homelite Wholesale Catalogue", url: SITE_URL, inLanguage: "en-IN" }] }} /></body></html>;
}
