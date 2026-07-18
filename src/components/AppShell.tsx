"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface NavDef {
  href: string;
  label: string;
  icon: string;
}

const NAV_ITEMS: NavDef[] = [
  { href: "/dashboard", label: "Dashboard", icon: "ti-layout-dashboard" },
  { href: "/peta", label: "Peta", icon: "ti-map-2" },
  { href: "/jadwal", label: "Jadwal", icon: "ti-calendar-event" },
  { href: "/solusi", label: "Solusi", icon: "ti-route" },
  { href: "/direktori", label: "Direktori", icon: "ti-truck" },
];

interface MoreDef extends NavDef {
  desc: string;
}
const MORE_ITEMS: MoreDef[] = [
  { href: "/marketplace", label: "Marketplace", icon: "ti-building-store", desc: "Tukar Luku Coin jadi barang" },
  { href: "/kalkulator", label: "Kalkulator Sampah", icon: "ti-calculator", desc: "Hitung nilai sampahmu" },
  { href: "/karbon", label: "Karbon Tracking", icon: "ti-plant-2", desc: "CO₂ yang kamu hemat" },
  { href: "/lapor", label: "Lapor Sampah Liar", icon: "ti-flag-3", desc: "Kirim laporan ke DLH" },
  { href: "/bot", label: "Luku Bot AI", icon: "ti-robot", desc: "Tanya asisten daur ulang" },
];

interface TabDef extends NavDef {
  center?: boolean;
  sheet?: boolean;
}
const TAB_ITEMS: TabDef[] = [
  { href: "/dashboard", label: "Beranda", icon: "ti-home" },
  { href: "/peta", label: "Peta", icon: "ti-map-2" },
  { href: "/setor", label: "Setor", icon: "ti-scan", center: true },
  { href: "/jadwal", label: "Jadwal", icon: "ti-calendar" },
  { href: "#lainnya", label: "Lainnya", icon: "ti-dots", sheet: true },
];

// Features reachable from the mobile "Lainnya" sheet (everything not on the tab bar).
const SHEET_ITEMS: MoreDef[] = [
  { href: "/solusi", label: "Sampahku Ke Mana?", icon: "ti-route", desc: "Decision tree solusi sampah" },
  { href: "/direktori", label: "Direktori", icon: "ti-truck", desc: "Jasa angkut & bank sampah" },
  ...MORE_ITEMS,
];

