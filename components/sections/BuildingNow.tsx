import Reveal from "@/components/Reveal";
import type { ReactNode } from "react";

interface BuildItem {
  idx: string;
  title: string;
  tag: string;
  desc: ReactNode;
}

const ITEMS: BuildItem[] = [
  {
    idx: "01",
    title: "Pantopus",
    tag: "LIVE · iOS / ANDROID",
    desc: (
      <>
        A social and gig-economy platform I designed, built, and shipped{" "}
        <strong>solo</strong> — live on iOS and Android. A full cross-platform
        product from zero: the app, the backend, the infrastructure, the launch.
      </>
    ),
  },
  {
    idx: "02",
    title: "A quantitative trading system",
    tag: "AI × MARKETS",
    desc: (
      <>
        A research-grounded engine for <strong>systematic strategies</strong>,
        and one of the ways I build at the intersection of AI, software, and
        markets.
      </>
    ),
  },
  {
    idx: "03",
    title: "Building with AI, daily",
    tag: "DAILY PRACTICE",
    desc: (
      <>
        Most of what I make now lives at the <strong>AI frontier</strong>. I
        work with modern AI tools as the way I build, not as a novelty.
      </>
    ),
  },
];

/** Section 03 — closer and warmer. Warm frosted-glass panels with corner ticks. */
export default function BuildingNow() {
  return (
    <section
      className="section build"
      data-screen-label="03 · Building Now"
      data-phase="FRONTIER"
    >
      <div className="wrap">
        <Reveal className="label build-head">
          <span className="tick" />
          WHAT I&apos;M BUILDING NOW
          <span className="coord">N 37.4° · APPROACH</span>
        </Reveal>

        <div className="panels">
          {ITEMS.map((item, i) => (
            <Reveal
              key={item.idx}
              as="article"
              className="panel"
              delayIndex={i}
            >
              <i className="ptick tl" />
              <i className="ptick br" />
              <div className="panel-idx">{item.idx}</div>
              <div className="panel-main">
                <div className="panel-top">
                  <h3 className="panel-title">{item.title}</h3>
                  <span className="panel-tag">{item.tag}</span>
                </div>
                <p className="panel-desc">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal as="p" className="build-close">
          If you&apos;re building something new and hard,{" "}
          <span className="glow">this is the work I do best.</span>
        </Reveal>
      </div>
    </section>
  );
}
