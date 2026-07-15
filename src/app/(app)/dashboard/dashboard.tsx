"use client";

import Link from "next/link";
import { useState } from "react";
import Photo from "@/src/components/Photo";

const impactStats = [
  { icon: "ti-weight", value: "62 kg", label: "Sampah tersetor" },
  { icon: "ti-leaf", value: "41 kg", label: "CO₂ terhemat" },
  { icon: "ti-cash", value: "Rp 248rb", label: "Nilai kembali" },
  { icon: "ti-versions", value: "5 jenis", label: "Jenis dipilah" },
];

const cb = [0.4, 0.9, 0.7, 1.3, 1.1, 1.8];
const cbMax = 1.8;
const carbonBars = cb.map((v, i) => ({
  h: Math.round((v / cbMax) * 92) + 8,
  color: i === cb.length - 1 ? "#1B5E3A" : "#9FCFB4",
  label: "M" + (i + 1),
}));

const quickActions = [
  {
    href: "/setor",
    icon: "ti-scan",
    iconCls: "bg-accent-soft text-[#C77D0A]",
    label: "Setor Sampah",
    desc: "Daftarkan penjemputan",
  },
  {
    href: "/solusi",
    icon: "ti-route",
    iconCls: "bg-leaf text-primary",
    label: "Sampahku Ke Mana?",
    desc: "Cari solusi cepat",
  },
  {
    href: "/peta",
    icon: "ti-map-2",
    iconCls: "bg-leaf text-primary",
    label: "Peta Titik",
    desc: "TPS & bank sampah",
  },
  {
    href: "/jadwal",
    icon: "ti-calendar-event",
    iconCls: "bg-leaf text-primary",
    label: "Jadwal",
    desc: "Kapan truk lewat",
  },
];

const activity = [
  {
    icon: "ti-circle-check",
    iconCls: "bg-leaf text-primary",
    title: "Setoran PET 3,2 kg — Selesai",
    date: "8 Jul 2026 · Bank Sampah Melati",
    amount: "+48",
    amtCls: "text-primary",
  },
  {
    icon: "ti-ticket",
    iconCls: "bg-accent-soft text-[#C77D0A]",
    title: "Tukar voucher Pupuk Kompos",
    date: "5 Jul 2026",
    amount: "−120",
    amtCls: "text-danger",
  },
  {
    icon: "ti-flag-3",
    iconCls: "bg-[#EEF2FF] text-[#4457C7]",
    title: "Laporan tumpukan liar terkirim",
    date: "2 Jul 2026 · Jl. Gatot Subroto",
    amount: "",
    amtCls: "text-muted",
  },
];

const card = "rounded-2xl border border-line bg-white";

