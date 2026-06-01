"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ElementType, ReactNode } from "react";

type RevealProps = {
  as?: ElementType;
  className?: string;
  /** Gently staggers siblings as a group enters view. */
  delayIndex?: number;
  children?: ReactNode;
  style?: CSSProperties;
  // pass-through for anchors etc.
  href?: string;
  target?: string;
  rel?: string;
  "aria-label"?: string;
};

/**
 * Fade-and-rise on scroll, driven by IntersectionObserver toggling `.in`
 * (transition-based, matching the prototype). Honors reduced motion and
 * carries a failsafe so content always reaches its final state.
 */
export default function Reveal({
  as: Tag = "div",
  className = "",
  delayIndex = 0,
  children,
  style,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);

    // failsafe — guarantee the final state even if the observer never fires
    const fs = window.setTimeout(() => setShown(true), 4000);

    return () => {
      io.disconnect();
      clearTimeout(fs);
    };
  }, []);

  const mergedStyle: CSSProperties = {
    ...(delayIndex
      ? { transitionDelay: `${Math.min(delayIndex, 4) * 0.08}s` }
      : {}),
    ...style,
  };

  return (
    <Tag
      ref={ref as React.Ref<HTMLElement>}
      className={`reveal ${shown ? "in" : ""} ${className}`.trim()}
      style={mergedStyle}
      {...rest}
    >
      {children}
    </Tag>
  );
}
