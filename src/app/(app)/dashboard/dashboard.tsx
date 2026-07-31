"use client";

import { useMemo, useState } from "react";
import { endOfWeek, format, parseISO, startOfWeek } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { SCHED, buildIcs, fmtRp } from "@/src/lib/data";
import Photo from "@/src/components/Photo";
import Icon from "@/src/components/Icon";

// ---------------------------------------------------------------------------
// Data demo (statis, konsisten dengan halaman lain)
// ---------------------------------------------------------------------------

const SALDO_KOIN = 1240;
const COIN_RATE = 100; // Rp per Luku Coin

// Riwayat setoran selesai, terbaru dulu. Setiap entri membawa detail penuh
// (jenis + berat, titik setor, tanggal ISO, koin) — kartu riwayat & grafik
// batang mengelompokkan ulang daftar ini tanpa menduplikasi data.
type Deposit = {
  date: string; // ISO yyyy-MM-dd
  kind: string;
  weight: number; // kg
  tps: string;
  area: string;
  coin: number;
  status: "done" | "sched" | "cancel";
};

const history: Deposit[] = [
  {
    date: "2026-07-08",
    kind: "PET",
    weight: 3.2,
    tps: "Bank Sampah Tegeh Sari Lestari",
    area: "Ubung",
    coin: 48,
    status: "done",
  },
  {
    date: "2026-07-04",
    kind: "Kardus",
    weight: 4.5,
    tps: "TPS3R Pemecutan Kaja",
    area: "Padangsambian",
    coin: 36,
    status: "done",
  },
  {
    date: "2026-06-27",
    kind: "Organik",
    weight: 5.1,
    tps: "TPS3R Pemecutan Kaja",
    area: "Padangsambian",
    coin: 26,
    status: "done",
  },
  {
    date: "2026-06-24",
    kind: "HDPE",
    weight: 2.1,
    tps: "Bank Sampah Tegeh Sari Lestari",
    area: "Ubung",
    coin: 32,
    status: "done",
  },
  {
    date: "2026-06-17",
    kind: "Kertas",
    weight: 3.8,
    tps: "Bank Sampah Lestari",
    area: "Ubung",
    coin: 28,
    status: "done",
  },
  {
    date: "2026-06-10",
    kind: "Kaleng Aluminium",
    weight: 1.6,
    tps: "Bank Sampah Tegeh Sari Lestari",
    area: "Ubung",
    coin: 40,
    status: "done",
  },
];

const totalKg = history.reduce((s, h) => s + h.weight, 0);

const STATUS_META: Record<
  Deposit["status"],
  { label: string; cls: string; dot: string }
> = {
  done: {
    label: "Selesai",
    cls: "text-[#4b6b3f]",
    dot: "bg-[#4b6b3f]",
  },
  sched: {
    label: "Terjadwal",
    cls: "bg-warn-bg text-warn",
    dot: "bg-warn",
  },
  cancel: {
    label: "Dibatalkan",
    cls: "bg-[#f4e4e0] text-[#9a4c3c]",
    dot: "bg-[#9a4c3c]",
  },
};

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

// Grafik batang bulanan — sertakan bulan-bulan sebelumnya (statis) supaya tren
// terbaca; Jun & Jul konsisten dengan total setoran nyata di `history`.
const MONTHLY_BARS = [
  { label: "Jan", kg: 4.2 },
  { label: "Feb", kg: 6.5 },
  { label: "Mar", kg: 8.2 },
  { label: "Apr", kg: 7.4 },
  { label: "Mei", kg: 11.0 },
  { label: "Jun", kg: 12.6 },
  { label: "Jul", kg: 7.7 },
];

// Grafik batang berat tersetor — bulanan pakai deret di atas, mingguan
// dikelompokkan dari riwayat nyata; keduanya urut lama → baru.
function barData(mode: "minggu" | "bulan") {
  if (mode === "bulan") return MONTHLY_BARS;
  return groupHistory("minggu")
    .slice()
    .reverse()
    .map((g) => {
      const d = parseISO(g.items[0].date);
      return {
        label: format(startOfWeek(d, { weekStartsOn: 1 }), "d/M"),
        kg: g.items.reduce((s, x) => s + x.weight, 0),
      };
    });
}

