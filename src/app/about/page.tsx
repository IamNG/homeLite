import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CalendarDays, Factory, Layers3, MapPin, Route } from "lucide-react";
import { getCatalog } from "@/lib/catalog";

export const metadata: Metadata = { title: "About Homelite Manufacturing", description: "Homelite is the product brand manufactured by Speedex Batteries (India) for wholesale electrical distribution.", alternates: { canonical: "/about" } };

const list = (value: string) => value.split("|").map((item) => item.trim()).filter(Boolean);

export default async function About() {
  const { settings } = await getCatalog();
  const certifications = list(settings.certifications);
  const serviceAreas = list(settings.serviceAreas);
  const hasVerifiedDetails = Boolean(settings.establishedYear || settings.facilityDescription || certifications.length || serviceAreas.length);
  return <>
    <section className="page-hero"><div className="container"><span className="eyebrow">Brand & manufacturing</span><h1>Homelite products. Speedex manufacturing.</h1><p>Homelite is the product brand manufactured by Speedex Batteries (India), serving wholesalers, distributors and dealers with a growing electrical-products portfolio.</p></div></section>
    <section className="section"><div className="container b2b-grid"><div className="detail-image"><Image src="/products/fauzi.webp" alt="Homelite rechargeable torch" fill sizes="(max-width: 900px) 100vw, 50vw" /></div><div><span className="eyebrow">Built for channel partners</span><h2>A portfolio shaped for distribution.</h2><p className="lede">From rechargeable torches and batteries to ceiling, utility and pedestal fans, the Homelite catalogue supports diverse market requirements without retail checkout or consumer pricing.</p><div className="benefit-list" style={{ color: "#17201e" }}><article><Factory /><div><h3>Manufacturing identity</h3><p>Products are presented clearly under Homelite with Speedex Batteries (India) identified as manufacturer.</p></div></article><article><Layers3 /><div><h3>Multi-category range</h3><p>A single relationship can cover lighting, cooling and supporting electrical products.</p></div></article><article><Route /><div><h3>Wholesale route to market</h3><p>Website enquiries are designed around dealership, bulk purchase and distribution discussions.</p></div></article></div><Link className="button" href="/wholesale-enquiry">Discuss your requirement <ArrowRight size={18} /></Link></div></div></section>
    <section className="section section-cream"><div className="container trust-profile"><div><span className="eyebrow">Official business profile</span><h2>Clear details for business conversations.</h2><p>Homelite operates as a B2B product brand. Commercial terms and product availability are discussed after the team reviews a genuine dealer, distributor or wholesale requirement.</p></div><div className="trust-profile-card"><a href={settings.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={18} /><span><small>Manufacturing address</small>{settings.address}</span></a><a href={`mailto:${settings.salesEmail}`}><BadgeCheck size={18} /><span><small>Sales contact</small>{settings.salesEmail}</span></a>{settings.establishedYear && <div><CalendarDays size={18} /><span><small>Established</small>{settings.establishedYear}</span></div>}</div></div></section>
    {hasVerifiedDetails && <section className="section"><div className="container verified-details"><div><span className="eyebrow">Verified company information</span><h2>Manufacturing information, when confirmed.</h2><p>Only information verified by Homelite and Speedex Batteries (India) is published here. This protects dealer and distributor decisions from unsupported claims.</p></div><div className="verified-detail-grid">{settings.facilityDescription && <article><Factory size={21} /><h3>Facility information</h3><p>{settings.facilityDescription}</p></article>}{certifications.length > 0 && <article><BadgeCheck size={21} /><h3>Listed certifications</h3><ul>{certifications.map((item) => <li key={item}>{item}</li>)}</ul></article>}{serviceAreas.length > 0 && <article><Route size={21} /><h3>Listed service areas</h3><ul>{serviceAreas.map((item) => <li key={item}>{item}</li>)}</ul></article>}</div></div></section>}
  </>;
}
