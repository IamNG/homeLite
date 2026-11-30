"use client";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ProductGrid } from "@/components/product-card";
import type { Category, Product } from "@/types/catalog";

export function ProductExplorer({products,categories}:{products:Product[];categories:Category[]}){
  const [category,setCategory]=useState("all"); const [query,setQuery]=useState("");
  const filtered=useMemo(()=>products.filter(p=>(category==="all"||p.category===category)&&`${p.name} ${p.productType}`.toLowerCase().includes(query.toLowerCase())),[products,category,query]);
  return <><div className="catalog-controls"><label><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search product name" aria-label="Search products"/></label><div className="category-pills"><button className={category==="all"?"active":""} onClick={()=>setCategory("all")}>All products</button>{categories.map(c=><button className={category===c.slug?"active":""} onClick={()=>setCategory(c.slug)} key={c.slug}>{c.name}</button>)}</div></div><p className="result-count">Showing {filtered.length} product{filtered.length===1?"":"s"}</p><ProductGrid products={filtered}/></>
}
