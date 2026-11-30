import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { GuideCards } from "@/components/guide-cards";
import { ProductGrid } from "@/components/product-card";
import { guidesForProduct } from "@/data/guides";
import { getCatalog } from "@/lib/catalog";
import { absoluteUrl, SITE_URL, whatsappUrl } from "@/lib/site";

export async function generateStaticParams() { return (await getCatalog()).products.map((product) => ({ slug: product.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = (await getCatalog()).products.find((item) => item.slug === slug);
  if (!product) return {};
  return { title: product.seoTitle, description: product.seoDescription, alternates: { canonical: `/products/${product.slug}` }, openGraph: { title: product.seoTitle, description: product.seoDescription, images: [product.image] } };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { products, settings } = await getCatalog();
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const relatedProducts = products.filter((item) => item.category === product.category && item.slug !== product.slug).slice(0, 4);
  const relatedGuides = guidesForProduct(product.slug, product.category);
  const productUrl = `${SITE_URL}/products/${product.slug}`;

  return <>
    <section className="detail"><div className="container detail-grid">
      <div className="detail-image"><Image src={product.image} alt={`${product.name} by Homelite`} fill sizes="(max-width: 900px) 100vw, 50vw" priority /></div>
      <div className="detail-copy"><div className="breadcrumb"><Link href="/products">Products</Link> / <Link href={`/categories/${product.category}`}>{product.categoryLabel}</Link> / {product.name}</div><span className="eyebrow">{product.productType}</span><h1>{product.name}</h1><p className="lede">{product.description}</p>
        {product.features.length > 0 && <><h2>Product highlights</h2><ul className="feature-list">{product.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></>}
        {product.specs.length > 0 && <><h2>Available specifications</h2><div className="specs">{product.specs.map((spec) => <div key={spec.label}><span>{spec.label}</span><strong>{spec.value}</strong></div>)}</div></>}
        {product.colours.length > 0 && <><h2>Listed colours</h2><p>{product.colours.join(" · ")}</p></>}
        <div className="detail-actions"><Link className="button" href={`/wholesale-enquiry?product=${product.slug}`}>Request wholesale quote</Link><a className="button button-outline" href={whatsappUrl(settings.whatsapp, `Hello Homelite, I want a wholesale quote for ${product.name}.`)} target="_blank" rel="noreferrer"><MessageCircle size={18} />WhatsApp</a></div><p className="result-count">Prices, MOQ and delivery details are shared after reviewing your business requirement.</p>
      </div>
    </div><JsonLd data={{ "@context": "https://schema.org", "@graph": [{ "@type": "Product", name: product.name, sku: product.sku || product.id, ...(product.mpn ? { mpn: product.mpn } : {}), ...(product.gtin ? { gtin: product.gtin } : {}), image: [absoluteUrl(product.image), ...product.gallery.map(absoluteUrl)], description: product.description, brand: { "@type": "Brand", name: "Homelite" }, manufacturer: { "@type": "Organization", name: settings.manufacturerName }, category: product.categoryLabel, url: productUrl, additionalProperty: [...product.specs.map((spec) => ({ "@type": "PropertyValue", name: spec.label, value: spec.value })), ...(product.warranty ? [{ "@type": "PropertyValue", name: "Warranty", value: product.warranty }] : [])] }, { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` }, { "@type": "ListItem", position: 3, name: product.categoryLabel, item: `${SITE_URL}/categories/${product.category}` }, { "@type": "ListItem", position: 4, name: product.name, item: productUrl }] }] }} /></section>
    {relatedGuides.length > 0 && <section className="section guide-product-section"><div className="container"><div className="section-head"><div><span className="eyebrow">Buying guidance</span><h2>Make a more informed wholesale enquiry.</h2></div></div><GuideCards guides={relatedGuides} compact /></div></section>}
    {relatedProducts.length > 0 && <section className="section section-cream"><div className="container"><div className="section-head"><div><span className="eyebrow">Explore the range</span><h2>Related products.</h2></div></div><ProductGrid products={relatedProducts} /></div></section>}
  </>;
}
