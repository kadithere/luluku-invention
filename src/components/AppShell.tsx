"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Photo from "@/src/components/Photo";
import Icon from "@/src/components/Icon";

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

const MORE_ITEMS: NavDef[] = [
  { href: "/marketplace", label: "Toko", icon: "ti-building-store" },
  { href: "/kalkulator", label: "Kalkulator Sampah", icon: "ti-calculator" },
  { href: "/karbon", label: "Karbon Tracking", icon: "ti-plant-2" },
  { href: "/lapor", label: "Lapor Sampah Liar", icon: "ti-flag-3" },
  { href: "/bot", label: "Luku Bot AI", icon: "ti-robot" },
];

function NavSection({
  title,
  items,
  pathname,
  onNavigate,
}: {
  title: string;
  items: NavDef[];
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <>
      <div className="mb-1.5 px-3 text-[11px] font-bold uppercase tracking-[.08em] text-muted">
        {title}
      </div>
      <div className="flex flex-col gap-[3px]">
        {items.map((n) => {
          const on = pathname.startsWith(n.href);
          return (
            <Link
              key={n.href}
              href={n.href}
              onClick={onNavigate}
              className={`flex items-center gap-[10px] rounded-[10px] px-3 py-[9px] text-sm font-bold ${on ? "bg-leaf text-primary" : "text-[#3E4B54] hover:bg-leaf hover:text-primary"}`}
            >
              <Icon n={n.icon} className={`text-[18px]`} />
              {n.label}
            </Link>
          );
        })}
      </div>
    </>
  );
}

