import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";

import DeepField from "@/components/DeepField";
import { getEssayBySlug, getEssaySlugs } from "@/lib/essays";
import { formatDate } from "@/lib/format";

interface EssayPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getEssaySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: EssayPageProps): Promise<Metadata> {
  const { slug } = await params;
  const essay = getEssayBySlug(slug);
  if (!essay) return {};
  return {
    title: essay.title,
    description: essay.teaser,
    alternates: { canonical: `/essays/${essay.slug}` },
    openGraph: {
      title: essay.title,
      description: essay.teaser,
      type: "article",
      publishedTime: essay.date || undefined,
    },
  };
}

export default async function EssayPage({ params }: EssayPageProps) {
  const { slug } = await params;
  const essay = getEssayBySlug(slug);
  if (!essay) notFound();

  return (
    <>
      <DeepField />
      <main>
        <article className="section essay">
          <div className="wrap essay-wrap">
            <Link href="/essays" className="essay-back">
              ← Field notes
            </Link>

            <div className="essay-meta">
              <span className="tick" />
              ESSAY · {formatDate(essay.date).toUpperCase()} ·{" "}
              {essay.readingMinutes} MIN READ
            </div>

            <h1 className="essay-title">{essay.title}</h1>
            <p className="essay-dek">{essay.teaser}</p>

            <hr className="essay-rule" />

            <div className="essay-body">
              <MDXRemote
                source={essay.content}
                options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
              />
            </div>

            <div className="essay-foot">
              <Link href="/" className="essay-back">
                ← Back to the field
              </Link>
              <a className="essay-back" href="mailto:hello@yingpengwang.com">
                Reply by email →
              </a>
            </div>
          </div>
        </article>
      </main>
    </>
  );
}
