import { ICON_MAP } from "./iconMap";

/**
 * Ikon terpusat. Menerima nama gaya-Tabler (dengan atau tanpa awalan `ti-`,
 * mis. "map-pin" atau "ti-map-pin") lalu merender glyph Google Material Symbols
 * (Outlined). Ikon yang tak ada padanannya di Material — terutama logo brand
 * (`brand-*`) — otomatis jatuh kembali ke webfont Tabler agar tetap dikenali.
 *
 * Ukuran ikon mengikuti `font-size`, jadi kelas `text-[16px]`/`text-xl` dst.
 * dari pemakaian lama tetap bekerja saat diteruskan lewat `className`.
 */
export default function Icon({
  n,
  className = "",
}: {
  n: string;
  className?: string;
}) {
  const key = n.replace(/^ti-/, "");
  const mat = ICON_MAP[key];
  if (!mat) {
    // Brand & ikon tak terpetakan: pertahankan Tabler.
    return <i className={`ti ti-${key} ${className}`} aria-hidden />;
  }
  return (
    <span className={`material-symbols-outlined ${className}`} aria-hidden>
      {mat}
    </span>
  );
}