const MORE_PATHS = MORE_ITEMS.map((m) => m.href);
const SHEET_PATHS = SHEET_ITEMS.map((m) => m.href);

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [moreOpen, setMoreOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (moreOpen && menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, [moreOpen]);

  const moreActive = MORE_PATHS.some((p) => pathname.startsWith(p));

  return (
    <div className="flex min-h-screen flex-col bg-page">
      {/* ---------- DESKTOP TOP NAV ---------- */}
      <nav className="sticky top-0 z-40 hidden border-b border-line bg-white/95 backdrop-blur-[10px] lg:block">
        <div className="mx-auto flex h-[66px] max-w-[1872px] items-center gap-5 px-6">
          <Link href="/" aria-label="Kembali ke halaman utama LULUKU" className="flex items-center gap-[9px]">
            <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-primary text-[18px] text-white">
              <i className="ti ti-recycle" />
            </span>
            <span className="text-[19px] font-extrabold tracking-[-.02em] text-deep">LULUKU</span>
          </Link>

          <div className="ml-1.5 flex items-center gap-[3px]">
            {NAV_ITEMS.map((n) => {
              const on = isActive(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`flex items-center gap-[7px] rounded-[9px] px-[13px] py-[9px] text-sm font-bold ${on ? "bg-leaf text-primary" : "text-[#3E4B54] hover:bg-leaf hover:text-primary"}`}
                >
                  <i className={`ti ${n.icon} text-[17px]`} />
                  {n.label}
                </Link>
              );
            })}

            <div ref={menuRef} className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setMoreOpen((o) => !o);
                }}
                className={`flex cursor-pointer items-center gap-1.5 rounded-[9px] border-none px-[13px] py-[9px] text-sm font-bold ${moreActive ? "bg-leaf text-primary" : "bg-transparent text-[#3E4B54] hover:bg-leaf hover:text-primary"}`}
              >
                <i className="ti ti-dots text-[17px]" />
                Lainnya <i className="ti ti-chevron-down text-[14px]" />
              </button>
              {moreOpen && (
                <div className="absolute left-0 top-[calc(100%+10px)] z-[60] w-[280px] rounded-[14px] border border-line bg-white p-2 shadow-[0_24px_60px_rgba(39,51,56,.16)]">
                  {MORE_ITEMS.map((m) => (
                    <Link
                      key={m.href}
                      href={m.href}
                      onClick={() => setMoreOpen(false)}
                      className={`flex w-full items-center gap-[11px] rounded-[10px] p-[10px_11px] hover:bg-leaf ${pathname.startsWith(m.href) ? "bg-leaf" : ""}`}
                    >
                      <span className="grid h-9 w-9 flex-none place-items-center rounded-[10px] bg-leaf text-[18px] text-primary">
                        <i className={`ti ${m.icon}`} />
                      </span>
                      <span>
                        <span className="block text-[13.5px] font-bold text-deep">{m.label}</span>
                        <span className="block text-[11.5px] text-muted">{m.desc}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="ml-auto flex flex-none items-center gap-3">
            <button
              onClick={() => router.push("/setor")}
              className="flex flex-none cursor-pointer items-center gap-[7px] rounded-[10px] border-none bg-accent px-4 py-2.5 text-sm font-bold text-accent-ink shadow-[0_6px_16px_rgba(156,176,128,.4)]"
            >
              <i className="ti ti-scan" /> Setor Sampah
            </button>
            <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-full bg-primary text-[13px] font-bold text-white">WS</span>
          </div>
        </div>
      </nav>

      {/* ---------- MOBILE HEADER ---------- */}
      <div className="flex flex-none items-center gap-2.5 bg-deep px-[18px] pb-3.5 pt-4 text-white lg:hidden">
        <Link href="/" aria-label="Kembali ke halaman utama LULUKU" className="flex items-center gap-2.5">
          <span className="grid h-[30px] w-[30px] place-items-center rounded-lg bg-secondary text-[16px] text-deep">
            <i className="ti ti-recycle" />
          </span>
          <span className="text-[17px] font-extrabold tracking-[-.02em] text-white">LULUKU</span>
        </Link>
        <span className="ml-auto flex items-center gap-[5px] rounded-full bg-accent/20 px-2.5 py-[5px] text-[12.5px] font-extrabold text-primary">
          <i className="ti ti-coin" /> 1.240
        </span>
        <span className="grid h-[30px] w-[30px] flex-none place-items-center rounded-full bg-secondary text-[12px] font-bold text-deep">WS</span>
      </div>

      {/* ---------- MAIN ---------- */}
      <main className="flex-1 overflow-x-clip">
        {/* Lebar konten mengikuti layar desktop 1366–1920px: padding aman 24px
            kiri-kanan, dibatasi 1872px (= 1920 − 2×24) agar tepat penuh di 1080p. */}
        <div className="mx-auto max-w-[1872px] px-6 pb-[104px] pt-6 lg:pb-[90px] lg:pt-11">{children}</div>
      </main>

      {/* ---------- MOBILE "LAINNYA" SHEET ---------- */}
      {sheetOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu lainnya">
          <button aria-label="Tutup menu" onClick={() => setSheetOpen(false)} className="absolute inset-0 bg-deep/45 backdrop-blur-sm animate-fade" />
          <div className="absolute inset-x-0 bottom-0 rounded-t-[22px] border-t border-line bg-white p-4 pb-6 shadow-[0_-20px_50px_rgba(39,51,56,.2)]">
            <div className="mx-auto mb-3 h-1.5 w-11 rounded-full bg-line2" />
            <div className="mb-2 px-1 text-[12px] font-bold uppercase tracking-[.06em] text-muted">Fitur lainnya</div>
            <div className="grid grid-cols-2 gap-2">
              {SHEET_ITEMS.map((m) => {
                const on = pathname.startsWith(m.href);
                return (
                  <Link
                    key={m.href}
                    href={m.href}
                    onClick={() => setSheetOpen(false)}
                    className={`flex items-center gap-2.5 rounded-[13px] border p-2.5 ${on ? "border-primary bg-leaf" : "border-line bg-white"}`}
                  >
                    <span className="grid h-9 w-9 flex-none place-items-center rounded-[10px] bg-leaf text-[18px] text-primary">
                      <i className={`ti ${m.icon}`} />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-bold text-deep">{m.label}</span>
                      <span className="block truncate text-[11px] text-muted">{m.desc}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ---------- MOBILE BOTTOM NAV ---------- */}
      <div className="fixed inset-x-0 bottom-0 z-50 flex border-t border-line bg-white px-1.5 pb-2.5 pt-2 lg:hidden">
        {TAB_ITEMS.map((t) => {
          const on = t.sheet ? sheetOpen || SHEET_PATHS.some((p) => pathname.startsWith(p)) : isActive(t.href);
          const inner = (
            <>
              {t.center ? (
                <span className="-mt-2.5 grid h-[38px] w-[46px] place-items-center rounded-xl bg-accent text-accent-ink shadow-[0_6px_14px_rgba(156,176,128,.5)]">
                  <i className={`ti ${t.icon} text-[21px]`} />
                </span>
              ) : (
                <span className={`grid h-[30px] w-10 place-items-center rounded-[10px] ${on ? "bg-leaf text-primary" : "bg-transparent text-soft"}`}>
                  <i className={`ti ${t.icon} text-[21px]`} />
                </span>
              )}
              <span className={`text-[10px] font-bold ${on ? "text-primary" : "text-soft"}`}>{t.label}</span>
            </>
          );
          return t.sheet ? (
            <button
              key={t.href}
              onClick={() => setSheetOpen((o) => !o)}
              aria-expanded={sheetOpen}
              className="flex flex-1 cursor-pointer flex-col items-center gap-[3px] border-none bg-transparent py-1"
            >
              {inner}
            </button>
          ) : (
            <Link key={t.href} href={t.href} onClick={() => setSheetOpen(false)} className="flex flex-1 flex-col items-center gap-[3px] py-1">
              {inner}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
