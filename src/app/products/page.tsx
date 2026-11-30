import type { Metadata } from "next";
import { ProductExplorer } from "@/components/product-explorer";
import { getCatalog } from "@/lib/catalog";
export const metadata:Metadata={title:"Wholesale Product Catalogue",description:"Browse all Homelite rechargeable torches, ceiling fans, utility fans, batteries and cooler pumps for wholesale enquiries.",alternates:{canonical:"/products"}};
export default async function Products(){const {products,categories}=await getCatalog();return <><section className="page-hero"><div className="container"><span className="eyebrow">Complete B2B catalogue</span><h1>Products built for the channel.</h1><p>Explore all {products.length} Homelite products. Choose a product to review available specifications and request a wholesale quote.</p></div></section><section className="section"><div className="container"><ProductExplorer products={products} categories={categories}/></div></section></>}
