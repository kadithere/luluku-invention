"use client";

import { useEffect, useState } from "react";
import Photo from "@/src/components/Photo";
import { LOCS, enrich, type Category, type EnrichedLoc } from "@/src/lib/data";
import Icon from "@/src/components/Icon";

// Jaring pengaman: banner ber-brand kalau foto di /public/images/lokasi gagal
// dimuat (atau slot baru ditambah sebelum filenya ada). Lihat lokasi/CREDITS.md.
function BannerFallback({ color, label }: { color: string; label: string }) {
  return (
    <div
      className="absolute inset-0 grid place-items-center"
      style={{
        background: `linear-gradient(135deg, ${color}D9, ${color}8C), #fff`,
      }}
    >
      <span className="text-[14px] font-extrabold uppercase tracking-[.16em] text-white/70">
        {label}
      </span>
    </div>
  );
}

const dirCats: { k: "all" | Category; l: string }[] = [
  { k: "all", l: "Semua" },
  { k: "bank", l: "Bank Sampah" },
  { k: "tps3r", l: "TPS3R" },
  { k: "jasa", l: "Jasa Angkut" },
  { k: "kumpul", l: "Drop Point" },
];

const DIR_CATS: Category[] = ["bank", "tps3r", "jasa", "kumpul"];

export default function DirektoriPage() {
  const [dirCat, setDirCat] = useState<"all" | Category>("all");
  const [active, setActive] = useState<EnrichedLoc | null>(null);

  const dirList = LOCS.filter((l) => DIR_CATS.includes(l.cat))
    .filter((l) => dirCat === "all" || l.cat === dirCat)
    .map(enrich);

  // Detail modal: lock body scroll and close on Escape.
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [active]);

  return (
    <div className="animate-fade">
      <div className="text-[clamp(22px,3vw,30px)] font-extrabold tracking-[-.02em] text-deep">
        Direktori Jasa Angkut &amp; Bank Sampah
      </div>

      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2.5 pt-[22px]">
        {dirCats.map((c) => {
          const on = dirCat === c.k;
          return (
            <button
              key={c.k}
              onClick={() => setDirCat(c.k)}
              className={`flex-none cursor-pointer rounded-full border px-3.5 py-2 text-[13px] font-bold transition ${on ? "border-primary bg-leaf text-primary" : "border-line2 bg-white text-[#3E4B54] hover:border-secondary"}`}
            >
              {c.l}
            </button>
          );
        })}
      </div>

      <div className="mt-1.5 grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4">
        {dirList.map((d) => (
          <button
            key={d.name}
            type="button"
            onClick={() => setActive(d)}
            aria-label={`Lihat detail ${d.name}`}
            className="group flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-white text-left transition hover:-translate-y-0.5 hover:border-secondary hover:shadow-[0_14px_34px_rgba(39,51,56,.1)]"
          >
            <div className="relative h-[136px] w-full flex-none overflow-hidden bg-leaf">
              <Photo
                src={d.img}
                alt={`Foto ${d.name}`}
                sizes="(max-width:640px) 100vw, 400px"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                fallback={
                  <BannerFallback color={d.catColor} label={d.catLabel} />
                }
              />
              <span
                className="absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[10.5px] font-extrabold text-white shadow-sm"
                style={{ background: d.catColor }}
              >
                {d.catLabel}
              </span>
              <span
                className="absolute right-2.5 top-2.5 flex items-center gap-1.5 rounded-full bg-white/95 px-2 py-1 text-[10.5px] font-bold shadow-sm"
                style={{ color: d.statusColor }}
              >
                <span
                  className="h-[6px] w-[6px] rounded-full"
                  style={{ background: d.statusColor }}
                />
                {d.status === "ok"
                  ? "Aktif"
                  : d.status === "warn"
                    ? "Hampir penuh"
                    : "Perlu perhatian"}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-4">
              <div className="truncate text-[15.5px] font-extrabold text-deep">
                {d.name}
              </div>
              <div className="mt-0.5 flex items-start gap-1 text-[12px] text-muted">
                <Icon
                  n="map-pin"
                  className="mt-[1px] flex-none text-[13px] text-secondary"
                />
                <span className="line-clamp-2">{d.alamat}</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {d.types.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-leaf px-2 py-[3px] text-[11px] font-semibold text-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-2.5 text-[12.5px] text-muted">
                {d.hours} · {d.tarif}
              </div>
              <span className="mt-auto block pt-3.5">
                <span className="flex items-center justify-center rounded-[11px] bg-leaf p-[11px] text-[13.5px] font-bold text-primary transition group-hover:bg-primary group-hover:text-white">
                  Lihat detail
                </span>
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* ---------- DETAIL MODAL ---------- */}
      {active && (
        <div
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-deep/55 backdrop-blur-sm animate-fade sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Detail ${active.name}`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-t-[26px] bg-white shadow-[0_40px_100px_rgba(39,51,56,.4)] sm:rounded-[26px]"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Tutup"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-white/90 text-[20px] text-deep shadow-md backdrop-blur transition hover:bg-danger hover:text-white"
            >
              <Icon n="x" />
            </button>

            <div className="relative h-[190px] w-full overflow-hidden bg-leaf">
              <Photo
                src={active.img}
                alt={`Foto ${active.name}`}
                sizes="(max-width:640px) 100vw, 560px"
                fallback={
                  <BannerFallback
                    color={active.catColor}
                    label={active.catLabel}
                  />
                }
              />
              <div className="absolute inset-x-0 bottom-0 h-3/4 bg-[linear-gradient(180deg,transparent,rgba(28,37,41,.78))]" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span
                  className="rounded-full px-2.5 py-1 text-[10.5px] font-extrabold text-white"
                  style={{ background: active.catColor }}
                >
                  {active.catLabel}
                </span>
                <h3 className="mt-2 text-[21px] font-extrabold leading-[1.15] tracking-[-.02em] text-white">
                  {active.name}
                </h3>
                <div className="mt-0.5 text-[12.5px] font-semibold text-white/80">
                  {active.area}
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <div
                className="flex items-center gap-2 rounded-[12px] border px-3.5 py-2.5 text-[13px] font-bold"
                style={{
                  borderColor: `${active.statusColor}33`,
                  background: `${active.statusColor}0F`,
                  color: active.statusColor,
                }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: active.statusColor }}
                />
                {active.statusLabel}
              </div>

              <div className="mt-3 flex items-start gap-2 rounded-[12px] border border-line bg-leaf/40 px-3.5 py-2.5 text-[13px] text-deep">
                <Icon
                  n="map-pin"
                  className="mt-[1px] flex-none text-[16px] text-secondary"
                />
                <span className="font-semibold">{active.alamat}</span>
              </div>

              <div className="mt-4 text-[12px] font-bold uppercase tracking-[.04em] text-soft">
                Jenis diterima
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {active.types.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-leaf px-2.5 py-1 text-[12px] font-semibold text-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div className="rounded-[14px] border border-line bg-leaf/60 p-3.5">
                  <div className="text-[11.5px] font-bold uppercase tracking-[.04em] text-muted">
                    Jam buka
                  </div>
                  <div className="mt-1 text-[13.5px] font-bold text-deep">
                    {active.hours}
                  </div>
                </div>
                <div className="rounded-[14px] border border-line bg-leaf/60 p-3.5">
                  <div className="text-[11.5px] font-bold uppercase tracking-[.04em] text-muted">
                    Tarif
                  </div>
                  <div className="mt-1 text-[13.5px] font-bold text-deep">
                    {active.tarif}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex gap-2.5">
                <a
                  href={active.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-[14px] text-[15px] font-bold text-white opacity-100 shadow-[0_10px_24px_rgba(43,87,72,.28)] transition hover:-translate-y-0.5 hover:bg-deep"
                >
                  <Icon n="brand-whatsapp" className="text-[18px] text-white" />
                  <span className="text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                    Chat WhatsApp
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
