"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Slot foto dengan placeholder bila file hilang.
 * Induk wajib `relative` dan berukuran, karena gambar memakai `fill`.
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
