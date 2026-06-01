import Reveal from "@/components/Reveal";

/** Section 02 — the journey begins to move inward. Words and space, no cards. */
export default function Story() {
  return (
    <section
      className="section story"
      data-screen-label="02 · Story"
      data-phase="ORIGIN"
    >
      <div className="wrap">
        <div className="story-col">
          <Reveal className="label">
            <span className="tick" />
            02 — THE EDGE
            <span className="coord" style={{ marginLeft: "auto" }}>
              R.A. 02ʰ 39ᵐ · CERES
            </span>
          </Reveal>

          <Reveal as="p" className="story-lead" delayIndex={1}>
            I started at the edge of the solar system. Early in my career I did
            planetary science research tied to NASA&apos;s <strong>Dawn</strong>{" "}
            mission, studying <strong>Ceres</strong> — a dwarf planet that was a
            smudge of light for two centuries until a spacecraft finally brought
            it into focus. What drew me there wasn&apos;t astronomy. It was{" "}
            <span className="glow">the edge</span>: the place where the map runs
            out and the questions haven&apos;t been answered yet.
          </Reveal>

          <Reveal as="p" delayIndex={2}>
            That instinct is the throughline of everything since. I taught
            myself to code, with no computer science degree, because software
            was another frontier — somewhere you could build things that
            didn&apos;t exist the day before. I&apos;ve since shipped products
            across{" "}
            <strong>
              defense, autonomous trucking, social, consumer hardware, travel,
              athletics, and finance
            </strong>
            . The industries had nothing in common. The work always did: go
            somewhere new and hard, find the real problem, and build something
            that works.
          </Reveal>

          <Reveal as="p" className="close" delayIndex={3}>
            Today I build my own products, and the frontier is{" "}
            <strong>AI</strong>. I treat it the way I&apos;ve treated every
            frontier — not as something to have opinions about from a distance,
            but as new ground to build on. That&apos;s the short version of me:{" "}
            <span className="glow">I go to the edge, and I ship.</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
