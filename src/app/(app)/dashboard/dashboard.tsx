"use client";

import { useMemo, useState } from "react";
import { endOfWeek, format, parseISO, startOfWeek } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { fmtRp } from "@/src/lib/data";

// ---------------------------------------------------------------------------
// Data demo (statis, konsisten dengan halaman lain)
// ---------------------------------------------------------------------------

const SALDO_KOIN = 1240;
const COIN_RATE = 100; // Rp per Luku Coin

// Riwayat setoran selesai, terbaru dulu. Setiap entri membawa detail penuh
// (jenis + berat, titik setor, tanggal ISO, koin) — kartu riwayat mengelompokkan
// ulang daftar ini per minggu / per bulan tanpa menduplikasi data.
type Deposit = {
  date: string; // ISO yyyy-MM-dd
  kind: string;
  weight: number; // kg
  tps: string;
  coin: number;
  icon: string; // ti-* glyph
};

const history: Deposit[] = [
  {
    date: "2026-07-08",
    kind: "PET",
    weight: 3.2,
    tps: "Bank Sampah Melati",
    coin: 48,
    icon: "ti-bottle",
  },
  {
    date: "2026-07-04",
    kind: "Kardus",
    weight: 4.5,
    tps: "TPS3R Sari Tani",
    coin: 36,
    icon: "ti-package",
  },
  {
    date: "2026-06-27",
    kind: "Organik",
    weight: 5.1,
    tps: "TPS3R Sari Tani",
    coin: 26,
    icon: "ti-plant-2",
  },
  {
    date: "2026-06-24",
    kind: "HDPE",
    weight: 2.1,
    tps: "Bank Sampah Melati",
    coin: 32,
    icon: "ti-bucket",
  },
  {
    date: "2026-06-17",
    kind: "Kertas",
    weight: 3.8,
    tps: "Bank Sampah Lestari",
    coin: 28,
    icon: "ti-notes",
  },
  {
    date: "2026-06-10",
    kind: "Kaleng Aluminium",
    weight: 1.6,
    tps: "Bank Sampah Melati",
    coin: 40,
    icon: "ti-recycle",
  },
];

const totalKg = history.reduce((s, h) => s + h.weight, 0);

// Kelompokkan riwayat per minggu (Senin–Minggu) atau per bulan; urutan input
// (terbaru dulu) dipertahankan sehingga grup terbaru selalu di atas.
function groupHistory(mode: "minggu" | "bulan") {
  const groups: { key: string; label: string; items: Deposit[] }[] = [];
  for (const h of history) {
    const d = parseISO(h.date);
    const key =
      mode === "minggu"
        ? format(startOfWeek(d, { weekStartsOn: 1 }), "yyyy-MM-dd")
        : format(d, "yyyy-MM");
    const g = groups.find((x) => x.key === key);
    if (g) {
      g.items.push(h);
      continue;
    }
    const label =
      mode === "minggu"
        ? `${format(startOfWeek(d, { weekStartsOn: 1 }), "d MMM", { locale: localeId })} – ${format(endOfWeek(d, { weekStartsOn: 1 }), "d MMM yyyy", { locale: localeId })}`
        : format(d, "MMMM yyyy", { locale: localeId });
    groups.push({ key, label, items: [h] });
  }
  return groups;
}

// Kalender Juli 2026, wilayah Ubung: truk DLH tiap Senin, bank sampah tiap
// Kamis. "Hari ini" = 18 Juli (Sabtu).
const CAL = { year: 2026, month: 6, days: 31, offset: 2, today: 18 };
const isPickupDay = (d: number) => {
  const dow = new Date(CAL.year, CAL.month, d).getDay();
  return dow === 1 || dow === 4;
};
const pickupInfo = (d: number) =>
  new Date(CAL.year, CAL.month, d).getDay() === 1
    ? {
        via: "Truk DLH Kota Denpasar",
        route: "Rute Ubung Kaja",
        time: "06.00–09.00",
      }
    : {
        via: "Bank Sampah Melati",
        route: "Penjemputan wilayah Ubung",
        time: "08.00–11.00",
      };
