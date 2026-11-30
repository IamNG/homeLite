import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideCards } from "@/components/guide-cards";
import { JsonLd } from "@/components/json-ld";
import { ProductGrid } from "@/components/product-card";
import { guidesForCategory } from "@/data/guides";
import { getCatalog } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site";

export async function generateStaticParams() { return (await getCatalog()).categories.map((category) => ({ slug: category.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = (await getCatalog()).categories.find((item) => item.slug === slug);
  if (!category) return {};
  return { title: `${category.name} Wholesale`, description: category.description, alternates: { canonical: `/categories/${category.slug}` }, openGraph: { title: `Homelite ${category.name} for Wholesale`, description: category.description, images: [category.image] } };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { categories, products } = await getCatalog();
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();
  const categoryProducts = products.filter((product) => product.category === slug);
  const relatedGuides = guidesForCategory(slug);
  const categoryUrl = `${SITE_URL}/categories/${category.slug}`;
  return <>
    <section className="page-hero"><div className="container"><span className="eyebrow">{category.eyebrow}</span><h1>{category.name}</h1><p>{category.description} All enquiries are handled for wholesale, dealership and distribution requirements.</p></div></section>
    <section className="section"><div className="container"><p className="result-count">{categoryProducts.length} products in this range</p><ProductGrid products={categoryProducts} /></div></section>
    {relatedGuides.length > 0 && <section className="section section-cream"><div className="container"><div className="section-head"><div><span className="eyebrow">Wholesale guidance</span><h2>Explore this category with context.</h2></div></div><GuideCards guides={relatedGuides} compact /></div></section>}
    <JsonLd data={{ "@context": "https://schema.org", "@graph": [{ "@type": "CollectionPage", name: `Homelite ${category.name}`, description: category.description, url: categoryUrl, mainEntity: { "@type": "ItemList", itemListElement: categoryProducts.map((product, position) => ({ "@type": "ListItem", position: position + 1, name: product.name, url: `${SITE_URL}/products/${product.slug}` })) } }, { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` }, { "@type": "ListItem", position: 3, name: category.name, item: categoryUrl }] }] }} />
  </>;
}
