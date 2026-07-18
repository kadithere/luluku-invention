"use client";

import { useEffect, useRef, type CSSProperties, type ElementType } from "react";

// Scroll-reveal (fade + rise), driven by GSAP ScrollTrigger so trigger points
// stay in sync with the landing's ScrollSmoother. The element renders with
// `opacity-0`; once GSAP loads, its inline styles take over (inline always
// beats the class) and animate the reveal the first time the element scrolls
// into view. If GSAP can't run (reduced motion, import failure), the class is
// dropped straight on the DOM node so nothing ever stays hidden.
// `clearProps: "transform"` after the tween keeps hover utilities (lift /
// translate) working; inline opacity stays so the class never re-hides it.
export default function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  style,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  as?: ElementType;
  style?: CSSProperties;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.remove("opacity-0");
      return;
    }
    let cancelled = false;
    let ctx: { revert(): void } | null = null;
    (async () => {
      try {
        const gsap = (await import("gsap")).default;
        const { ScrollTrigger } = await import("gsap/ScrollTrigger");
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        ctx = gsap.context(() => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 28 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.75,
              delay: delay / 1000,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
        }, el);
      } catch {
        if (!cancelled) el.classList.remove("opacity-0");
      }
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [delay]);

  return (
    <Tag
      ref={ref}
      className={`${className ?? ""} opacity-0`.trim()}
      style={style}
    >
      {children}
    </Tag>
  );
}
