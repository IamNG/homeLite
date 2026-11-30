import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import type { Guide } from "@/data/guides";

export function GuideCards({ guides, compact = false }: { guides: Guide[]; compact?: boolean }) {
  if (!guides.length) return null;
  return <div className={compact ? "guide-card-list guide-card-list-compact" : "guide-card-list"}>
    {guides.map((guide) => <article className="guide-card" key={guide.slug}>
      <BookOpen aria-hidden="true" size={19} />
      <div>
        <span>{guide.eyebrow}</span>
        <h3><Link href={`/resources/${guide.slug}`}>{guide.title}</Link></h3>
        {!compact && <p>{guide.description}</p>}
        <Link className="text-link" href={`/resources/${guide.slug}`}>Read guide <ArrowUpRight size={16} /></Link>
      </div>
    </article>)}
  </div>;
}
