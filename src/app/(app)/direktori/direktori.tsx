"use client";

import { useEffect, useState } from "react";
import { LOCS, enrich, type Category, type EnrichedLoc } from "@/src/lib/data";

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
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setActive(null); };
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
      <div className="text-[clamp(22px,3vw,30px)] font-extrabold tracking-[-.02em] text-deep">Direktori Jasa Angkut &amp; Bank Sampah</div>
      <div className="mt-1 text-[14px] text-muted">Ketuk kartu untuk lihat detail, lalu hubungi via WhatsApp — berfungsi sebagai request penjemputan.</div>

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
            className="group flex w-full flex-col rounded-2xl border border-line bg-white p-[18px] text-left transition hover:-translate-y-0.5 hover:border-secondary hover:shadow-[0_14px_34px_rgba(14,61,36,.1)]"
          >
            <div className="flex items-start gap-[11px]">
              <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-[11px] text-[20px] text-white" style={{ background: d.catColor }}>
                <i className={`ti ${d.icon}`} />
              </span>
              <div className="min-w-0">
                <div className="truncate text-[15.5px] font-extrabold text-deep">{d.name}</div>
                <div className="text-[12px] text-muted">
                  {d.catLabel} · {d.area}
                </div>
              </div>
              <span className="ml-auto flex flex-none items-center gap-1.5 rounded-full px-2 py-1 text-[10.5px] font-bold" style={{ background: `${d.statusColor}14`, color: d.statusColor }}>
                <span className="h-[6px] w-[6px] rounded-full" style={{ background: d.statusColor }} />
                {d.status === "ok" ? "Aktif" : d.status === "warn" ? "Hampir penuh" : "Perlu perhatian"}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {d.types.slice(0, 4).map((t) => (
                <span key={t} className="rounded-full bg-leaf px-2 py-[3px] text-[11px] font-semibold text-primary">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-3 grid gap-1.5 text-[12.5px] text-muted">
              <span className="flex items-center gap-[7px]">
                <i className="ti ti-clock text-secondary" />
                {d.hours}
              </span>
              <span className="flex items-center gap-[7px]">
                <i className="ti ti-cash text-secondary" />
                {d.tarif}
              </span>
            </div>
            <span className="mt-3.5 flex items-center justify-center gap-[7px] rounded-[11px] bg-leaf p-[11px] text-[13.5px] font-bold text-primary transition group-hover:bg-primary group-hover:text-white">
              Lihat detail <i className="ti ti-arrow-right transition-transform group-hover:translate-x-0.5" />
            </span>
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
            className="relative max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-t-[26px] bg-white shadow-[0_40px_100px_rgba(14,61,36,.4)] sm:rounded-[26px]"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Tutup"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-white/90 text-[20px] text-deep shadow-md backdrop-blur transition hover:bg-danger hover:text-white"
            >
              <i className="ti ti-x" />
            </button>

            <div className="p-6 sm:p-7">
              <div className="flex items-start gap-3.5">
                <span className="grid h-[54px] w-[54px] flex-none place-items-center rounded-[14px] text-[26px] text-white" style={{ background: active.catColor }}>
                  <i className={`ti ${active.icon}`} />
                </span>
                <div className="min-w-0 pr-10">
                  <h3 className="text-[21px] font-extrabold leading-[1.15] tracking-[-.02em] text-deep">{active.name}</h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] font-semibold text-muted">
                    <span className="flex items-center gap-1"><i className="ti ti-category-2 text-[14px] text-secondary" />{active.catLabel}</span>
                    <span className="flex items-center gap-1"><i className="ti ti-map-pin text-[14px] text-secondary" />{active.area}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-[12px] border px-3.5 py-2.5 text-[13px] font-bold" style={{ borderColor: `${active.statusColor}33`, background: `${active.statusColor}0F`, color: active.statusColor }}>
                <span className="h-2 w-2 rounded-full" style={{ background: active.statusColor }} />
                {active.statusLabel}
              </div>

              <div className="mt-4 text-[12px] font-bold uppercase tracking-[.04em] text-soft">Jenis diterima</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {active.types.map((t) => (
                  <span key={t} className="rounded-full bg-leaf px-2.5 py-1 text-[12px] font-semibold text-primary">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div className="rounded-[14px] border border-line bg-leaf/60 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[.04em] text-muted"><i className="ti ti-clock text-[14px] text-secondary" />Jam buka</div>
                  <div className="mt-1 text-[13.5px] font-bold text-deep">{active.hours}</div>
                </div>
                <div className="rounded-[14px] border border-line bg-leaf/60 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[.04em] text-muted"><i className="ti ti-cash text-[14px] text-secondary" />Tarif</div>
                  <div className="mt-1 text-[13.5px] font-bold text-deep">{active.tarif}</div>
                </div>
              </div>

              <div className="mt-5 flex gap-2.5">
                <a
                  href={active.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-[14px] text-[15px] font-bold text-white shadow-[0_10px_24px_rgba(27,94,58,.28)] transition hover:-translate-y-0.5 hover:bg-deep"
                >
                  <i className="ti ti-brand-whatsapp text-[18px]" /> Chat WhatsApp
                </a>
                <a
                  href={active.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-line2 bg-white px-5 py-[14px] text-[15px] font-bold text-primary transition hover:bg-leaf"
                >
                  <i className="ti ti-map-2" /> Peta
                </a>
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-[12px] text-muted">
                <i className="ti ti-info-circle text-[14px]" /> Chat WhatsApp berfungsi sebagai request penjemputan langsung ke mitra.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
