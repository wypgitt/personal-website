# Yingpeng Wang — Deep Field

A single-scroll personal site built as a journey *inward and warmer*: it opens in
the distant cosmic dark (his origin studying the dwarf planet Ceres at the edge of
the solar system) and, as you scroll, draws closer and warmer — through the
frontiers he's built across, to the present (AI) — arriving at full warm "dawn"
light at the footer. The scroll itself tells the story; all atmosphere lives in
the background and motion, while the foreground stays clean and high-contrast.

Implemented in **Next.js (App Router) + React + TypeScript** from a Claude Design
HTML/CSS/JS prototype.

## Stack

- [Next.js 15](https://nextjs.org/) App Router, React 19, TypeScript
- Fonts self-hosted via `next/font/google`: **Space Grotesk** (display),
  **Manrope** (body), **Space Mono** (instrument-readout micro-labels)
- Zero runtime dependencies beyond React/Next — the starfield, embers, latent
  world, grain, and warm atmosphere are all `<canvas>` + inline CSS

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

## How it's put together

```
app/
  layout.tsx            Root layout — fonts, metadata (OG/Twitter), JSON-LD, no-JS fallback
  page.tsx              Composes the background + the eight sections in order
  globals.css           The full design system (palette, type, every section)
  opengraph-image.tsx   Generated 1200×630 "Deep Field" share card (next/og)
  twitter-image.tsx     Reuses the OG card for the Twitter summary_large_image
  icon.tsx              Generated favicon (the YP mark)
  apple-icon.tsx        Generated Apple touch icon
  sitemap.ts            sitemap.xml (home, archive, every essay)
  robots.ts             robots.txt
  essays/
    page.tsx            Field Notes archive (lists all essays)
    [slug]/page.tsx     Individual essay (renders MDX, SSG via generateStaticParams)
components/
  DeepField.tsx         Canvas motion engine + scroll progress (--p) + HUD ("use client")
  Hero.tsx              Section 01 — typed-name reveal + staggered load-in ("use client")
  Reveal.tsx            Fade-and-rise-on-scroll wrapper (IntersectionObserver, "use client")
  sections/             Story · BuildingNow · Range · Writing · OffClock · Talk · Footer
lib/
  essays.ts             Reads/parses the MDX content collection (frontmatter + reading time)
  format.ts             Date formatting
  site.ts               Site constants (URL, name, description) — used by metadata/OG/sitemap
content/
  essays/*.mdx          The essays themselves (frontmatter + Markdown/MDX body)
```

## SEO, social & icons

- **Open Graph / Twitter card** — a branded 1200×630 image is generated at build
  by `app/opengraph-image.tsx` (warm dawn glow, wordmark, name). `og:`/`twitter:`
  tags, canonical URLs, and a `Person` JSON-LD block are set in `app/layout.tsx`.
- **Favicons** — `app/icon.tsx` and `app/apple-icon.tsx` render the YP mark.
- **`sitemap.xml` / `robots.txt`** — generated from the routes + essay collection.

> **Before deploying, set your real domain** in `lib/site.ts` (`SITE_URL`). It
> drives `metadataBase`, canonical URLs, the absolute OG image URL, the sitemap,
> and robots — everything resolves from that one constant.

## Accessibility & performance

- Visible keyboard focus rings (`:focus-visible`), respected `prefers-reduced-motion`
  (static frame, no typing, content shown immediately), and a no-JS fallback.
- The canvas animation loop **pauses while the tab is hidden** (`visibilitychange`)
  to save CPU/battery, and resumes cleanly.

The journey, top to bottom:
**01 Hero** (deepest dark) → **02 Story** (origin) → **03 Building Now** (frontier)
→ **04 Range** (proof) → **05 Writing** (thought) → **06 Off the Clock** (warmth) →
**07 Let's Talk + Footer** (arrival / full dawn).

Scroll progress is published as the CSS variable `--p` (0→1) on `<html>`, which
drives the warm atmosphere gradient, the right-edge depth rail, and the live depth
readout. The Ceres-like world rises and focuses on the canvas as `--p` grows.

All motion respects `prefers-reduced-motion` (static frame, no typing, content
shown immediately) and degrades gracefully without JavaScript.

## Writing essays (Field Notes)

Essays are MDX files in `content/essays/`. To add one, drop in a new `.mdx` file
with frontmatter:

```mdx
---
title: "Your title"
teaser: "One or two sentences shown on the homepage and archive."
date: "2026-06-01"   # ISO; controls sort order (newest first)
featured: true        # at most one; this is the one the homepage features
---

Your essay body in Markdown / MDX. Headings, **bold**, _italic_, lists,
> blockquotes, and `code` are all styled.
```

That's it — the homepage "HOW I THINK" feature, the `/essays` archive, the
`/essays/[slug]` page, reading-time, and static generation all pick it up
automatically. `remark-gfm` is enabled (tables, strikethrough, task lists).

> Note: `content/essays/the-frontier-moved-to-ai.mdx` is a **draft** written to
> match the title/teaser already in the design — review and make it yours.

## Placeholders to wire up later

The design ships with intentional placeholders — drop in real values when ready:

- **Portrait** — the editorial 4:5 slab in the hero (`components/Hero.tsx`)
- **Contact links** — `mailto:hello@yingpengwang.com`, LinkedIn, GitHub
  (in `Hero.tsx` and `sections/Talk.tsx`)
