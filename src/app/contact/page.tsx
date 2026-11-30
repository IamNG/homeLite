import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import { getCatalog } from "@/lib/catalog";
import { whatsappUrl } from "@/lib/site";
export const metadata:Metadata={title:"Contact Homelite",description:"Contact Homelite for wholesale, dealership and distribution enquiries.",alternates:{canonical:"/contact"}};
export default async function Contact(){const {settings}=await getCatalog();return <section className="lead-wrap"><div className="container lead-layout"><div className="lead-context"><span className="eyebrow">Business contact</span><h1>Talk to the Homelite team.</h1><p>For product, wholesale and distribution discussions.</p><p><Mail size={18}/> <a href={`mailto:${settings.salesEmail}`}>{settings.salesEmail}</a></p><p><MessageCircle size={18}/> <a href={whatsappUrl(settings.whatsapp,"Hello Homelite, I have a business enquiry.")} target="_blank" rel="noreferrer">{settings.whatsapp}</a></p><p><MapPin size={18}/> <a href={settings.mapsUrl} target="_blank" rel="noreferrer">{settings.address}</a></p></div><InquiryForm mode="general" cta="Send business enquiry"/></div></section>}
