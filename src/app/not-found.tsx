import Link from "next/link";
export default function NotFound(){return <section className="content-page"><div className="container prose"><span className="eyebrow">404</span><h1>We couldn’t find that page.</h1><p>The product or campaign may be unpublished, or its link may have changed.</p><Link className="button" href="/products">Browse product catalogue</Link></div></section>}
