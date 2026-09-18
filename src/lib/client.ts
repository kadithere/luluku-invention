"use client";

// Helper & hook yang hanya jalan di browser.

import { useEffect, useRef, useState } from "react";

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Kunci scroll body & tutup lewat Escape. */
export function useDismissible(open: boolean, close: () => void) {
  const closeRef = useRef(close);
  useEffect(() => {
    closeRef.current = close;
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);
}

/** Indeks berputar otomatis; berhenti saat `paused`. */
export function useAutoRotate(length: number, delay: number, paused: boolean) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const iv = setInterval(() => setIndex((i) => (i + 1) % length), delay);
    return () => clearInterval(iv);
  }, [paused, length, delay]);

  return [index, setIndex] as const;
}

/** Unduh string iCalendar sebagai berkas .ics. */
export function downloadIcs(filename: string, body: string) {
  const url = URL.createObjectURL(new Blob([body], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
