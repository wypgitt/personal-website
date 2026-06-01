import Link from "next/link";

import Reveal from "@/components/Reveal";
import { getAllEssays, getFeaturedEssay } from "@/lib/essays";
import { formatDate } from "@/lib/format";

/** Section 05 — how I think. Featured essay + archive, backed by MDX content. */
export default async function Writing() {
  const essays = getAllEssays();
  const featured = getFeaturedEssay(essays);
  const more = essays.filter((essay) => essay.slug !== featured?.slug);

  return (
    <section
      className="section write"
      data-screen-label="05 · Writing"
      data-phase="NEAR DAWN"
    >
      <div className="wrap">
        <Reveal className="label write-head">
          <span className="tick" />
          HOW I THINK
          <span className="coord">FIELD NOTES</span>
        </Reveal>

        {featured && (
          <Reveal className="feature-card">
            <Link href={`/essays/${featured.slug}`} className="feature">
              <div className="feature-meta">
                <span className="tick" />
                FEATURED · {formatDate(featured.date).toUpperCase()} ·{" "}
                {featured.readingMinutes} MIN READ
              </div>
              <h3 className="feature-title">{featured.title}</h3>
              <p className="feature-teaser">{featured.teaser}</p>
              <span className="feature-link">
                Read the essay <span className="arw">→</span>
              </span>
            </Link>
          </Reveal>
        )}

        <Reveal className="write-more">
          <span>MORE FIELD NOTES</span>
          {more.length > 0 ? (
            <Link href="/essays" className="write-more-link">
              VIEW ALL <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <span className="soon">FORTHCOMING</span>
          )}
        </Reveal>
      </div>
    </section>
  );
}
