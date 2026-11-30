"use client";
import Script from "next/script";
import { useEffect, useState } from "react";

const ga=process.env.NEXT_PUBLIC_GA4_ID;
export function Consent(){const [choice,setChoice]=useState<"yes"|"no"|null>(null);useEffect(()=>{const timer=window.setTimeout(()=>setChoice(localStorage.getItem("homelite-consent") as "yes"|"no"|null),0);return()=>window.clearTimeout(timer)},[]);function decide(value:"yes"|"no"){localStorage.setItem("homelite-consent",value);setChoice(value)}return <>{choice==="yes"&&ga&&<><Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive"/><Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}',{anonymize_ip:true});`}</Script></>}{choice===null&&<div className="consent-banner"><p><strong>Your privacy matters.</strong> We use optional analytics to understand business enquiries.</p><div><button onClick={()=>decide("no")}>Only necessary</button><button className="button button-small" onClick={()=>decide("yes")}>Allow analytics</button></div></div>}</>}
