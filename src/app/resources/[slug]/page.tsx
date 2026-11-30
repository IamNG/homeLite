import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { ProductGrid } from "@/components/product-card";
import { guideBySlug, guides } from "@/data/guides";
import { getCatalog } from "@/lib/catalog";
import { SITE_URL, whatsappUrl } from "@/lib/site";

export async function generateStaticParams() { return guides.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const guide = guideBySlug((await params).slug);
  if (!guide) return {};
  return { title: guide.title, description: guide.description, alternates: { canonical: `/resources/${guide.slug}` }, openGraph: { title: guide.title, description: guide.description, type: "article" } };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const guide = guideBySlug((await params).slug);
  if (!guide) notFound();
  const { products, categories, settings } = await getCatalog();
  const featuredProducts = guide.productSlugs.map((slug) => products.find((product) => product.slug === slug)).filter((product): product is typeof products[number] => Boolean(product));
  const relatedCategories = guide.categorySlugs.map((slug) => categories.find((category) => category.slug === slug)).filter((category): category is typeof categories[number] => Boolean(category));
  const canonicalUrl = `${SITE_URL}/resources/${guide.slug}`;
  return <>
    <section className="guide-hero"><div className="container"><div className="guide-breadcrumb"><Link href="/resources">Resources</Link> / {guide.title}</div><span className="eyebrow light">{guide.eyebrow}</span><h1>{guide.title}</h1><p>{guide.description}</p><div className="guide-meta"><span>For wholesalers, dealers & distributors</span><span>Updated {new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric" }).format(new Date(guide.updatedAt))}</span></div></div></section>
    <article className="guide-content section"><div className="container guide-layout"><div className="guide-body">{guide.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.points && <ul className="guide-points">{section.points.map((point) => <li key={point}><Check size={17} aria-hidden="true" />{point}</li>)}</ul>}</section>)}<section className="guide-faqs"><span className="eyebrow">Frequently asked questions</span><h2>Common wholesale questions.</h2>{guide.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</section></div><aside className="guide-aside"><span className="eyebrow">Next step</span><h2>Discuss your requirement.</h2><p>Share the products, category, business type and territory you are considering. Homelite will respond to a genuine wholesale enquiry.</p><Link className="button" href={`/wholesale-enquiry?source=resource&guide=${guide.slug}`}>Request wholesale quote <ArrowRight size={18} /></Link><a className="text-link" href={whatsappUrl(settings.whatsapp, `Hello Homelite, I need a wholesale discussion after reading: ${guide.title}.`)} target="_blank" rel="noreferrer"><MessageCircle size={17} />WhatsApp wholesale team</a>{relatedCategories.length > 0 && <div className="guide-category-links"><strong>Explore products</strong>{relatedCategories.map((category) => <Link key={category.slug} href={`/categories/${category.slug}`}>{category.name}<ArrowRight size={15} /></Link>)}</div>}</aside></div></article>
    {featuredProducts.length > 0 && <section className="section section-cream"><div className="container"><div className="section-head"><div><span className="eyebrow">Relevant products</span><h2>Explore the listed range.</h2></div><Link className="text-link" href="/products">See all products <ArrowRight size={17} /></Link></div><ProductGrid products={featuredProducts} /></div></section>}
    <JsonLd data={{ "@context": "https://schema.org", "@graph": [{ "@type": "Article", headline: guide.title, description: guide.description, datePublished: guide.publishedAt, dateModified: guide.updatedAt, mainEntityOfPage: canonicalUrl, url: canonicalUrl, author: { "@type": "Organization", name: "Homelite" }, publisher: { "@type": "Organization", name: "Homelite" } }, { "@type": "FAQPage", mainEntity: guide.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }, { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Resources", item: `${SITE_URL}/resources` }, { "@type": "ListItem", position: 3, name: guide.title, item: canonicalUrl }] }] }} />
  </>;
}
