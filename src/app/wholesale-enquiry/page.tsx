import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry-form";
import { getCatalog } from "@/lib/catalog";
export const instant=false;
export const metadata:Metadata={title:"Request a Wholesale Quote",description:"Submit a non-binding wholesale, dealer or distributor enquiry for Homelite products.",alternates:{canonical:"/wholesale-enquiry"}};
export default async function Enquiry({searchParams}:{searchParams:Promise<{product?:string}>}){const {product:slug}=await searchParams;const {products}=await getCatalog();const product=products.find(p=>p.slug===slug);return <section className="lead-wrap"><div className="container lead-layout"><div className="lead-context"><span className="eyebrow">Wholesale enquiry</span><h1>Let’s discuss your requirement.</h1><p>For wholesalers, dealers, distributors and businesses. Share your product interest and expected requirement; our sales team will respond with the relevant commercial details.</p></div><InquiryForm productSlug={product?.slug} productName={product?.name}/></div></section>}