const upcomingPickups = Array.from(
  { length: CAL.days },
  (_, i) => i + 1,
).filter((d) => d > CAL.today && isPickupDay(d));

// Badge & pencapaian versi ringkas — 3 badge yang diraih + 3 pencapaian,
// semuanya berikon medali. Angka konsisten dengan leaderboard (96,5 kg).
const myBadges = [
  { icon: "ti-medal", name: "Setoran Pertama" },
  { icon: "ti-medal-2", name: "10 Kg Pertama" },
  { icon: "ti-medal", name: "Rutin 4 Minggu" },
];
const achievements = [
  {
    icon: "ti-medal",
    title: "Kolektor 96,5 kg",
    desc: "Total sampah yang sudah disetor",
  },
  {
    icon: "ti-medal-2",
    title: "5 jenis dipilah",
    desc: "PET, kardus, organik, HDPE, kertas",
  },
  {
    icon: "ti-medal",
    title: "6 minggu beruntun",
    desc: "Streak setoran mingguan masih aktif",
  },
];
const medalCls = [
  "bg-primary text-white",
  "bg-secondary text-white",
  "bg-mint text-accent-ink",
];

const banks = ["BCA", "BRI", "BNI", "Mandiri", "CIMB Niaga", "BPD Bali"];

const leaders = [
  {
    name: "Ni Made Ayu",
    area: "Padangsambian",
    kg: 128.4,
    koin: 1980,
    saldo: 152000,
    me: false,
  },
  {
    name: "Wayan Sukra",
    area: "Ubung",
    kg: 96.5,
    koin: 1240,
    saldo: 98000,
    me: true,
  },
  {
    name: "Kadek Rian",
    area: "Denpasar Timur",
    kg: 88.2,
    koin: 1105,
    saldo: 80000,
    me: false,
  },
  {
    name: "Putu Eka",
    area: "Sanur",
    kg: 74.9,
    koin: 940,
    saldo: 61500,
    me: false,
  },
  {
    name: "Komang Sri",
    area: "Renon",
    kg: 63.3,
    koin: 812,
    saldo: 45000,
    me: false,
  },
];

// Pseudo-QR untuk demo: tiga finder pattern sungguhan + modul data
// deterministik dari ID (xorshift), cukup meyakinkan tanpa library QR.
function qrModules(seed: string, n = 21): boolean[][] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++)
    h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const rand = () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return (h >>> 0) / 4294967296;
  };
  const g: boolean[][] = Array.from({ length: n }, () => Array(n).fill(false));
  const finder = (r: number, c: number) => {
    for (let i = 0; i < 7; i++)
      for (let j = 0; j < 7; j++) {
        const ring = Math.max(Math.abs(i - 3), Math.abs(j - 3));
        g[r + i][c + j] = ring === 3 || ring <= 1;
      }
  };
  finder(0, 0);
  finder(0, n - 7);
  finder(n - 7, 0);
  const inFinder = (r: number, c: number) =>
    (r < 8 && c < 8) || (r < 8 && c >= n - 8) || (r >= n - 8 && c < 8);
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++) if (!inFinder(r, c)) g[r][c] = rand() > 0.52;
  return g;
}

const USER_ID = "LK-DPS-0812-7743";
const QR = qrModules(USER_ID);

const card = "rounded-2xl border border-line bg-white";
const field =
  "w-full rounded-[11px] border border-line2 bg-white px-3 py-2.5 text-[13px] font-semibold text-ink outline-none transition focus:border-secondary";
const fieldLabel =
  "text-[10.5px] font-bold uppercase tracking-[.06em] text-soft";
const fmt1 = (n: number) =>
  n.toLocaleString("id-ID", { minimumFractionDigits: 1 });

