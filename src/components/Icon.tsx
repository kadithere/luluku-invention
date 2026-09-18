import { ICON_MAP } from "./iconMap";

/**
 * Ikon terpusat: nama gaya-Tabler, dirender Material Symbols.
 * Nama tak terpetakan jatuh ke webfont Tabler.
 * Ukuran ikut `font-size`, jadi kelas `text-[16px]` tetap bekerja.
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
