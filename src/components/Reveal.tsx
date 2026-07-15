"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType } from "react";

// Lightweight scroll-reveal (fade + rise), a dependency-free stand-in for AOS.
// Content becomes visible as soon as it enters the viewport; if IntersectionObserver
// is unavailable it shows immediately so nothing ever stays hidden.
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
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const t = setTimeout(() => setShown(true), 0);
      return () => clearTimeout(t);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -80px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: shown ? 1 : 0,
        // Once revealed, leave transform unset so hover utilities (e.g. lift) work.
        transform: shown ? undefined : "translateY(16px)",
        transition: `opacity .6s ease ${delay}ms, transform .6s ease ${delay}ms`,
      }}
    >
      {children}
    </Tag>
  );
}
