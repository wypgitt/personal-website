import Reveal from "@/components/Reveal";

/** Footer — the warmest, calmest payoff of the inward journey. */
export default function Footer() {
  return (
    <footer
      className="section foot"
      data-screen-label="Footer"
      data-phase="ARRIVAL"
    >
      <div className="wrap">
        <Reveal className="foot-name">Yingpeng Wang</Reveal>
        <Reveal className="foot-desc">
          Builder. Founder. Former planetary scientist.
        </Reveal>
        <Reveal className="foot-sign">
          <span className="tick" />I GO TO THE EDGE, AND I BUILD.
        </Reveal>
        <Reveal className="foot-base">
          <span>© 2026 · YINGPENG WANG</span>
          <span>DEEP FIELD</span>
        </Reveal>
      </div>
    </footer>
  );
}