function SidebarFooter({
  onNavigate,
  showSetor = true,
}: {
  onNavigate?: () => void;
  showSetor?: boolean;
}) {
  return (
    <div className="flex-none border-t border-line p-3">
      {showSetor && (
        <Link
          href="/setor"
          onClick={onNavigate}
          className="flex items-center justify-center gap-[7px] rounded-[10px] bg-gold px-4 py-2.5 text-sm font-bold text-white shadow-[0_6px_16px_rgba(228,176,40,.4)]"
        >
          <Icon n="scan" className="text-white" />
          <span className="text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]">
            Setor Sampah
          </span>
        </Link>
      )}
      <div
        className={`${showSetor ? "mt-3 " : ""}flex items-center gap-2.5 rounded-[12px] bg-leaf/60 p-2.5`}
      >
        <span className="relative grid h-[34px] w-[34px] flex-none place-items-center overflow-hidden rounded-full bg-primary text-[13px] font-bold text-white">
          <Photo
            src="/images/leaders/DanielAbou.jpeg"
            alt="Daniel Abou"
            sizes="34px"
            fallback={<>DA</>}
          />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[13px] font-bold text-deep">
            Daniel Abou
          </span>
          <span className="flex items-center gap-1 text-[11.5px] font-extrabold text-primary">
            <Icon n="coin" /> 1.240 Luku Coin
          </span>
        </span>
      </div>
    </div>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Kunci scroll halaman + tutup drawer dengan tombol Escape selama drawer terbuka.
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-page">
      {/* ---------- DESKTOP SIDEBAR ---------- */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] flex-col border-r border-line bg-white lg:flex">
        <div className="flex h-[66px] flex-none items-center border-b border-line px-5">
          <Link
            href="/"
            aria-label="Kembali ke halaman utama LULUKU"
            className="flex items-center gap-[9px]"
          >
            <Image
              src="/images/logo/logoluluku.svg"
              alt="Logo LULUKU"
              width={32}
              height={32}
              priority
              className="h-8 w-8 flex-none rounded-[9px] object-cover"
            />
            <span className="text-[19px] font-extrabold tracking-[-.02em] text-deep">
              LULUKU
            </span>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <NavSection
            title="Menu Utama"
            items={NAV_ITEMS}
            pathname={pathname}
          />
          <div className="mt-5">
            <NavSection
              title="Fitur Lainnya"
              items={MORE_ITEMS}
              pathname={pathname}
            />
          </div>
        </nav>

        <SidebarFooter />
      </aside>

      {/* ---------- MOBILE HEADER ---------- */}
      {/* Header + main digeser ke kanan saat drawer terbuka (efek "push"),
          selaras dengan panel yang meluncur masuk dari kiri. */}
      <div
        className={`flex flex-none items-center gap-2.5 bg-deep px-[18px] pb-3.5 pt-4 text-white transition-transform duration-300 ease-out lg:hidden ${menuOpen ? "translate-x-[280px]" : ""}`}
      >
        <button
          onClick={() => setMenuOpen(true)}
          aria-label="Buka menu navigasi"
          aria-expanded={menuOpen}
          className="grid h-[30px] w-[30px] flex-none cursor-pointer place-items-center rounded-lg border-none bg-white/10 text-[19px] text-white"
        >
          <Icon n="menu-2" />
        </button>
        <Link
          href="/"
          aria-label="Kembali ke halaman utama LULUKU"
          className="flex items-center gap-2.5"
        >
          <Image
            src="/images/logo/logoluluku.svg"
            alt="Logo LULUKU"
            width={30}
            height={30}
            priority
            className="h-[30px] w-[30px] flex-none rounded-lg object-cover"
          />
          <span className="text-[17px] font-extrabold tracking-[-.02em] text-white">
            LULUKU
          </span>
        </Link>
        <div className="ml-auto flex flex-none items-center gap-2">
          {/* Tombol Setor Sampah di samping profil — tampil di header tablet/mobile
              supaya aksi utama tak tersembunyi di dalam drawer. */}
          <Link
            href="/setor"
            aria-label="Setor Sampah"
            className="flex flex-none items-center gap-1.5 rounded-full bg-gold px-3 py-[6px] text-[12.5px] font-bold text-accent-ink shadow-[0_4px_12px_rgba(228,176,40,.45)]"
          >
            <Icon n="scan" className="text-[15px]" />
            <span className="hidden sm:inline">Setor Sampah</span>
            <span className="sm:hidden">Setor</span>
          </Link>
          <span className="relative grid h-[30px] w-[30px] flex-none place-items-center overflow-hidden rounded-full bg-secondary text-[12px] font-bold text-deep">
            <Photo
              src="/images/leaders/DanielAbou.jpeg"
              alt="Daniel Abou"
              sizes="30px"
              fallback={<>DA</>}
            />
          </span>
        </div>
      </div>

      {/* ---------- MOBILE DRAWER ---------- */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${menuOpen ? "" : "pointer-events-none"}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu navigasi"
        aria-hidden={!menuOpen}
      >
        <button
          aria-label="Tutup menu"
          tabIndex={menuOpen ? 0 : -1}
          onClick={closeMenu}
          className={`absolute inset-0 bg-deep/45 transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          className={`absolute inset-y-0 left-0 flex w-[280px] max-w-[85vw] flex-col bg-white shadow-[0_0_60px_rgba(39,51,56,.25)] transition-transform duration-300 ease-out ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="flex h-[62px] flex-none items-center justify-between border-b border-line pl-5 pr-3">
            <Link
              href="/"
              onClick={closeMenu}
              aria-label="Kembali ke halaman utama LULUKU"
              className="flex items-center gap-[9px]"
            >
              <Image
                src="/images/logo/logoluluku.svg"
                alt="Logo LULUKU"
                width={32}
                height={32}
                className="h-8 w-8 flex-none rounded-[9px] object-cover"
              />
              <span className="text-[18px] font-extrabold tracking-[-.02em] text-deep">
                LULUKU
              </span>
            </Link>
            <button
              onClick={closeMenu}
              aria-label="Tutup menu"
              tabIndex={menuOpen ? 0 : -1}
              className="grid h-[34px] w-[34px] cursor-pointer place-items-center rounded-[10px] border-none bg-leaf text-[19px] text-primary"
            >
              <Icon n="x" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-4">
            <NavSection
              title="Menu Utama"
              items={NAV_ITEMS}
              pathname={pathname}
              onNavigate={closeMenu}
            />
            <div className="mt-5">
              <NavSection
                title="Fitur Lainnya"
                items={MORE_ITEMS}
                pathname={pathname}
                onNavigate={closeMenu}
              />
            </div>
          </nav>

          <SidebarFooter onNavigate={closeMenu} showSetor={false} />
          <div className="flex-none pb-4 pt-1 text-center text-[11px] text-soft">
            © 2026 LULUKU · Going Green Through Smart Digital Solutions
          </div>
        </aside>
      </div>

      {/* ---------- MAIN ---------- */}
      <main
        className={`flex-1 overflow-x-clip transition-transform duration-300 ease-out lg:pl-[260px] ${menuOpen ? "translate-x-[280px] lg:translate-x-0" : ""}`}
      >
        {/* Lebar konten mengikuti layar desktop 1366–1920px: padding aman 24px
            kiri-kanan, dibatasi 1872px (= 1920 − 2×24) agar tepat penuh di 1080p. */}
        <div className="mx-auto max-w-[1872px] px-6 pb-8 pt-6 lg:pb-[90px] lg:pt-8">
          {children}
        </div>
      </main>
    </div>
  );
}
