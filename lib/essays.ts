import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ESSAYS_DIR = path.join(process.cwd(), "content", "essays");

export interface EssayMeta {
  slug: string;
  title: string;
  teaser: string;
  date: string; // ISO YYYY-MM-DD
  featured: boolean;
  readingMinutes: number;
}

export interface Essay extends EssayMeta {
  content: string; // raw MDX body
}

function readingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function getEssaySlugs(): string[] {
  if (!fs.existsSync(ESSAYS_DIR)) return [];
  return fs
    .readdirSync(ESSAYS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getEssayBySlug(slug: string): Essay | null {
  const fullPath = path.join(ESSAYS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) return null;

  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: typeof data.title === "string" ? data.title : slug,
    teaser: typeof data.teaser === "string" ? data.teaser : "",
    // gray-matter can coerce unquoted YAML dates to Date objects; normalize to a string
    date: data.date ? String(data.date).slice(0, 10) : "",
    featured: Boolean(data.featured),
    readingMinutes: readingMinutes(content),
    content,
  };
}

/** All essays, newest first (ISO date strings sort chronologically). */
export function getAllEssays(): Essay[] {
  return getEssaySlugs()
    .map(getEssayBySlug)
    .filter((essay): essay is Essay => essay !== null)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getFeaturedEssay(essays: Essay[]): Essay | null {
  return essays.find((essay) => essay.featured) ?? essays[0] ?? null;
}
