import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "@/components/logo";
import type { SiteSettings } from "@/types/catalog";
import { whatsappUrl } from "@/lib/site";

export function Footer({ settings }: { settings: SiteSettings }) {
  return <footer className="site-footer" id="site-footer"><div className="container footer-grid">
    <div className="footer-brand"><div className="footer-logo-panel"><Logo light /></div><p>Homelite is the B2B product brand for torches, fans, batteries and electrical products.</p><div className="manufacturer-lockup"><span>Manufactured by</span><strong>{settings.manufacturerName}</strong></div></div>
    <div><h3>Explore</h3><Link href="/products">Product catalogue</Link><Link href="/resources">Wholesale resources</Link><Link href="/about">About manufacturing</Link><Link href="/distributor">Distributor application</Link><Link href="/wholesale-enquiry">Wholesale enquiry</Link></div>
    <div><h3>Business contact</h3><a href={`mailto:${settings.salesEmail}`}><Mail size={17} />{settings.salesEmail}</a><a href={whatsappUrl(settings.whatsapp, "Hello Homelite, I have a wholesale enquiry.")} target="_blank" rel="noreferrer"><MessageCircle size={17} />{settings.whatsapp}</a><a href={settings.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={17} />{settings.address}</a>{settings.instagramUrl && <a href={settings.instagramUrl} target="_blank" rel="noreferrer">Instagram</a>}{settings.youtubeUrl && <a href={settings.youtubeUrl} target="_blank" rel="noreferrer">YouTube</a>}{settings.linkedinUrl && <a href={settings.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a>}</div>
  </div><div className="container footer-bottom"><span>© 2026 Homelite. A product brand by {settings.manufacturerName}.</span><span><Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link> · <a href={settings.aiInfolabsUrl} target="_blank" rel="noreferrer">Made with love by AI Infolabs</a></span></div></footer>;
}
