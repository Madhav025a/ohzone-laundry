import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { pages, type PagePath } from "@/lib/seo";

export function RelatedPages({ path }: { path: PagePath }) {
  const related: readonly PagePath[] = pages[path].related;
  if (related.length === 0) return null;
  return (
    <nav className="related-pages" aria-labelledby="related-heading">
      <h2 id="related-heading">Keep exploring</h2>
      <div className="related-grid">
        {related.map((to) => (
          <Link key={to} to={to} className="related-card">
            <strong>
              {pages[to].label} <ArrowRight size={14} />
            </strong>
            <span>{pages[to].blurb}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
