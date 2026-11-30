import Link from "next/link";
import { Menu } from "lucide-react";
import { Logo } from "@/components/logo";

export function Header() {
  return (
    <header className="site-header">
      <div className="container nav">
        <div className="brand-lockup">
          <Logo />
          <span className="brand-context"><b>B2B electrical products</b><small>By Speedex Batteries (India)</small></span>
        </div>
        <nav aria-label="Main navigation">
          <Link href="/products">Products</Link>
          <Link href="/resources">Resources</Link>
          <Link href="/about">Manufacturing</Link>
          <Link href="/distributor">Distributors</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <Link className="button button-small" href="/wholesale-enquiry">Request quote</Link>
        <details className="mobile-menu">
          <summary aria-label="Open menu"><Menu /></summary>
          <div>
            <Link href="/products">Products</Link><Link href="/about">Manufacturing</Link>
            <Link href="/resources">Resources</Link>
            <Link href="/distributor">Distributors</Link><Link href="/contact">Contact</Link>
            <Link href="/wholesale-enquiry">Request quote</Link>
          </div>
        </details>
      </div>
    </header>
  );
}
