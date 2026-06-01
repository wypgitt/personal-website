import Reveal from "@/components/Reveal";

/** Section 07 — the arrival, full warm dawn. The CTA reads as the focal light. */
export default function Talk() {
  return (
    <section
      className="section talk"
      data-screen-label="07 · Let's Talk"
      data-phase="ARRIVAL"
    >
      <div className="wrap">
        <Reveal className="label talk-head">
          <span className="tick" />
          LET&apos;S TALK
          <span className="coord">ARRIVAL · 100.0</span>
        </Reveal>

        <Reveal as="p" className="talk-line">
          I&apos;m always interested in hard, new problems — building things,
          comparing notes with other builders, and the occasional right
          opportunity.{" "}
          <span className="glow">
            If you&apos;re working on something at the edge, reach out.
          </span>
        </Reveal>

        <Reveal className="cta">
          <a className="btn btn-primary" href="mailto:hello@yingpengwang.com">
            Email <span aria-hidden="true">→</span>
          </a>
          <a
            className="btn"
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener"
          >
            LinkedIn
          </a>
          <a
            className="btn"
            href="https://github.com"
            target="_blank"
            rel="noopener"
          >
            GitHub
          </a>
        </Reveal>
      </div>
    </section>
  );
}
