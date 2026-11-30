import type { Metadata } from "next";
import { GuideCards } from "@/components/guide-cards";
import { JsonLd } from "@/components/json-ld";
import { guides } from "@/data/guides";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wholesale Buying Guides & Product Resources",
  description: "B2B buying guides for Homelite rechargeable torches, fans, batteries and cooler pumps. Built for wholesalers, dealers and distributors across India.",
  alternates: { canonical: "/resources" },
  openGraph: { title: "Homelite B2B Product Resources", description: "Useful wholesale product guides for dealers and distributors." },
};

export default function ResourcesPage() {
  return <>
    <section className="page-hero resource-hero"><div className="container"><span className="eyebrow">Wholesale knowledge hub</span><h1>Useful product guidance for the channel.</h1><p>Practical resources for wholesalers, dealers and distributors evaluating Homelite torches, fans, batteries and cooler-pump products. Every guide links back to the relevant published product information.</p></div></section>
    <section className="section"><div className="container"><div className="section-head"><div><span className="eyebrow">Built for business enquiries</span><h2>Explore the product range with clarity.</h2></div></div><GuideCards guides={guides} /></div></section>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Homelite Wholesale Buying Guides", description: "B2B product resources for Homelite wholesale, dealer and distributor enquiries.", url: `${SITE_URL}/resources`, mainEntity: { "@type": "ItemList", itemListElement: guides.map((guide, position) => ({ "@type": "ListItem", position: position + 1, url: `${SITE_URL}/resources/${guide.slug}`, name: guide.title })) } }} />
  </>;
}
