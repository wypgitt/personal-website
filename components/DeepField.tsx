"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  depth: number;
  r: number;
  base: number;
  tw: number;
  ph: number;
  warm: boolean;
}

interface Ember {
  x: number;
  y: number;
  r: number;
  sp: number;
  drift: number;
  ph: number;
  life: number;
}

/**
 * The background "motion engine" for the Deep Field journey:
 *   - sparse three-layer parallax starfield (with subtle cursor parallax)
 *   - slow warm embers drifting upward
 *   - a latent Ceres-like world that rises and focuses as you scroll deeper
 *   - global scroll progress published as the CSS var --p (drives the warm
 *     atmosphere + the depth rail), plus a live depth readout
 *
 * Renders the fixed background layers and the quiet HUD it controls.
 */
export default function DeepField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const depthRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let W = 0,
      H = 0,
      dpr = 1;
    let stars: Star[] = [];
    let embers: Ember[] = [];
    let scrollY = window.scrollY || 0;
    let progress = 0; // 0..1 over whole page
    let rafId = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    function build() {
      // sparse, distant — three depth layers
      stars = [];
      const area = (window.innerWidth * window.innerHeight) / 1000000; // megapixels
      const layers = [
        { n: Math.round(46 * area), depth: 0.18, r: [0.5, 0.9], a: [0.18, 0.4] },
        { n: Math.round(30 * area), depth: 0.45, r: [0.7, 1.25], a: [0.3, 0.6] },
        { n: Math.round(16 * area), depth: 0.9, r: [1.0, 1.7], a: [0.45, 0.85] },
      ];
      layers.forEach((L) => {
        for (let i = 0; i < L.n; i++) {
          stars.push({
            x: Math.random(),
            y: Math.random(),
            depth: L.depth,
            r: rand(L.r[0], L.r[1]),
            base: rand(L.a[0], L.a[1]),
            tw: rand(0.4, 1.1),
            ph: rand(0, Math.PI * 2),
            warm: Math.random() < 0.22,
          });
        }
      });
      embers = [];
      const en = Math.round(14 * area) + 6;
      for (let i = 0; i < en; i++) embers.push(newEmber(true));
    }

    function newEmber(init: boolean): Ember {
      return {
        x: Math.random(),
        y: init ? Math.random() : 1.06,
        r: rand(0.6, 1.7),
        sp: rand(0.012, 0.035), // upward speed (fraction/sec)
        drift: rand(-0.01, 0.01),
        ph: rand(0, Math.PI * 2),
        life: rand(0, 1),
      };
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas!.width = Math.floor(window.innerWidth * dpr);
      H = canvas!.height = Math.floor(window.innerHeight * dpr);
      canvas!.style.width = window.innerWidth + "px";
      canvas!.style.height = window.innerHeight + "px";
      build();
    }

    /* The latent world — a distant smudge that rises and focuses as the journey deepens */
    function drawWorld() {
      const appear = Math.min(1, Math.max(0, (progress - 0.22) / 0.78));
      if (appear <= 0) return;
      const ease = appear * appear; // stays faint early, resolves late
      const soft = appear * appear * (3 - 2 * appear);
      const minWH = Math.min(W, H);
      const cx = W * 0.74;
      const cy = H * (1.34 - 0.42 * soft); // rises from far below the fold
      const R = minWH * (0.4 + 0.28 * soft); // grows as it comes into focus
      // halo
      const halo = ctx!.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.8);
      halo.addColorStop(0, `rgba(236,184,104,${0.12 * ease})`);
      halo.addColorStop(0.4, `rgba(200,116,60,${0.06 * ease})`);
      halo.addColorStop(1, "rgba(11,9,7,0)");
      ctx!.fillStyle = halo;
      ctx!.fillRect(0, 0, W, H);
      // body with terminator (lit from upper-left, toward the growing dawn)
      const lx = cx - R * 0.5,
        ly = cy - R * 0.5;
      const g = ctx!.createRadialGradient(lx, ly, R * 0.1, cx, cy, R * 1.15);
      g.addColorStop(0, `rgba(242,212,154,${0.52 * ease})`);
      g.addColorStop(0.35, `rgba(236,184,104,${0.34 * ease})`);
      g.addColorStop(0.6, `rgba(120,74,44,${0.22 * ease})`);
      g.addColorStop(1, `rgba(20,14,9,${0.42 * ease})`);
      ctx!.beginPath();
      ctx!.arc(cx, cy, R, 0, Math.PI * 2);
      ctx!.fillStyle = g;
      ctx!.fill();
      // rim light
      ctx!.beginPath();
      ctx!.arc(cx, cy, R, 0, Math.PI * 2);
      ctx!.strokeStyle = `rgba(242,212,154,${0.12 * soft})`;
      ctx!.lineWidth = 1.5 * dpr;
      ctx!.stroke();
    }

    let last = performance.now();
    function frame(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;

      // ease cursor
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      ctx!.clearRect(0, 0, W, H);

      // stars
      const warmBoost = 0.4 + 0.6 * progress;
      for (const s of stars) {
        const par = scrollY * s.depth * 0.35 * dpr;
        let y = s.y * H - par;
        y = ((y % H) + H) % H;
        const x = s.x * W + mouse.x * s.depth * 26 * dpr;
        const tw = 0.62 + 0.38 * Math.sin(t * s.tw + s.ph);
        const a = s.base * tw;
        if (s.warm) {
          ctx!.fillStyle = `rgba(242,212,154,${a * warmBoost})`;
        } else {
          ctx!.fillStyle = `rgba(244,237,225,${a})`;
        }
        ctx!.beginPath();
        ctx!.arc(x, y, s.r * dpr, 0, Math.PI * 2);
        ctx!.fill();
      }

      // latent world (behind embers)
      drawWorld();

      // embers — warm, slow, more present as we warm up
      const emberAlpha = 0.25 + 0.65 * progress;
      for (const e of embers) {
        e.y -= e.sp * dt;
        e.x += (e.drift + Math.sin(t * 0.5 + e.ph) * 0.004) * dt;
        if (e.y < -0.05) {
          Object.assign(e, newEmber(false));
        }
        const x = e.x * W + mouse.x * 0.6 * 18 * dpr;
        const y = e.y * H; // embers float with viewport
        const edgeFade = Math.min(1, e.y * 4, (1 - e.y) * 4 + 1);
        const a =
          0.5 * emberAlpha * edgeFade * (0.6 + 0.4 * Math.sin(t * 1.3 + e.ph));
        const grd = ctx!.createRadialGradient(x, y, 0, x, y, e.r * 4 * dpr);
        grd.addColorStop(0, `rgba(242,212,154,${a})`);
        grd.addColorStop(1, "rgba(236,184,104,0)");
        ctx!.fillStyle = grd;
        ctx!.beginPath();
        ctx!.arc(x, y, e.r * 4 * dpr, 0, Math.PI * 2);
        ctx!.fill();
      }

      if (!reduce) rafId = requestAnimationFrame(frame);
    }

    /* ---------------- scroll / warmth ---------------- */
    function onScroll() {
      scrollY =
        window.scrollY || document.documentElement.scrollTop || 0;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      progress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      document.documentElement.style.setProperty("--p", progress.toFixed(4));
      const depthReadout = depthRef.current;
      if (depthReadout) depthReadout.textContent = (progress * 100).toFixed(1);
    }

    function onResize() {
      resize();
      onScroll();
    }

    function onPointerMove(e: PointerEvent) {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    }

    // Pause the animation loop while the tab is hidden (saves CPU/battery),
    // and resume cleanly when it returns to the foreground.
    function onVisibility() {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (!reduce && !rafId) {
        last = performance.now(); // avoid a large dt jump on resume
        rafId = requestAnimationFrame(frame);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    onScroll();
    rafId = requestAnimationFrame(frame); // draws a single static frame when reduced

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <>
      <canvas id="field" ref={canvasRef} />
      <div className="atmosphere" />
      <div className="grain" />

      {/* Quiet HUD */}
      <div className="hud brand">
        <Link href="/" className="brand-link" aria-label="Yingpeng Wang — home">
          <div className="mark">YP</div>
          <div className="sub">DEEP&nbsp;FIELD</div>
        </Link>
      </div>
      <div className="hud rail" aria-hidden="true">
        <div className="cap">DAWN</div>
        <div className="track">
          <div className="fill" />
          <div className="dot" />
        </div>
        <div className="cap">EDGE</div>
        <div className="depth" ref={depthRef} id="depthReadout">
          00.0
        </div>
      </div>
    </>
  );
}
