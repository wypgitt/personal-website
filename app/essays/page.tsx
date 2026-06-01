import type { Metadata } from "next";
import Link from "next/link";

import DeepField from "@/components/DeepField";
import { getAllEssays } from "@/lib/essays";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Field Notes",
  description:
    "Essays on building at the frontier — how the work changes, and what never does.",
  alternates: { canonical: "/essays" },
};

export default function EssaysIndexPage() {
  const essays = getAllEssays();

  return (
    <>
      <DeepField />
      <main>
        <section className="section essays-index">
          <div className="wrap essay-wrap">
            <Link href="/" className="essay-back">
              ← Yingpeng Wang
            </Link>

            <div className="label" style={{ marginTop: "clamp(28px,4vw,48px)" }}>
              <span className="tick" />
              HOW I THINK
              <span className="coord" style={{ marginLeft: "auto" }}>
                FIELD NOTES
              </span>
            </div>

            <h1 className="essays-title">Field Notes</h1>

            {essays.length > 0 ? (
              <ul className="essay-list">
                {essays.map((essay, i) => (
                  <li key={essay.slug}>
                    <Link href={`/essays/${essay.slug}`} className="essay-row">
                      <span className="essay-row-idx">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="essay-row-main">
                        <span className="essay-row-title">{essay.title}</span>
                        <span className="essay-row-teaser">{essay.teaser}</span>
                      </span>
                      <span className="essay-row-meta">
                        {formatDate(essay.date).toUpperCase()} ·{" "}
                        {essay.readingMinutes} MIN
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="essays-empty">Forthcoming.</p>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
