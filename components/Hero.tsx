"use client";

import { useEffect, useState } from "react";

const FULL_NAME = "Yingpeng Wang";

/**
 * Section 01 — the deepest, most distant point of the journey.
 * The name types in behind a blinking amber caret; the surrounding content
 * fades-and-rises in on load (staggered via the .d1–.d5 delay classes).
 */
export default function Hero() {
  const [typed, setTyped] = useState("");
  const [caretDone, setCaretDone] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduce) {
      setTyped(FULL_NAME);
      setCaretDone(true);
      setLoaded(true);
      return;
    }

    // load reveal — double rAF so the initial opacity:0 state commits first
    const r1 = requestAnimationFrame(() =>
      requestAnimationFrame(() => setLoaded(true))
    );
    const loadFailsafe = window.setTimeout(() => setLoaded(true), 2600);

    // typed name — recursive timeout with human-ish jitter, slower on the space
    let i = 0;
    let stepTimer = 0;
    const step = () => {
      if (i <= FULL_NAME.length) {
        setTyped(FULL_NAME.slice(0, i));
        i++;
        const ch = FULL_NAME[i - 2];
        const delay = ch === " " ? 150 : 70 + Math.random() * 60;
        stepTimer = window.setTimeout(step, delay);
      } else {
        setCaretDone(true);
      }
    };
    const startTimer = window.setTimeout(step, 650);

    return () => {
      cancelAnimationFrame(r1);
      clearTimeout(loadFailsafe);
      clearTimeout(startTimer);
      clearTimeout(stepTimer);
    };
  }, []);

  const inClass = loaded ? "in" : "";

  return (
    <section
      className="section hero"
      data-screen-label="01 · Hero"
      data-phase="EDGE"
    >
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-text">
            <div className={`label rise d1 ${inClass}`}>
              <span className="tick" />
              BUILDER · FOUNDER · FORMER PLANETARY SCIENTIST
            </div>

            <h1 className="name" aria-label={FULL_NAME}>
              <span aria-hidden="true">{typed}</span>
              <span
                className={`caret ${caretDone ? "done" : ""}`}
                aria-hidden="true"
              />
            </h1>

            <p className={`headline rise d2 ${inClass}`}>
              When the technology is new and someone has to build it,{" "}
              <span className="em">I&apos;m who you want.</span>
            </p>

            <p className={`subline rise d3 ${inClass}`}>
              I started at the edge of the solar system — studying the dwarf
              planet <strong>Ceres</strong> on NASA&apos;s <strong>Dawn</strong>{" "}
              mission. Since then I&apos;ve shipped products at the U.S. Army,
              Meta, Apple, LinkedIn, TuSimple, Expedia, Nike, and Futu. Now I
              build my own, and the frontier I&apos;m building on is{" "}
              <strong>AI</strong>.
            </p>

            <nav className={`links rise d4 ${inClass}`} aria-label="Contact">
              <a href="mailto:hello@yingpengwang.com">Email</a>
              <span className="sep">·</span>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener"
              >
                LinkedIn
              </a>
              <span className="sep">·</span>
              <a href="https://github.com" target="_blank" rel="noopener">
                GitHub
              </a>
            </nav>
          </div>

          <div
            className={`portrait rise d5 ${inClass}`}
            aria-label="Portrait placeholder"
          >
            <div className="ticks">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="ctr">
              <div className="glyph">◳ PORTRAIT</div>
              <div className="note">drop an editorial portrait here</div>
            </div>
            <div className="meta">
              <span>YP—01</span>
              <span>4:5 · EDITORIAL</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
