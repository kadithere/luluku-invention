"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PRODUCTS, type Product } from "@/src/lib/data";
import { useDismissible } from "@/src/lib/client";
import Photo from "@/src/components/Photo";
import Icon from "@/src/components/Icon";

const CATS: { k: "all" | Product["cat"]; l: string }[] = [
  { k: "all", l: "Semua" },
  { k: "Kerajinan", l: "Kerajinan" },
  { k: "Pupuk", l: "Pupuk" },
  { k: "Ecobrick", l: "Ecobrick" },
  { k: "Reuse", l: "Reuse" },
  { k: "Material", l: "Material" },
];

const BALANCE = 1240;

export default function MarketplacePage() {
  const [cat, setCat] = useState<"all" | Product["cat"]>("all");
  const [q, setQ] = useState("");
  const [active, setActive] = useState<Product | null>(null);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return PRODUCTS.filter((p) => cat === "all" || p.cat === cat).filter(
      (p) =>
        !term ||
        p.name.toLowerCase().includes(term) ||
        p.partner.toLowerCase().includes(term),
    );
  }, [cat, q]);

  // Modal detail: kunci scroll, tutup dengan Escape.
  useDismissible(!!active, () => setActive(null));

  return (
    <div className="animate-fade">
      {/* ---------- HEADER ---------- */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[clamp(22px,3vw,30px)] font-extrabold tracking-[-.02em] text-deep">
            Toko Daur Ulang LULUKU
          </div>
          <div className="mt-1 text-[14px] text-muted">
            Tukar Luku Coin dengan barang barang sesuai kebutuhan kamu
          </div>
        </div>
        <span className="flex items-center gap-2 rounded-full border border-warn-line bg-accent-soft px-4 py-2.5 text-[15px] font-extrabold text-warn">
          <Icon n="coin" className="text-[20px] text-accent" />{" "}
          {BALANCE.toLocaleString("id-ID")}
          <span className="text-[12px] font-semibold text-warn/70">koin</span>
        </span>
      </div>

      {/* ---------- SEARCH ---------- */}
      <div className="mt-5 flex items-center gap-2.5 rounded-[14px] border border-line2 bg-white px-4 py-3 focus-within:border-secondary">
        <Icon n="search" className="text-[18px] text-muted" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Pot plastik"
          className="w-full border-none bg-transparent text-[14px] text-ink outline-none placeholder:text-soft"
        />
        {q && (
          <button
            onClick={() => setQ("")}
            aria-label="Hapus pencarian"
            className="cursor-pointer text-[18px] text-muted hover:text-danger"
          >
            <Icon n="x" />
          </button>
        )}
      </div>

      {/* ---------- CATEGORY CHIPS ---------- */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2.5 pt-4">
        {CATS.map((c) => {
          const on = cat === c.k;
          return (
            <button
              key={c.k}
              onClick={() => setCat(c.k)}
              className={`flex-none cursor-pointer rounded-full border px-3.5 py-2 text-[13px] font-bold transition ${on ? "border-primary bg-leaf text-primary" : "border-line2 bg-white text-[#3E4B54] hover:border-secondary"}`}
            >
              {c.l}
            </button>
          );
        })}
      </div>

      {/* ---------- GRID ---------- */}
      {list.length === 0 ? (
        <div className="mt-14 flex flex-col items-center gap-3 text-center text-muted">
          <Icon n="mood-empty" className="text-[46px] text-line2" />
          <div className="text-[15px] font-semibold">
            Tidak ada barang yang cocok.
          </div>
        </div>
      ) : (
        <div className="mt-2 grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-[18px]">
          {list.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => setActive(p)}
              aria-label={`Lihat detail ${p.name}`}
              className="group block w-full cursor-pointer overflow-hidden rounded-[20px] border border-line bg-white text-left transition hover:-translate-y-1 hover:border-line2 hover:shadow-[0_18px_44px_rgba(39,51,56,.12)]"
            >
              <div className="relative h-[150px] overflow-hidden bg-[repeating-linear-gradient(45deg,#E3EFE8,#E3EFE8_10px,#D9E9E0_10px,#D9E9E0_20px)]">
                <Photo
                  src={p.img}
                  alt={p.name}
                  sizes="(max-width:640px) 50vw, 240px"
                  imgClassName="transition-transform duration-300 group-hover:scale-105"
                  fallback={
                    <div className="grid h-full w-full place-items-center">
                      <Icon
                        n={p.icon}
                        className="text-[44px] text-[#7FA491] transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                  }
                />
                <span className="absolute left-3 top-3 rounded-full border border-[#D8DFCE] bg-white px-[9px] py-1 text-[11px] font-bold text-primary">
                  {p.cat}
                </span>
                <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-[9px] py-1 text-[11px] font-extrabold text-deep shadow-sm">
                  <Icon
                    n="star-filled"
                    className="text-[12px] text-[#E4B028]"
                  />
                  {p.rating.toLocaleString("id-ID")}
                </span>
              </div>
              <div className="p-4">
                <div className="truncate text-[15.5px] font-bold text-deep">
                  {p.name}
                </div>
                <div className="mt-[3px] flex items-center gap-1.5 truncate text-[12.5px] text-muted">
                  <Icon
                    n="building-store"
                    className="text-[14px] flex-none text-secondary"
                  />
                  <span className="truncate">{p.partner}</span>
                </div>
                <div className="mt-3.5 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-[7px] text-[13.5px] font-extrabold text-warn">
                    <Icon n="coin" className="text-[16px] text-accent" />
                    {p.coin.toLocaleString("id-ID")}
                  </span>
                  <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-leaf text-[17px] text-primary transition group-hover:bg-primary group-hover:text-white">
                    <Icon
                      n="arrow-right"
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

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
            className="relative max-h-[92vh] w-full max-w-[820px] overflow-y-auto rounded-t-[26px] bg-white shadow-[0_40px_100px_rgba(39,51,56,.4)] sm:rounded-[26px]"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Tutup"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-white/90 text-[20px] text-deep shadow-md backdrop-blur transition hover:bg-danger hover:text-white"
            >
              <Icon n="x" />
            </button>

            <div className="grid sm:grid-cols-[1fr_1.15fr]">
              <div className="relative min-h-[220px] overflow-hidden bg-[repeating-linear-gradient(45deg,#E3EFE8,#E3EFE8_12px,#D9E9E0_12px,#D9E9E0_24px)] sm:min-h-full">
                <Photo
                  src={active.img}
                  alt={active.name}
                  sizes="(max-width:640px) 100vw, 360px"
                  fallback={
                    <div className="grid h-full min-h-[220px] w-full place-items-center">
                      <Icon
                        n={active.icon}
                        className="text-[86px] text-[#6E9683]"
                      />
                    </div>
                  }
                />
                <span className="absolute left-4 top-4 rounded-full border border-[#D8DFCE] bg-white px-3 py-1 text-[12px] font-bold text-primary">
                  {active.cat}
                </span>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-center gap-2 text-[12.5px] font-semibold text-muted">
                  {active.partner}
                </div>
                <h3 className="mt-2 text-[24px] font-extrabold leading-[1.15] tracking-[-.02em] text-deep">
                  {active.name}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] font-semibold text-muted">
                  <span className="flex items-center gap-1 text-deep">
                    <Icon
                      n="star-filled"
                      className="text-[14px] text-[#E4B028]"
                    />
                    {active.rating.toLocaleString("id-ID")}
                  </span>
                  <span className="flex items-center gap-1.5">
                    {active.sold} ditukar
                  </span>
                  <span className="flex items-center gap-1.5">
                    Stok {active.stock}
                  </span>
                </div>

                <p className="mt-4 text-[14.5px] leading-[1.65] text-ink">
                  {active.desc}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <div className="rounded-[14px] border border-line bg-leaf/60 p-3.5">
                    <div className="flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[.04em] text-muted">
                      Bahan baku
                    </div>
                    <div className="mt-1 text-[13.5px] font-bold text-deep">
                      {active.material}
                    </div>
                  </div>
                  <div className="rounded-[14px] border border-line bg-leaf/60 p-3.5">
                    <div className="flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[.04em] text-muted">
                      Setara
                    </div>
                    <div className="mt-1 text-[13.5px] font-bold text-deep">
                      {active.saves}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between rounded-[16px] border border-warn-line bg-accent-soft px-4 py-3.5">
                  <span className="text-[12.5px] font-semibold text-warn">
                    Harga tukar
                  </span>
                  <span className="flex items-center gap-1.5 text-[22px] font-extrabold text-warn">
                    <Icon n="coin" className="text-[22px] text-accent" />
                    {active.coin.toLocaleString("id-ID")}
                  </span>
                </div>

                {BALANCE < active.coin && (
                  <p className="mt-2.5 flex items-center gap-1.5 text-[12.5px] font-semibold text-danger">
                    <Icon n="alert-triangle" className="text-[14px]" /> Koinmu
                    kurang {(active.coin - BALANCE).toLocaleString("id-ID")}{" "}
                    lagi, setor sampah dulu, yuk.
                  </p>
                )}

                <div className="mt-4 flex gap-2.5">
                  <button
                    type="button"
                    disabled={BALANCE < active.coin}
                    className="group inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-[14px] text-[15px] font-bold text-white shadow-[0_10px_24px_rgba(43,87,72,.28)] transition hover:-translate-y-0.5 hover:bg-deep disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none disabled:hover:translate-y-0"
                  >
                    <Icon n="gift" /> Tukar sekarang
                  </button>
                  <Link
                    href="/setor"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-line2 bg-white px-5 py-[14px] text-[15px] font-bold text-primary transition hover:bg-leaf"
                  >
                    <Icon n="scan" /> Setor
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