// Pendapatan tercairkan + sparkline tren (dekoratif) per periode.
const FIN: Record<
  "minggu" | "bulan" | "total",
  { income: number; spark: number[] }
> = {
  minggu: { income: 12500, spark: [3, 5, 4, 6, 5, 7, 9] },
  bulan: {
    income: 48500,
    spark: [8, 12, 10, 16, 14, 20, 24, 22, 28, 26, 32, 38],
  },
  total: {
    income: 186400,
    spark: [5, 9, 14, 12, 20, 26, 24, 34, 42, 48, 60, 74],
  },
};

// Kalender Juli 2026, wilayah Ubung: truk DLH tiap Senin, bank sampah tiap
// Kamis. "Hari ini" = 18 Juli (Sabtu).
const CAL = { year: 2026, month: 6, days: 31, offset: 2, today: 21 };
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
        icon: "ti-truck",
      }
    : {
        via: "Bank Sampah Tegeh Sari Lestari",
        route: "Penjemputan wilayah Ubung",
        time: "08.00–11.00",
        icon: "ti-building-bank",
      };
const upcomingPickups = Array.from(
  { length: CAL.days },
  (_, i) => i + 1,
).filter((d) => d > CAL.today && isPickupDay(d));

// Badge & pencapaian — 3 badge; dua diraih, satu masih terkunci (progres).
const badges = [
  {
    icon: "ti-medal",
    title: "Setoran Pertama",
    desc: "Menyelesaikan setoran perdana",
    tag: "Diraih",
    got: true,
  },
  {
    icon: "ti-medal-2",
    title: "50 kg Terkumpul",
    desc: "Total setoran tembus 50 kg",
    tag: "Diraih",
    got: true,
  },
  {
    icon: "ti-military-award",
    title: "Rutin 3 Bulan",
    desc: "Setor tiap bulan berturut",
    tag: "62 / 90 hari",
    got: false,
  },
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
    name: "Daniel Abou",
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

const initials = (nm: string) =>
  nm
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

// Foto profil penyetor di leaderboard: /public/images/leaders/<NamaTanpaSpasi>.jpeg
// (mis. "Ni Made Ayu" → NiMadeAyu.jpeg). Jika file tak ada, <Photo> otomatis
// jatuh ke inisial.
const leaderPhoto = (nm: string) =>
  `/images/leaders/${nm.replace(/\s+/g, "")}.jpeg`;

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

function QrSvg({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 21 21"
      className={className}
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
  );
}

const card = "rounded-[20px] border border-line bg-white";
const field =
  "w-full rounded-[11px] border border-line2 bg-white px-3 py-2.5 text-[13px] font-semibold text-ink outline-none transition focus:border-secondary";
const fieldLabel =
  "text-[10.5px] font-bold uppercase tracking-[.1em] text-soft";
// Angka pakai font Poppins (sama seperti landing) dengan tabular-nums untuk
// perataan kolom — bukan monospace, agar bentuk digit (mis. "0") seragam.
const mono = "tabular-nums";
const fmt1 = (n: number) =>
  n.toLocaleString("id-ID", { minimumFractionDigits: 1 });

export default function DashboardPage() {
  // 1 · Ringkasan keuangan
  const [period, setPeriod] = useState<"minggu" | "bulan" | "total">("bulan");
  const [tukarOpen, setTukarOpen] = useState(false);
  const [tukarSent, setTukarSent] = useState(false);
  const [bank, setBank] = useState(banks[0]);
  const [rek, setRek] = useState("");
  const [koin, setKoin] = useState("1000");
  const koinNum = parseInt(koin || "0", 10);
  const tukarValid = koinNum >= 500 && koinNum <= SALDO_KOIN && rek.length >= 6;
  const fin = FIN[period];

  // 2 · Riwayat setoran (kelompok mingguan/bulanan + grafik batang)
  const [mode, setMode] = useState<"minggu" | "bulan">("bulan");
  const bars = useMemo(() => barData(mode), [mode]);
  const barMax = Math.max(...bars.map((b) => b.kg), 1);
  const weightDelta =
    bars.length >= 2 ? bars[bars.length - 1].kg - bars[bars.length - 2].kg : 0;

  // 3 · Manajemen profil (kini strip data diri di atas dashboard)
  const [editing, setEditing] = useState(false);
  const [profil, setProfil] = useState({
    nama: "Daniel Abou",
    telp: "0812-3456-7743",
    alamat: "Jl. Cokroaminoto No. 88",
    kelurahan: "Ubung, Denpasar Utara",
  });

  // 3b · Kartu penyetor (QR)
  const [qrModal, setQrModal] = useState(false);

  // 4 · Jadwal & penjemputan
  const [selDay, setSelDay] = useState(upcomingPickups[0]);
  const [reminded, setReminded] = useState(false);
  const selInfo = pickupInfo(selDay);
  const nextDay = upcomingPickups[0];
  const nextInfo = pickupInfo(nextDay);
  const nextCountdown = nextDay - CAL.today;

  // 5 · Leaderboard (skala nilai per periode — dekoratif)
  const [lbPeriod, setLbPeriod] = useState<"minggu" | "bulan" | "total">(
    "bulan",
  );
  const lbScale = lbPeriod === "minggu" ? 0.18 : lbPeriod === "total" ? 3.1 : 1;
  const board = useMemo(() => [...leaders].sort((a, b) => b.kg - a.kg), []);

  const closeTukar = () => {
    setTukarOpen(false);
    setTukarSent(false);
  };

  const saveIcs = () => {
    const s = SCHED["Denpasar Utara"]["Ubung"];
    const blob = new Blob([buildIcs("Ubung", s)], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "penjemputan-luluku.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const profileFields = [
    { key: "nama", label: "Nama", type: "text", mono: false },
    { key: "telp", label: "Telepon", type: "tel", mono: true },
    { key: "alamat", label: "Alamat", type: "text", mono: false },
    { key: "kelurahan", label: "Kelurahan", type: "text", mono: false },
  ] as const;

  // Kartu penyetor (ID + QR). Dipakai dua kali: di kolom kanan (desktop) dan
  // di paling bawah pada tampilan mobile — dikendalikan lewat visibilitas `lg:`.
  const kartuPenyetor = (
    <section
      aria-label="Kartu identitas penyetor"
      className="flex flex-col items-center rounded-[20px] border border-line border-t-2 border-t-[#2B5748] bg-white p-6 text-center text-deep"
    >
      <div className="flex w-full items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[.12em] text-secondary">
          Kartu Penyetor
        </span>
      </div>
      <div className="mt-5 rounded-[16px] border border-line bg-white p-4">
        <QrSvg className="h-[150px] w-[150px]" />
      </div>
      <div
        className={`mt-5 text-[20px] font-bold tracking-[.06em] text-primary ${mono}`}
      >
        {USER_ID}
      </div>
      <div className="mt-1.5 text-[13px] text-muted">
        {profil.nama} · Kel. Ubung
      </div>
      <div className="mt-4 flex w-full gap-2.5">
        <button
          type="button"
          onClick={() => setQrModal(true)}
          className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] bg-primary px-3 py-2.5 text-[13px] font-bold text-white transition hover:-translate-y-0.5"
        >
          <Icon n="maximize" /> Perbesar QR
        </button>
        <button
          type="button"
          onClick={() => setQrModal(true)}
          className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border border-line2 bg-white px-3 py-2.5 text-[13px] font-bold text-primary transition hover:bg-leaf"
        >
          <Icon n="scan" /> Tampilkan
        </button>
      </div>
    </section>
  );

  return (
    <div className="animate-fade">
      {/* ================= HEADER GREETING ================= */}
      <div className="flex flex-wrap items-center gap-3">
        <span
          className={`relative grid h-11 w-11 flex-none place-items-center overflow-hidden rounded-[12px] bg-primary text-[16px] font-bold text-white ${mono}`}
        >
          <Photo
            src="/images/leaders/DanielAbou.jpeg"
            alt="Daniel Abou"
            sizes="44px"
            fallback={<>DA</>}
          />
        </span>
        <div>
          <div className="text-[13px] font-semibold text-muted">Halo,</div>
          <div className="text-[clamp(20px,2.6vw,26px)] font-extrabold leading-none tracking-[-.02em] text-deep">
            Daniel Abou
          </div>
        </div>
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-2 text-[12.5px] font-bold text-primary">
          <Icon n="map-pin" className="text-secondary" />
          Kelurahan Ubung
        </span>
      </div>

      {/* ================= COLUMNS ================= */}
      <div className="mt-[18px] grid grid-cols-1 gap-[18px] lg:grid-cols-[1.3fr_1fr] lg:items-stretch">
        {/* ---------- LEFT COLUMN ---------- */}
        <div className="flex min-w-0 flex-col gap-[18px]">
          {/* 1 · RINGKASAN KEUANGAN */}
          <section
            aria-label="Ringkasan keuangan"
            className="relative overflow-hidden rounded-[20px] border border-line border-t-2 border-t-[#2B5748] bg-white p-[clamp(22px,3vw,28px)] text-deep"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[12px] font-bold uppercase tracking-[.12em] text-secondary">
                  Saldo Luku Coin
                </div>
                <div className="mt-2 flex flex-wrap items-baseline gap-2.5">
                  <span
                    className={`text-[clamp(40px,8vw,60px)] font-bold leading-[.95] tracking-[-.02em] text-primary ${mono}`}
                  >
                    {SALDO_KOIN.toLocaleString("id-ID")}
                  </span>
                  <span
                    className={`text-[15px] font-semibold text-secondary ${mono}`}
                  >
                    koin
                  </span>
                </div>
                <div className={`mt-2 text-[14px] text-muted ${mono}`}>
                  {fmtRp(SALDO_KOIN * COIN_RATE)}
                </div>
              </div>
            </div>

            <div className="my-5 h-px bg-primary/10" />

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-[12px] font-bold uppercase tracking-[.1em] text-secondary">
                  Sudah dicairkan
                </span>
                <div
                  key={period}
                  className={`mt-1.5 animate-fade text-[26px] font-bold text-deep ${mono}`}
                >
                  {fmtRp(fin.income)}
                </div>
                <div className="mt-3 inline-flex gap-0.5 rounded-[9px] border border-line bg-white p-[3px]">
                  {(
                    [
                      ["minggu", "Minggu"],
                      ["bulan", "Bulan"],
                      ["total", "Total"],
                    ] as const
                  ).map(([p, label]) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPeriod(p)}
                      aria-pressed={period === p}
                      className={`cursor-pointer rounded-[7px] px-3 py-1.5 text-[12px] font-bold transition ${
                        period === p
                          ? "bg-primary text-white"
                          : "text-muted hover:text-primary"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setTukarOpen(true)}
              className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-[13px] bg-gold px-5 py-[15px] text-[16px] font-extrabold text-white transition hover:-translate-y-0.5 active:scale-[.98]"
            >
              <Icon n="arrows-exchange-2" className="text-[20px]" /> Tukar koin
            </button>
          </section>

          {/* 2 · RIWAYAT SETORAN */}
          <section
            aria-label="Riwayat setoran"
            className={`${card} flex min-h-0 flex-col p-5 lg:flex-1`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-[12px] font-bold uppercase tracking-[.12em] text-muted">
                  Total berat tersetor
                </div>
                <div className="mt-1.5 flex items-baseline gap-2">
                  <span
                    className={`text-[clamp(34px,6vw,44px)] font-bold leading-none tracking-[-.02em] text-primary ${mono}`}
                  >
                    {fmt1(totalKg)}
                  </span>
                  <span
                    className={`text-[18px] font-semibold text-secondary ${mono}`}
                  >
                    kg
                  </span>
                </div>
                {weightDelta !== 0 && (
                  <div className="mt-2 flex items-center gap-1.5 text-[13px] font-semibold text-secondary">
                    {weightDelta > 0 ? "+" : "−"}
                    {fmt1(Math.abs(weightDelta))} kg dari{" "}
                    {mode === "bulan" ? "bulan" : "minggu"} lalu
                  </div>
                )}
              </div>
              <div className="flex gap-0.5 rounded-[10px] border border-line bg-leaf p-[3px]">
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
                    className={`cursor-pointer rounded-[8px] px-3 py-[7px] text-[12px] font-bold transition ${
                      mode === m
                        ? "bg-primary text-white"
                        : "text-muted hover:text-primary"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* grafik batang */}
            <div
              key={mode}
              className="mt-5 flex h-[150px] items-end justify-center gap-1.5 border-b border-line pt-2.5 animate-fade"
            >
              {bars.map((b, i) => (
                <div
                  key={i}
                  className="flex h-full w-9 flex-col items-center justify-end gap-2"
                >
                  <span
                    className={`text-[10.5px] font-semibold text-primary ${mono}`}
                  >
                    {b.kg ? fmt1(b.kg) : "–"}
                  </span>
                  <div
                    title={b.label}
                    className="w-full rounded-t-[5px] bg-mint"
                    style={{
                      height: `${b.kg ? Math.round((b.kg / barMax) * 96) + 8 : 4}px`,
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-center gap-1.5">
              {bars.map((b, i) => (
                <span
                  key={i}
                  className="w-9 text-center text-[10px] text-muted"
                >
                  {b.label}
                </span>
              ))}
            </div>

            {/* daftar setoran (tiket) */}
            <div className="mb-3 mt-6 flex items-center justify-between">
              <span className="text-[15px] font-bold text-deep">
                Daftar setoran
              </span>
              <span className={`text-[12px] text-muted ${mono}`}>
                {String(history.length).padStart(2, "0")} entri
              </span>
            </div>
            <div className="no-scrollbar flex flex-col gap-3 lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
              {history.map((d) => {
                const st = STATUS_META[d.status];
                return (
                  <div
                    key={d.date}
                    className="relative flex items-stretch gap-4 rounded-[14px] border border-line bg-white p-4"
                  >
                    <span
                      aria-hidden
                      className="absolute left-[-1px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border border-line bg-page"
                    />
                    <span
                      aria-hidden
                      className="absolute right-[-1px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border border-line bg-page"
                    />
                    <div className="min-w-0 flex-1 pl-1.5">
                      <div className={`text-[12px] text-muted ${mono}`}>
                        {format(parseISO(d.date), "EEE, dd MMM yyyy", {
                          locale: localeId,
                        })}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <span
                          className={`rounded-[6px] border border-line bg-leaf px-2 py-[3px] text-[11px] font-semibold text-primary ${mono}`}
                        >
                          {d.kind}
                        </span>
                      </div>
                      <div className="mt-2.5 flex items-center gap-1.5 text-[12.5px] text-ink">
                        {d.tps} · {d.area}
                      </div>
                    </div>
                    <div className="flex flex-none flex-col items-end justify-between border-l border-dashed border-line2 pl-4 text-right">
                      <div>
                        <div className="flex items-baseline justify-end gap-1">
                          <span
                            className={`text-[22px] font-bold text-deep ${mono}`}
                          >
                            {fmt1(d.weight)}
                          </span>
                          <span
                            className={`text-[12px] font-semibold text-secondary ${mono}`}
                          >
                            kg
                          </span>
                        </div>
                        <div
                          className={`mt-1 flex items-center justify-end gap-1 text-[13px] font-semibold text-secondary ${mono}`}
                        >
                          <Icon
                            n="coin"
                            className="text-[15px] text-[#E4B028]"
                          />
                          +{d.coin}
                        </div>
                      </div>
                      <span
                        className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${st.cls}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${st.dot}`}
                        />
                        {st.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* ---------- RIGHT COLUMN ---------- */}
        <div className="flex min-w-0 flex-col gap-[18px]">
          {/* 3b · KARTU PENYETOR — hanya di desktop; di mobile pindah ke bawah */}
          <div className="hidden lg:contents">{kartuPenyetor}</div>

          {/* 4 · KALENDER PENJEMPUTAN */}
          <section
            aria-label="Kalender penjemputan"
            className={`${card} flex min-h-0 flex-col p-5 lg:flex-1`}
          >
            {/* penjemputan berikutnya */}
            <div className="flex flex-wrap items-center gap-3.5 rounded-[14px] border border-line bg-leaf px-4 py-4">
              <span className="grid h-[46px] w-[46px] flex-none place-items-center rounded-[12px]  text-[23px] text-mint"></span>
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-[.1em] text-muted">
                  Penjemputan berikutnya
                </div>
                <div className="mt-0.5 text-[16px] font-extrabold text-deep">
                  {format(
                    new Date(CAL.year, CAL.month, nextDay),
                    "EEEE, d MMM",
                    { locale: localeId },
                  )}{" "}
                  · {nextInfo.time}
                </div>
              </div>
              <span
                className={`ml-auto flex-none rounded-[11px] px-3.5 py-2 text-center text-primary ${mono}`}
              >
                <span className="block text-[22px] font-bold leading-none">
                  {nextCountdown}
                </span>
                <span className="text-[10px] font-bold text-primary">
                  hari lagi
                </span>
              </span>
            </div>

            {/* kalender bulanan */}
            <div className="mt-5 flex items-center justify-between">
              <span className="text-[15px] font-bold text-deep">
                {format(new Date(CAL.year, CAL.month, 1), "MMMM yyyy", {
                  locale: localeId,
                })}
              </span>
              <span className="flex gap-3.5 text-[11.5px] text-muted">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-[3px] border border-line2 bg-[#E6F2DD]" />
                  Jemput
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full border-2 border-primary" />
                  Hari ini
                </span>
              </span>
            </div>
            <div className="mt-3.5 grid grid-cols-7 gap-1.5">
              {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d) => (
                <div
                  key={d}
                  className="pb-1 text-center text-[10.5px] font-bold uppercase tracking-[.03em] text-soft"
                >
                  {d}
                </div>
              ))}
              {Array.from({ length: CAL.offset }).map((_, i) => (
                <span key={`blank-${i}`} className="aspect-square" />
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
                    className={`grid aspect-square place-items-center rounded-[8px] text-[12.5px] font-semibold transition ${mono} ${
                      sel
                        ? "bg-secondary text-white"
                        : pickup
                          ? "cursor-pointer bg-[#E6F2DD] text-accent-ink hover:brightness-95"
                          : "text-ink"
                    } ${today && !sel ? "shadow-[inset_0_0_0_2px_var(--color-primary)] text-primary" : ""}`}
                  >
                    {d}
                  </button>
                );
              })}
            </div>

            {/* jadwal terdekat */}
            <div className="mb-2.5 mt-5 text-[14px] font-bold text-deep">
              Jadwal terdekat
            </div>
            <div className="flex flex-col gap-2">
              {upcomingPickups.slice(0, 3).map((d) => {
                const info = pickupInfo(d);
                const dt = new Date(CAL.year, CAL.month, d);
                return (
                  <div
                    key={d}
                    className="flex items-center gap-3.5 rounded-[12px] border border-line px-3.5 py-3"
                  >
                    <div className={`w-11 flex-none text-center ${mono}`}>
                      <span className="block text-[18px] font-bold leading-none text-primary">
                        {d}
                      </span>
                      <span className="text-[10px] text-soft">
                        {format(dt, "MMM", { locale: localeId })}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1 border-l border-divide pl-3.5">
                      <div className="text-[13.5px] font-bold text-deep">
                        {format(dt, "EEEE", { locale: localeId })} ·{" "}
                        <span className={`font-semibold ${mono}`}>
                          {info.time}
                        </span>
                      </div>
                      <div className="mt-0.5 flex items-center gap-1.5 text-[12px] text-muted">
                        {info.via} · {info.route}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* selected day info (interaksi kalender dipertahankan) */}
            <div
              key={selDay}
              className="mt-3 animate-fade rounded-[12px] bg-leaf/60 px-3.5 py-3"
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

            <div className="mt-4 flex flex-wrap gap-2.5 lg:mt-auto lg:pt-4">
              <button
                type="button"
                onClick={() => setReminded(true)}
                className={`flex cursor-pointer items-center gap-1.5 rounded-[11px] px-3.5 py-2.5 text-[13.5px] font-bold transition ${
                  reminded
                    ? "bg-leaf text-primary"
                    : "bg-primary text-white hover:bg-deep"
                }`}
              >
                <Icon n={reminded ? "ti-bell-check" : "ti-bell"} />
                {reminded ? "Pengingat aktif" : "Ingatkan saya"}
              </button>
              <button
                type="button"
                onClick={saveIcs}
                className="flex cursor-pointer items-center gap-1.5 rounded-[11px] border border-line2 bg-white px-3.5 py-2.5 text-[13.5px] font-bold text-primary transition hover:bg-leaf"
              >
                <Icon n="calendar-plus" /> Simpan ke kalender
              </button>
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-[11.5px] text-soft">
              <Icon n="info-circle" className="text-[14px]" />
              Jadwal dapat berubah · diperbarui{" "}
              {SCHED["Denpasar Utara"]["Ubung"].upd}
            </div>
          </section>
        </div>
      </div>

      {/* ================= 5 · LEADERBOARD ================= */}
      <section
        aria-label="Leaderboard penyetor aktif"
        className={`${card} mt-[18px] p-5`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-[15px] font-bold text-deep">
                Penyetor teraktif
              </span>
            </div>
            <div className="mt-1 text-[12px] text-muted">
              Peringkat penyetor sampah paling aktif
            </div>
          </div>
          <div className="flex gap-0.5 rounded-[10px] border border-line bg-leaf p-[3px]">
            {(
              [
                ["minggu", "Minggu ini"],
                ["bulan", "Bulan ini"],
                ["total", "Sepanjang waktu"],
              ] as const
            ).map(([p, label]) => (
              <button
                key={p}
                type="button"
                onClick={() => setLbPeriod(p)}
                aria-pressed={lbPeriod === p}
                className={`cursor-pointer whitespace-nowrap rounded-[8px] px-3 py-1.5 text-[11.5px] font-bold transition ${
                  lbPeriod === p
                    ? "bg-primary text-white"
                    : "text-muted hover:text-primary"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div
          key={lbPeriod}
          className="mt-5 grid animate-fade grid-cols-1 gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-start"
        >
          {/* top 3 */}
          <div className="grid grid-cols-3 gap-2.5">
            {board.slice(0, 3).map((p, i) => (
              <div
                key={p.name}
                className={`rounded-[14px] border p-3.5 text-center ${
                  i === 0 ? "border-mint bg-[#f1f4ec]" : "border-line bg-white"
                }`}
              >
                <div
                  className={`text-[28px] font-bold leading-none ${mono} ${i === 0 ? "text-secondary" : "text-soft"}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <span
                  className={`relative mx-auto mt-2.5 grid h-9.5 w-9.5 flex-none place-items-center overflow-hidden rounded-full bg-primary text-[13px] font-bold text-white ${mono}`}
                >
                  <Photo
                    src={leaderPhoto(p.name)}
                    alt={p.name}
                    sizes="40px"
                    fallback={<>{initials(p.name)}</>}
                  />
                </span>
                <div className="mt-2 text-[13px] font-bold text-deep">
                  {p.name}
                </div>
                <div className="text-[11px] text-soft">{p.area}</div>
                <div
                  className={`mt-2 text-[15px] font-bold text-primary ${mono}`}
                >
                  {fmt1(p.kg * lbScale)}{" "}
                  <span className="text-[11px] text-secondary">kg</span>
                </div>
              </div>
            ))}
          </div>

          {/* rank list */}
          <div className="overflow-hidden rounded-[14px] border border-line">
            <div className="flex items-center gap-2 bg-leaf px-3 py-2.5 text-[10px] font-bold uppercase tracking-[.05em] text-soft">
              <span className="w-5 flex-none"></span>
              <span className="flex-1">Nama</span>
              <span className="w-12 flex-none text-right">Berat</span>
              <span className="w-12 flex-none text-right">Koin</span>
              <span className="w-14 flex-none text-right">Ditarik</span>
            </div>
            {board.map((p, i) => (
              <div
                key={p.name}
                className={`flex items-center gap-2 border-t border-divide px-3 py-3 ${
                  p.me ? "bg-[#eaf0e1]" : ""
                }`}
              >
                <span className={`w-5 flex-none font-bold text-muted ${mono}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-2">
                  <span
                    className={`relative grid h-7 w-7 flex-none place-items-center overflow-hidden rounded-full border border-line bg-leaf text-[11px] font-bold text-primary ${mono}`}
                  >
                    <Photo
                      src={leaderPhoto(p.name)}
                      alt={p.name}
                      sizes="28px"
                      fallback={<>{initials(p.name)}</>}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block truncate text-[13px] font-bold ${p.me ? "text-primary" : "text-deep"}`}
                    >
                      {p.me ? "Kamu (Daniel Abou)" : p.name}
                    </span>
                    <span className="block truncate text-[11px] text-soft">
                      {p.area}
                    </span>
                  </span>
                </span>
                <span
                  className={`w-12 flex-none text-right text-[13px] font-bold text-deep ${mono}`}
                >
                  {fmt1(p.kg * lbScale)}
                </span>
                <span
                  className={`w-12 flex-none text-right text-[12.5px] font-semibold text-secondary ${mono}`}
                >
                  {Math.round(p.koin * lbScale).toLocaleString("id-ID")}
                </span>
                <span
                  className={`w-14 flex-none text-right text-[12px] text-muted ${mono}`}
                >
                  {p.saldo
                    ? `${Math.round((p.saldo * lbScale) / 1000)}rb`
                    : "–"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 6 · PENGHARGAAN & BADGE ================= */}
      <section
        aria-label="Penghargaan dan badge"
        className={`${card} mt-[18px] p-5`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="text-[15px] font-bold text-deep">
              Penghargaan &amp; Lencana
            </span>
            <div className="mt-1 text-[12px] text-muted">
              Pencapaian dari setoran kau.
            </div>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border border-line bg-leaf px-3 py-1.5 text-[12px] font-semibold text-primary ${mono}`}
          >
            {badges.filter((b) => b.got).length} / {badges.length}
          </span>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {badges.map((b) => (
            <div
              key={b.title}
              className={`rounded-[14px] border p-5 text-center ${
                b.got
                  ? "border-mint bg-white"
                  : "border-line bg-white opacity-75"
              }`}
            >
              <span
                className={`mx-auto grid h-14 w-14 place-items-center rounded-full text-[30px] ring-4 ${
                  b.got
                    ? "bg-gold text-accent-ink ring-[#e4b028]/30"
                    : "bg-leaf text-soft ring-line"
                }`}
              >
                <Icon n={b.icon} />
              </span>
              <div className="mt-3 text-[13.5px] font-bold text-deep">
                {b.title}
              </div>
              <div className="mt-1 text-[11.5px] leading-[1.4] text-muted">
                {b.desc}
              </div>
              <span
                className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-bold ${
                  b.got ? "text-[#4b6b3f]" : "bg-leaf text-soft"
                }`}
              >
                <Icon
                  n={b.got ? "ti-circle-check" : "ti-lock"}
                  className={`text-[12px]`}
                />
                {b.tag}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ================= DATA DIRI PENYETOR (strip) ================= */}
      <section
        className={`${card} mt-[18px] p-5`}
        aria-label="Data diri penyetor"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-[15px] font-bold text-deep">
            Data diri penyetor
          </span>
          <button
            type="button"
            onClick={() => setEditing((e) => !e)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[9px] px-3.5 py-2 text-[12.5px] font-bold transition ${
              editing
                ? "bg-primary text-white"
                : "border border-primary text-primary hover:bg-leaf"
            }`}
          >
            <Icon n={editing ? "ti-check" : "ti-pencil"} />
            {editing ? "Simpan" : "Ubah data"}
          </button>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
          {profileFields.map((f) => (
            <div key={f.key} className="min-w-0">
              <div className={fieldLabel}>{f.label}</div>
              {editing ? (
                <input
                  type={f.type}
                  value={profil[f.key]}
                  onChange={(e) =>
                    setProfil((p) => ({ ...p, [f.key]: e.target.value }))
                  }
                  className={`${field} mt-1.5`}
                />
              ) : (
                <div
                  className={`mt-1.5 truncate text-[14.5px] font-semibold text-ink ${f.mono ? mono : ""}`}
                >
                  {profil[f.key]}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* KARTU PENYETOR — posisi mobile: paling bawah, setelah data diri */}
      <div className="mt-[18px] lg:hidden">{kartuPenyetor}</div>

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
                  <Icon n="circle-check" />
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
                    <Icon n="x" />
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

      {/* ================= MODAL QR ================= */}
      {qrModal && (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-deep/70 p-6"
          onClick={() => setQrModal(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Kartu Penyetor LULUKU"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[360px] animate-fade rounded-[22px] bg-white p-7 text-center shadow-[0_40px_100px_rgba(39,51,56,.4)]"
          >
            <div className="text-[17px] font-extrabold text-deep">
              Kartu Penyetor LULUKU
            </div>
            <div className="mx-auto mt-4 inline-block rounded-[16px] border border-line bg-white p-4">
              <QrSvg className="h-[230px] w-[230px]" />
            </div>
            <div
              className={`mt-4 text-[24px] font-bold tracking-[.08em] text-primary ${mono}`}
            >
              {USER_ID}
            </div>
            <div className="mt-1 text-[13px] text-muted">
              {profil.nama} · Kel. Ubung
            </div>
            <button
              type="button"
              onClick={() => setQrModal(false)}
              className="mt-5 w-full cursor-pointer rounded-[11px] bg-primary py-3 text-[14px] font-bold text-white transition hover:bg-deep"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