export default function DashboardPage() {
  const [reminded, setReminded] = useState(false);
  const remind = () => {
    if (
      !reminded &&
      typeof window !== "undefined" &&
      "Notification" in window
    ) {
      try {
        Notification.requestPermission();
      } catch {}
    }
    setReminded(true);
  };

  return (
    <div className="animate-fade">
      <div className="text-[13px] font-semibold text-muted">
        Selamat datang kembali,
      </div>
      <div className="text-[clamp(24px,3vw,32px)] font-extrabold tracking-[-.02em] text-deep">
        Halo, Wayan 👋
      </div>

      {/* hero coin/level card */}
      <div className="relative mt-[26px] overflow-hidden rounded-[20px] p-[22px] text-[#EAF3ED]">
        {/* optional background photo — falls back to the brand gradient */}
        <Photo
          src="/images/dashboard-level.jpg"
          alt=""
          sizes="(max-width:1024px) 100vw, 1180px"
          fallback={
            <div className="absolute inset-0 bg-[linear-gradient(155deg,#166043,#0B3220)]" />
          }
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(120deg,rgba(11,50,32,.9),rgba(11,50,32,.6))]"
        />
        <div className="relative flex flex-wrap items-center gap-3.5">
          <span className="grid h-[52px] w-[52px] place-items-center rounded-full bg-accent text-[25px] text-accent-ink">
            <i className="ti ti-trophy" />
          </span>
          <div>
            <div className="text-[19px] font-extrabold text-white">
              Penjaga Lingkungan
            </div>
            <div className="text-[13px] text-[#B9D2C4]">Level 2 dari 3</div>
          </div>
          <div className="ml-auto text-right">
            <div className="text-[12px] text-[#B9D2C4]">Saldo Luku Coin</div>
            <div className="text-[26px] font-extrabold leading-none text-accent">
              <i className="ti ti-coin text-[22px]" /> 1.240
            </div>
          </div>
        </div>
        <div className="relative mt-[18px]">
          <div className="mb-[7px] flex justify-between text-[12px] text-[#B9D2C4]">
            <span>Menuju Pahlawan Lingkungan</span>
            <span>62 / 100 kg</span>
          </div>
          <div className="h-[9px] overflow-hidden rounded-full bg-white/[.14]">
            <div className="h-full w-[62%] rounded-full bg-secondary" />
          </div>
        </div>
      </div>

      {/* impact stats */}
      <div className="mt-[26px] grid grid-cols-2 gap-4 lg:grid-cols-4">
        {impactStats.map((i) => (
          <div key={i.label} className={`${card} p-4`}>
            <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-leaf text-[19px] text-primary">
              <i className={`ti ${i.icon}`} />
            </span>
            <div className="mt-3 text-[22px] font-extrabold tracking-[-.02em] text-deep">
              {i.value}
            </div>
            <div className="mt-0.5 text-[12.5px] text-muted">{i.label}</div>
          </div>
        ))}
      </div>

      {/* setoran aktif + carbon */}
      <div className="mt-[26px] grid grid-cols-1 gap-[18px] lg:grid-cols-2">
        <div className={`${card} p-5`}>
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-bold text-deep">
              Setoran aktif
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-leaf px-[9px] py-1 text-[11.5px] font-bold text-primary">
              <span className="h-[7px] w-[7px] animate-pulse-soft rounded-full bg-secondary" />
              Terjadwal
            </span>
          </div>
          <div className="mt-3.5 flex items-start gap-3">
            <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-leaf text-[22px] text-primary">
              <i className="ti ti-building-bank" />
            </span>
            <div>
              <div className="text-[15px] font-bold text-ink">
                Bank Sampah Melati
              </div>
              <div className="mt-0.5 text-[13px] text-muted">
                PET · ±2,5 kg (estimasi)
              </div>
              <div className="text-[13px] text-muted">
                Kamis, 14 Jul · 06.00–09.00
              </div>
            </div>
            <div className="ml-auto rounded-[10px] bg-accent-soft px-2.5 py-2 text-center">
              <div className="text-[20px] font-extrabold leading-none text-warn">
                2
              </div>
              <div className="text-[10px] font-bold text-warn">hari lagi</div>
            </div>
          </div>
          <button
            onClick={remind}
            className={`mt-4 flex w-full cursor-pointer items-center justify-center gap-[7px] rounded-[11px] border border-line2 py-[11px] text-[14px] font-bold text-primary ${reminded ? "bg-leaf" : "bg-white"}`}
          >
            <i className={`ti ${reminded ? "ti-bell-check" : "ti-bell"}`} />{" "}
            {reminded ? "Pengingat aktif" : "Ingatkan saya (H-1)"}
          </button>
        </div>

        <div className={`${card} p-5`}>
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-bold text-deep">
              CO₂ terhemat
            </span>
            <span className="text-[12px] text-muted">6 minggu terakhir</span>
          </div>
          <div className="mt-4 flex h-[110px] items-end gap-2">
            {carbonBars.map((b) => (
              <div
                key={b.label}
                className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
              >
                <div
                  className="w-full rounded-t-md"
                  style={{ background: b.color, height: b.h }}
                />
                <span className="text-[10px] text-soft">{b.label}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 text-[12.5px] text-muted">
            Total <strong className="text-primary">41 kg CO₂</strong> — setara
            menanam ±3 pohon 🌱
          </div>
        </div>
      </div>

      {/* quick actions */}
      <div className="mt-[34px] text-[15px] font-bold text-deep">
        Aksi cepat
      </div>
      <div className="mt-3.5 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        {quickActions.map((q) => (
          <Link
            key={q.label}
            href={q.href}
            className={`${card} block p-4 transition hover:border-secondary hover:shadow-[0_8px_22px_rgba(14,61,36,.08)]`}
          >
            <span
              className={`grid h-10 w-10 place-items-center rounded-[11px] text-[21px] ${q.iconCls}`}
            >
              <i className={`ti ${q.icon}`} />
            </span>
            <div className="mt-3 text-[14.5px] font-bold text-deep">
              {q.label}
            </div>
            <div className="mt-0.5 text-[12px] text-muted">{q.desc}</div>
          </Link>
        ))}
      </div>

      {/* recent activity */}
      <div className="mt-[34px] text-[15px] font-bold text-deep">
        Aktivitas terakhir
      </div>
      <div className={`${card} mt-3 overflow-hidden`}>
        {activity.map((a) => (
          <div
            key={a.title}
            className="flex items-center gap-3 border-b border-divide px-4 py-3.5"
          >
            <span
              className={`grid h-[38px] w-[38px] flex-none place-items-center rounded-[10px] text-[18px] ${a.iconCls}`}
            >
              <i className={`ti ${a.icon}`} />
            </span>
            <div className="min-w-0">
              <div className="text-[14px] font-semibold text-ink">
                {a.title}
              </div>
              <div className="text-[12px] text-soft">{a.date}</div>
            </div>
            {a.amount && (
              <span
                className={`ml-auto text-[13.5px] font-extrabold ${a.amtCls}`}
              >
                {a.amount}
              </span>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}
