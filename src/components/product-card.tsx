"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PointerEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { Product } from "@/types/catalog";

export function ProductCard({product}:{product:Product}){
  const reducedMotion=useReducedMotion();
  const rotateX=useSpring(useMotionValue(0),{stiffness:180,damping:18});
  const rotateY=useSpring(useMotionValue(0),{stiffness:180,damping:18});
  const glareX=useSpring(useMotionValue(50),{stiffness:150,damping:24});
  const glareY=useSpring(useMotionValue(50),{stiffness:150,damping:24});
  const glare=useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,.82), transparent 34%)`;
  function move(event:PointerEvent<HTMLElement>){if(reducedMotion)return;const box=event.currentTarget.getBoundingClientRect();const x=(event.clientX-box.left)/box.width-.5;const y=(event.clientY-box.top)/box.height-.5;rotateX.set(-y*7);rotateY.set(x*8);glareX.set((x+.5)*100);glareY.set((y+.5)*100)}
  function reset(){rotateX.set(0);rotateY.set(0);glareX.set(50);glareY.set(50)}
  return <motion.article className="product-card" onPointerMove={move} onPointerLeave={reset} whileHover={reducedMotion?undefined:{y:-9}} transition={{type:"spring",stiffness:280,damping:22}} style={{rotateX,rotateY,transformPerspective:1100}}><motion.span className="card-glare" aria-hidden="true" style={{background:glare}}/><Link href={`/products/${product.slug}`} className="product-image"><Image src={product.image} alt={product.name} fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw"/></Link><div className="product-copy"><span>{product.categoryLabel}</span><h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3><p>{product.shortDescription}</p><Link className="text-link" href={`/products/${product.slug}`}>View product <ArrowUpRight size={16}/></Link></div></motion.article>
}

export function ProductGrid({products}:{products:Product[]}){return <div className="product-grid">{products.map(p=><ProductCard product={p} key={p.id}/>)}</div>}
