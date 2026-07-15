"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * A photo slot that gracefully falls back to a branded placeholder when the
 * file is missing (or fails to load). Drop the real image into /public at the
 * given `src` path and it appears automatically — no code change needed.
 *
 * The parent MUST be positioned (`relative`) and have a defined size, since the
 * image fills it (`next/image` with `fill`). Offline-safe: images are served
 * from our own origin and `next.config.ts` sets `images.unoptimized`.
 */
export default function Photo({
  src,
  alt,
  fallback,
  imgClassName = "",
  sizes = "100vw",
  priority = false,
}: {
  src?: string;
  alt: string;
  fallback: React.ReactNode;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <>{fallback}</>;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      className={`object-cover ${imgClassName}`}
    />
  );
}
