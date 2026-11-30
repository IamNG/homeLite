import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
export const instant=false;
export const metadata:Metadata={title:"Enquiry Received",robots:{index:false,follow:false}};
export default async function ThankYou({searchParams}:{searchParams:Promise<{lead?:string;product?:string}>}){const p=await searchParams;return <section className="content-page"><div className="container prose" style={{textAlign:"center"}}><CheckCircle2 size={70} color="#f47c20"/><span className="eyebrow">Enquiry received</span><h1>Thank you. Our wholesale team will review it.</h1><p>Your reference is <strong>{p.lead||"recorded"}</strong>{p.product?` for ${p.product}`:""}. This submission is a non-binding business enquiry, not a confirmed order.</p><Link className="button" href="/products">Return to catalogue</Link></div></section>}
