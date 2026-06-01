import Reveal from "@/components/Reveal";

const COMPANIES = [
  "U.S. Army",
  "Meta",
  "Apple",
  "LinkedIn",
  "TuSimple",
  "Expedia",
  "Nike",
  "Futu",
];

/** Section 04 — proof of breadth. A confident typographic roster, no fake logos. */
export default function Range() {
  return (
    <section
      className="section range"
      data-screen-label="04 · Range"
      data-phase="FRONTIER"
    >
      <div className="wrap">
        <Reveal className="label range-head">
          <span className="tick" />
          WHERE I&apos;VE BUILT
          <span className="coord">8 FIELDS · 1 CRAFT</span>
        </Reveal>

        <Reveal className="roster">
          {COMPANIES.map((name, i) => (
            <div className="co" key={name}>
              <span className="co-idx">{String(i + 1).padStart(2, "0")}</span>
              <span className="co-name">{name}</span>
            </div>
          ))}
        </Reveal>

        <Reveal as="p" className="range-line">
          Defense to autonomous vehicles to social to consumer hardware to
          travel to fintech. <strong>Eight industries, one job:</strong>{" "}
          <span className="glow">build technology that works.</span>
        </Reveal>
      </div>
    </section>
  );
}