export default function DashboardPage() {
  // 1 · Ringkasan keuangan
  const [period, setPeriod] = useState<"bulan" | "tahun">("bulan");
  const [tukarOpen, setTukarOpen] = useState(false);
  const [tukarSent, setTukarSent] = useState(false);
  const [bank, setBank] = useState(banks[0]);
  const [rek, setRek] = useState("");
  const [koin, setKoin] = useState("1000");
  const koinNum = parseInt(koin || "0", 10);
  const tukarValid = koinNum >= 500 && koinNum <= SALDO_KOIN && rek.length >= 6;

  // 2 · Riwayat setoran (kelompok mingguan/bulanan + baris yang terbuka)
  const [mode, setMode] = useState<"minggu" | "bulan">("minggu");
  const [open, setOpen] = useState<string | null>(history[0].date);
  const groups = useMemo(() => groupHistory(mode), [mode]);

  // 3 · Manajemen profil
  const [editing, setEditing] = useState(false);
  const [profil, setProfil] = useState({
    nama: "Wayan Sukra",
    telp: "0812-3456-7743",
    alamat: "Jl. Cokroaminoto No. 88, Ubung, Denpasar Utara",
  });

  // 4 · Jadwal & penjemputan
  const [selDay, setSelDay] = useState(upcomingPickups[0]);
  const selInfo = pickupInfo(selDay);

  // 5 · Leaderboard
  const [sortBy, setSortBy] = useState<"kg" | "koin" | "saldo">("kg");
  const sorted = useMemo(
    () => [...leaders].sort((a, b) => b[sortBy] - a[sortBy]),
    [sortBy],
  );

  const closeTukar = () => {
    setTukarOpen(false);
    setTukarSent(false);
  };

  return (
    <div className="animate-fade">
      <div className="text-[13px] font-semibold text-muted">
        Selamat datang kembali,
      </div>
      <div className="text-[clamp(24px,3vw,32px)] font-extrabold tracking-[-.02em] text-deep">
        Halo, Wayan 👋
      </div>

      {/* ================= 1 · RINGKASAN KEUANGAN ================= */}
      <div className="relative mt-6 overflow-hidden rounded-[20px] bg-primary p-[clamp(22px,3vw,30px)] text-[#ECF0EA]">
        {/* lingkaran solid transparan sebagai aksen — flat, bukan gradient */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-14 -top-20 h-56 w-56 rounded-full bg-mint/10"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-white/[.05]"
        />
        <div className="relative grid gap-7 lg:grid-cols-[1.1fr_1.1fr_auto] lg:items-center">
          <div>
            <div className="text-[11.5px] font-bold uppercase tracking-[.08em] text-[#A9B6A6]">
              Saldo Luku Coin
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-[clamp(30px,3.4vw,38px)] font-extrabold leading-none tracking-[-.02em] text-white tabular-nums">
                {SALDO_KOIN.toLocaleString("id-ID")}
              </span>
              <span className="text-[14px] font-bold text-mint">koin</span>
            </div>
            <div className="mt-2 max-w-[300px] text-[12.5px] leading-[1.5] text-[#CBD6C5]">
              ≈ {fmtRp(SALDO_KOIN * COIN_RATE)} — dapat dicairkan menjadi saldo
              rekening bank di seluruh Indonesia.
            </div>
          </div>

          <div className="lg:border-l lg:border-white/[.12] lg:pl-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[11.5px] font-bold uppercase tracking-[.08em] text-[#A9B6A6]">
                Total pendapatan
              </span>
              <span className="flex rounded-full bg-white/[.1] p-[3px]">
                {(
                  [
                    ["bulan", "Bulan ini"],
                    ["tahun", "2026"],
                  ] as const
                ).map(([p, label]) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPeriod(p)}
                    aria-pressed={period === p}
                    className={`cursor-pointer rounded-full px-2.5 py-[3px] text-[10.5px] font-bold transition ${
                      period === p
                        ? "bg-mint text-accent-ink"
                        : "text-[#CBD6C5] hover:text-white"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </span>
            </div>
            <div
              key={period}
              className="mt-1.5 animate-fade text-[clamp(24px,2.6vw,30px)] font-extrabold leading-none tracking-[-.02em] text-white tabular-nums"
            >
              {fmtRp(period === "bulan" ? 38400 : 364200)}
            </div>
            <div className="mt-2 text-[12.5px] text-[#CBD6C5]">
              Akumulasi penukaran Luku Coin → rupiah
            </div>
          </div>

          <div className="flex flex-col gap-2 lg:items-end">
            <button
              type="button"
              onClick={() => setTukarOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-accent px-6 py-[13px] text-[15px] font-bold text-accent-ink shadow-[0_10px_26px_rgba(17,23,25,.3)] transition duration-300 hover:-translate-y-0.5 active:scale-[.97]"
            >
              <i className="ti ti-transfer" /> Tukar Koin
            </button>
            <span className="text-[11px] text-[#A9B6A6]">
              BCA · BRI · BNI · Mandiri · & bank lainnya
            </span>
          </div>
        </div>
      </div>

      {/* ================= 2 · RIWAYAT + 4 · JADWAL ================= */}
      {/* Tanpa items-start: kedua kartu meregang setinggi baris, jadi kartu
          riwayat turun rata dengan kartu jadwal dan tidak menyisakan celah di
          atas baris profil. Daftarnya yang menggulung, bukan kartunya. */}
      <div className="mt-[18px] grid grid-cols-1 gap-[18px] lg:grid-cols-2">
        {/* — Riwayat setoran: toggle mingguan/bulanan, baris expandable — */}
        <div className={`${card} flex flex-col p-5`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[15px] font-bold text-deep">
                Riwayat setoran
              </div>
              <div className="mt-0.5 text-[12px] text-muted">
                Total{" "}
                <strong className="font-extrabold text-primary">
                  {fmt1(totalKg)} kg
                </strong>{" "}
                · {history.length} setoran selesai
              </div>
            </div>
            <div className="flex rounded-full bg-leaf p-1">
              {(
                [
                  ["minggu", "Mingguan"],
                  ["bulan", "Bulanan"],
                ] as const
              ).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  aria-pressed={mode === m}
                  className={`cursor-pointer rounded-full px-3.5 py-[5px] text-[12px] font-bold transition ${
                    mode === m
                      ? "bg-primary text-white shadow-[0_4px_10px_rgba(43,87,72,.25)]"
                      : "text-muted hover:text-primary"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div
            key={mode}
            className="no-scrollbar mt-4 h-[336px] min-h-0 flex-1 animate-fade space-y-4 overflow-y-auto lg:h-auto"
          >
            {groups.map((g) => {
              const kg = g.items.reduce((s, x) => s + x.weight, 0);
              const coins = g.items.reduce((s, x) => s + x.coin, 0);
              return (
                <div key={g.key}>
                  <div className="flex items-baseline justify-between gap-3 px-0.5">
                    <span className="text-[11.5px] font-bold uppercase tracking-[.07em] text-muted">
                      {g.label}
                    </span>
                    <span className="text-[11.5px] font-bold text-soft tabular-nums">
                      {fmt1(kg)} kg · +{coins} koin
                    </span>
                  </div>
                  <div className="mt-2 overflow-hidden rounded-[14px] border border-line">
                    {g.items.map((h, i) => {
                      const opened = open === h.date;
                      return (
                        <div
                          key={h.date}
                          className={i ? "border-t border-divide" : ""}
                        >
                          <button
                            type="button"
                            onClick={() => setOpen(opened ? null : h.date)}
                            aria-expanded={opened}
                            className="flex w-full cursor-pointer items-center gap-3 px-3.5 py-3 text-left transition hover:bg-leaf/60"
                          >
                            <span className="grid h-9 w-9 flex-none place-items-center rounded-[10px] bg-leaf text-[17px] text-primary">
                              <i className={`ti ${h.icon}`} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[13.5px] font-bold text-ink">
                                {h.kind} · {fmt1(h.weight)} kg
                              </span>
                              <span className="mt-0.5 block truncate text-[11.5px] text-muted">
                                {h.tps} ·{" "}
                                {format(parseISO(h.date), "d MMM yyyy", {
                                  locale: localeId,
                                })}
                              </span>
                            </span>
                            <span className="flex-none text-[13px] font-extrabold text-primary tabular-nums">
                              +{h.coin}
                            </span>
                            <i
                              className={`ti ti-chevron-down flex-none text-[14px] text-soft transition-transform duration-200 ${opened ? "rotate-180" : ""}`}
                            />
                          </button>
                          {opened && (
                            <div className="animate-fade grid grid-cols-2 gap-x-4 gap-y-3 border-t border-divide bg-leaf/40 px-3.5 py-3.5">
                              <div className="col-span-2 flex items-center gap-2">
                                <span className="rounded-full bg-leaf px-2.5 py-[3px] text-[11px] font-extrabold text-primary">
                                  Selesai
                                </span>
                                <span className="text-[11.5px] text-muted">
                                  Ditimbang & diverifikasi petugas
                                </span>
                              </div>
                              <div>
                                <div className={fieldLabel}>Tanggal</div>
                                <div className="mt-0.5 text-[12.5px] font-semibold text-ink">
                                  {format(
                                    parseISO(h.date),
                                    "EEEE, d MMMM yyyy",
                                    { locale: localeId },
                                  )}
                                </div>
                              </div>
                              <div>
                                <div className={fieldLabel}>Jenis sampah</div>
                                <div className="mt-0.5 text-[12.5px] font-semibold text-ink">
                                  {h.kind} · {fmt1(h.weight)} kg
                                </div>
                              </div>
                              <div>
                                <div className={fieldLabel}>Titik setor</div>
                                <div className="mt-0.5 text-[12.5px] font-semibold text-ink">
                                  {h.tps}
                                </div>
                              </div>
                              <div>
                                <div className={fieldLabel}>Luku Coin</div>
                                <div className="mt-0.5 text-[12.5px] font-extrabold text-primary tabular-nums">
                                  +{h.coin} koin
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* — Kolom kanan: kalender penjemputan + badge ringkas — */}
        <div className="flex flex-col gap-[18px]">
          {/* Kalender Penjemputan: jadwal truk / petugas bank sampah di area
              penyetor; hanya hari pickup yang bisa diklik. */}
          <div className={`${card} p-5`}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[15px] font-bold text-deep">
                  Kalender Penjemputan
                </div>
                <div className="mt-0.5 text-[12px] text-muted">
                  {format(new Date(CAL.year, CAL.month, 1), "MMMM yyyy", {
                    locale: localeId,
                  })}{" "}
                  · wilayah Ubung
                </div>
              </div>
              <span className="flex items-center gap-1.5 rounded-full bg-leaf px-[9px] py-1 text-[11.5px] font-bold text-primary">
                <span className="h-[7px] w-[7px] rounded-full bg-secondary" />
                Sen & Kam
              </span>
            </div>

            <div className="mt-4 grid grid-cols-7 gap-1 text-center">
              {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d) => (
                <span
                  key={d}
                  className="py-1 text-[10.5px] font-bold uppercase tracking-[.04em] text-soft"
                >
                  {d}
                </span>
              ))}
              {Array.from({ length: CAL.offset }).map((_, i) => (
                <span key={`blank-${i}`} />
              ))}
              {Array.from({ length: CAL.days }, (_, i) => i + 1).map((d) => {
                const pickup = isPickupDay(d);
                const sel = selDay === d;
                const today = d === CAL.today;
                return (
                  <button
                    key={d}
                    type="button"
                    disabled={!pickup}
                    onClick={() => setSelDay(d)}
                    aria-pressed={sel}
                    className={`relative grid h-9 place-items-center rounded-[10px] text-[12.5px] font-semibold transition ${
                      sel
                        ? "bg-primary text-white shadow-[0_4px_10px_rgba(43,87,72,.3)]"
                        : pickup
                          ? "cursor-pointer bg-leaf text-primary hover:bg-mint/40"
                          : "text-soft"
                    } ${today && !sel ? "ring-1 ring-secondary" : ""}`}
                  >
                    {d}
                    {pickup && !sel && (
                      <span
                        aria-hidden
                        className="absolute bottom-1 h-1 w-1 rounded-full bg-secondary"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div
              key={selDay}
              className="mt-3 animate-fade rounded-[13px] bg-leaf/60 px-3.5 py-3"
            >
              <div className="text-[12.5px] font-bold text-deep">
                {format(
                  new Date(CAL.year, CAL.month, selDay),
                  "EEEE, d MMMM yyyy",
                  { locale: localeId },
                )}
              </div>
              <div className="mt-0.5 text-[12px] text-muted">
                {selInfo.via} · {selInfo.route} · {selInfo.time}
              </div>
            </div>
          </div>

          {/* Badge & Pencapaian ringkas: 3 badge + 3 pencapaian, ikon medali. */}
          <div className={`${card} p-5`}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[15px] font-bold text-deep">
                  Badge & Pencapaian
                </div>
                <div className="mt-0.5 text-[12px] text-muted">
                  Apresiasi karena rajin menyetor sampah
                </div>
              </div>
              <span className="flex items-center gap-1.5 rounded-full bg-leaf px-[9px] py-1 text-[11.5px] font-bold text-primary">
                <i className="ti ti-medal text-[14px]" /> 3 badge
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {myBadges.map((b) => (
                <div
                  key={b.name}
                  className="flex flex-col items-center gap-1.5 rounded-[14px] bg-leaf px-2 py-3.5 text-center transition duration-200 hover:-translate-y-0.5"
                >
                  <i className={`ti ${b.icon} text-[26px] text-primary`} />
                  <span className="text-[11px] font-bold leading-[1.3] text-deep">
                    {b.name}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2.5 border-t border-divide pt-4">
              {achievements.map((a, i) => (
                <div
                  key={a.title}
                  className="flex items-center gap-3 rounded-[13px] border border-line px-3 py-2.5 transition hover:bg-leaf/40"
                >
                  <span
                    className={`grid h-9 w-9 flex-none place-items-center rounded-full text-[18px] ${medalCls[i]}`}
                  >
                    <i className={`ti ${a.icon}`} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13px] font-bold text-ink">
                      {a.title}
                    </div>
                    <div className="text-[11.5px] text-muted">{a.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ================= 3 · PROFIL + 5 · LEADERBOARD ================= */}
      <div className="mt-[18px] grid grid-cols-1 gap-[18px] lg:grid-cols-2">
        {/* — Manajemen profil: data diri + QR lapangan — */}
        <div className={`${card} p-5`}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-[15px] font-bold text-deep">
                Manajemen Profil
              </div>
              <div className="mt-0.5 text-[12px] text-muted">
                Data diri penyetor & ID lapangan
              </div>
            </div>
            <button
              type="button"
              onClick={() => setEditing((e) => !e)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-[6px] text-[12px] font-bold transition ${
                editing
                  ? "bg-primary text-white"
                  : "border border-line2 text-primary hover:bg-leaf"
              }`}
            >
              <i className={`ti ${editing ? "ti-check" : "ti-pencil"}`} />
              {editing ? "Simpan" : "Ubah"}
            </button>
          </div>

          <div className="mt-4 grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div className="space-y-3.5">
              {(
                [
                  ["nama", "Nama lengkap", "text"],
                  ["telp", "Nomor telepon aktif", "tel"],
                  ["alamat", "Alamat rumah", "text"],
                ] as const
              ).map(([key, label, type]) => (
                <div key={key}>
                  <div className={fieldLabel}>{label}</div>
                  {editing ? (
                    <input
                      type={type}
                      value={profil[key]}
                      onChange={(e) =>
                        setProfil((p) => ({ ...p, [key]: e.target.value }))
                      }
                      className={`${field} mt-1`}
                    />
                  ) : (
                    <div className="mt-0.5 text-[13.5px] font-semibold leading-[1.5] text-ink">
                      {profil[key]}
                    </div>
                  )}
                </div>
              ))}
              <div className="flex items-center gap-2 rounded-[12px] bg-leaf/50 px-3 py-2.5 text-[11.5px] leading-[1.5] text-muted">
                <i className="ti ti-shield-check flex-none text-[15px] text-secondary" />
                Data hanya dipakai untuk koordinasi penjemputan & verifikasi
                setoran.
              </div>
            </div>

            <div className="flex flex-col items-center gap-2.5 self-start rounded-[16px] border border-line bg-leaf/40 p-4">
              <div className="rounded-[12px] border border-line bg-white p-2.5">
                <svg
                  viewBox="0 0 21 21"
                  className="h-[108px] w-[108px]"
                  shapeRendering="crispEdges"
                  role="img"
                  aria-label={`QR ID penyetor ${USER_ID}`}
                >
                  {QR.map((row, r) =>
                    row.map((on, c) =>
                      on ? (
                        <rect
                          key={`${r}-${c}`}
                          x={c}
                          y={r}
                          width="1"
                          height="1"
                          className="fill-deep"
                        />
                      ) : null,
                    ),
                  )}
                </svg>
              </div>
              <div className="text-[12px] font-extrabold tracking-[.06em] text-deep tabular-nums">
                {USER_ID}
              </div>
              <div className="max-w-[150px] text-center text-[10.5px] leading-[1.5] text-muted">
                Tunjukkan ke petugas pengepul saat serah terima sampah
              </div>
            </div>
          </div>
        </div>

        {/* — Leaderboard penyetor aktif — */}
        <div className={`${card} p-5`}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-[15px] font-bold text-deep">Leaderboard</div>
              <div className="mt-0.5 text-[12px] text-muted">
                Penyetor sampah paling aktif · Denpasar
              </div>
            </div>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-leaf text-[18px] text-primary">
              <i className="ti ti-trophy" />
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {(
              [
                ["kg", "Berat setor"],
                ["koin", "Luku Coin"],
                ["saldo", "Saldo ditarik"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setSortBy(k)}
                aria-pressed={sortBy === k}
                className={`cursor-pointer rounded-full px-3 py-[5px] text-[12px] font-bold transition ${
                  sortBy === k
                    ? "bg-primary text-white shadow-[0_4px_10px_rgba(43,87,72,.25)]"
                    : "bg-leaf text-muted hover:text-primary"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div key={sortBy} className="mt-3.5 animate-fade space-y-1.5">
            {sorted.map((p, i) => {
              const rankCls =
                i === 0
                  ? "bg-primary text-white"
                  : i === 1
                    ? "bg-secondary text-white"
                    : i === 2
                      ? "bg-mint text-accent-ink"
                      : "bg-leaf text-primary";
              const primary =
                sortBy === "kg"
                  ? `${fmt1(p.kg)} kg`
                  : sortBy === "koin"
                    ? `${p.koin.toLocaleString("id-ID")} koin`
                    : fmtRp(p.saldo);
              const secondary =
                sortBy === "kg"
                  ? `${p.koin.toLocaleString("id-ID")} koin · ${fmtRp(p.saldo)}`
                  : sortBy === "koin"
                    ? `${fmt1(p.kg)} kg · ${fmtRp(p.saldo)}`
                    : `${fmt1(p.kg)} kg · ${p.koin.toLocaleString("id-ID")} koin`;
              return (
                <div
                  key={p.name}
                  className={`flex items-center gap-3 rounded-[13px] px-3 py-2.5 transition ${
                    p.me ? "border border-line2 bg-leaf/60" : "hover:bg-leaf/40"
                  }`}
                >
                  <span
                    className={`grid h-7 w-7 flex-none place-items-center rounded-full text-[12px] font-extrabold ${rankCls}`}
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-[13.5px] font-bold text-ink">
                        {p.name}
                      </span>
                      {p.me && (
                        <span className="flex-none rounded-full bg-primary px-1.5 py-px text-[9.5px] font-extrabold text-white">
                          KAMU
                        </span>
                      )}
                    </div>
                    <div className="truncate text-[11px] text-muted">
                      {p.area}
                    </div>
                  </div>
                  <div className="flex-none text-right">
                    <div className="text-[13.5px] font-extrabold text-deep tabular-nums">
                      {primary}
                    </div>
                    <div className="text-[10.5px] text-soft tabular-nums">
                      {secondary}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================= MODAL TUKAR KOIN ================= */}
      {tukarOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-deep/50 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={closeTukar}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Tukar Luku Coin"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] animate-fade rounded-t-[24px] bg-white p-6 shadow-[0_40px_100px_rgba(39,51,56,.4)] sm:rounded-[24px]"
          >
            {tukarSent ? (
              <div className="text-center">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-leaf text-[34px] text-primary">
                  <i className="ti ti-circle-check" />
                </span>
                <div className="mt-4 text-[19px] font-extrabold tracking-[-.01em] text-deep">
                  Penukaran diproses!
                </div>
                <p className="mx-auto mt-2 max-w-[300px] text-[13.5px] leading-[1.6] text-muted">
                  {koinNum.toLocaleString("id-ID")} koin ≈{" "}
                  <strong className="font-extrabold text-primary">
                    {fmtRp(koinNum * COIN_RATE)}
                  </strong>{" "}
                  akan masuk ke rekening {bank} ••{rek.slice(-4)} maksimal 1×24
                  jam.
                </p>
                <button
                  type="button"
                  onClick={closeTukar}
                  className="mt-5 w-full cursor-pointer rounded-[13px] bg-primary py-3 text-[14.5px] font-bold text-white transition hover:bg-deep"
                >
                  Selesai
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[18px] font-extrabold tracking-[-.01em] text-deep">
                      Tukar Luku Coin
                    </div>
                    <div className="mt-1 text-[12.5px] leading-[1.55] text-muted">
                      Cairkan koin ke rekening bank di seluruh Indonesia. 1 koin
                      = {fmtRp(COIN_RATE)}.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={closeTukar}
                    aria-label="Tutup"
                    className="grid h-9 w-9 flex-none cursor-pointer place-items-center rounded-full border border-line bg-white text-[18px] text-deep transition hover:bg-leaf"
                  >
                    <i className="ti ti-x" />
                  </button>
                </div>

                <div className="mt-5 space-y-3.5">
                  <label className="block">
                    <span className={fieldLabel}>Bank tujuan</span>
                    <select
                      value={bank}
                      onChange={(e) => setBank(e.target.value)}
                      className={`${field} mt-1 cursor-pointer`}
                    >
                      {banks.map((b) => (
                        <option key={b}>{b}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className={fieldLabel}>Nomor rekening</span>
                    <input
                      inputMode="numeric"
                      placeholder="cth. 7740123456"
                      value={rek}
                      onChange={(e) =>
                        setRek(e.target.value.replace(/\D/g, ""))
                      }
                      className={`${field} mt-1`}
                    />
                  </label>
                  <label className="block">
                    <span className={fieldLabel}>Jumlah koin</span>
                    <div className="relative mt-1">
                      <input
                        type="number"
                        min={500}
                        max={SALDO_KOIN}
                        value={koin}
                        onChange={(e) => setKoin(e.target.value)}
                        className={`${field} pr-24`}
                      />
                      <button
                        type="button"
                        onClick={() => setKoin(String(SALDO_KOIN))}
                        className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-leaf px-2.5 py-1 text-[10.5px] font-extrabold text-primary transition hover:bg-mint/40"
                      >
                        MAKS
                      </button>
                    </div>
                    <div className="mt-1.5 flex justify-between text-[11.5px]">
                      <span className="text-muted">
                        Kamu terima:{" "}
                        <strong className="font-extrabold text-primary tabular-nums">
                          {fmtRp(Math.max(koinNum, 0) * COIN_RATE)}
                        </strong>
                      </span>
                      <span className="text-soft tabular-nums">
                        Saldo: {SALDO_KOIN.toLocaleString("id-ID")} koin
                      </span>
                    </div>
                  </label>
                </div>

                <button
                  type="button"
                  disabled={!tukarValid}
                  onClick={() => setTukarSent(true)}
                  className="mt-5 w-full cursor-pointer rounded-[13px] bg-primary py-3 text-[14.5px] font-bold text-white transition hover:bg-deep disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Tukar sekarang
                </button>
                <div className="mt-2.5 text-center text-[11px] text-soft">
                  Minimal penukaran 500 koin · diproses maks. 1×24 jam · tanpa
                  biaya admin
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
