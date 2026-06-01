import Reveal from "@/components/Reveal";
import type { ReactNode } from "react";

interface WarmCard {
  tag: string;
  line: ReactNode;
}

const CARDS: WarmCard[] = [
  {
    tag: "STILL LOOKING UP",
    line: (
      <>
        I still look up. The solar system was my first frontier and{" "}
        <strong>I never really left it.</strong>
      </>
    ),
  },
  {
    tag: "DEEP TIME",
    line: (
      <>
        I read landscapes the way other people read books — geology is just{" "}
        <strong>deep time you can stand on.</strong>
      </>
    ),
  },
  {
    tag: "OFF THE MAP",
    line: (
      <>
        I go looking for edges in the physical world too.{" "}
        <strong>The further from the map, the better.</strong>
      </>
    ),
  },
  {
    tag: "FOR FUN",
    line: (
      <>
        And I build for fun — new tools, odd experiments, things that may never
        ship. <strong>Curiosity doesn&apos;t clock out.</strong>
      </>
    ),
  },
];

/** Section 06 — warmest light yet. Four characterful warm-glass panels. */
export default function OffClock() {
  return (
    <section
      className="section offclock"
      data-screen-label="06 · Off the Clock"
      data-phase="DAWN"
    >
      <div className="wrap">
        <Reveal className="label off-head">
          <span className="tick" />
          OFF THE CLOCK
          <span className="coord">FULL LIGHT</span>
        </Reveal>

        <div className="warm-grid">
          {CARDS.map((card, i) => (
            <Reveal key={card.tag} className="warm-card" delayIndex={i}>
              <span className="wc-tag">{card.tag}</span>
              <p className="wc-line">{card.line}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
