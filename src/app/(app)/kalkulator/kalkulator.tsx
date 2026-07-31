"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { RATES, fmtRp } from "@/src/lib/data";
import Icon from "@/src/components/Icon";

const kalcMeta = [
  { k: "PET", label: "Botol plastik (PET)", icon: "ti-bottle" },
  { k: "HDPE", label: "Plastik keras (HDPE)", icon: "ti-bucket" },
  { k: "Kardus", label: "Kardus / karton", icon: "ti-box" },
  { k: "Kertas", label: "Kertas", icon: "ti-file" },
  { k: "Kaleng", label: "Kaleng / logam", icon: "ti-cup" },
  { k: "Organik", label: "Sisa organik", icon: "ti-leaf" },
];

type KalcState = Record<string, number>;
const initial: KalcState = {
  PET: 0,
  HDPE: 0,
  Kardus: 0,
  Kertas: 0,
  Kaleng: 0,
  Organik: 0,
};

const stepBtn =
  "grid h-8 w-8 cursor-pointer place-items-center rounded-[9px] border border-line2 bg-white text-[18px] text-primary";

export default function KalkulatorPage() {
  const router = useRouter();
  const [kalc, setKalc] = useState<KalcState>(initial);

  const setVal = (k: string, val: number) =>
    setKalc((s) => ({ ...s, [k]: Math.max(0, val) }));

  let berat = 0,
    rp = 0,
    koin = 0,
    co2 = 0;
  kalcMeta.forEach((m) => {
    const q = kalc[m.k] || 0;
    const r = RATES[m.k];
    berat += q;
    rp += r.rp * q;
    koin += r.koin * q;
    co2 += r.co2 * q;
  });

  return (
    <div className="animate-fade mx-auto max-w-[760px]">
      <div className="text-[clamp(22px,3vw,30px)] font-extrabold tracking-[-.02em] text-deep">
        Kalkulator Sampah
      </div>
      <div className="mt-1 text-[14px] text-muted">
        Hitung perkiraan sampah rumahmu.
      </div>

      <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-start gap-[18px]">
        <div className="rounded-[18px] border border-line bg-white p-5">
          <div className="mb-1 text-[15px] font-bold text-deep">
            Jenis sampah (kg / minggu)
          </div>
          {kalcMeta.map((m) => {
            const r = RATES[m.k];
            const val = kalc[m.k] || 0;
            return (
              <div
                key={m.k}
                className="flex items-center gap-3 border-b border-divide py-3"
              >
                <span className="grid h-[38px] w-[38px] flex-none place-items-center rounded-[10px] bg-leaf text-[18px] text-primary">
                  <Icon n={m.icon} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[14px] font-bold text-ink">
                    {m.label}
                  </div>
                  <div className="text-[11.5px] text-soft">
                    Rp {r.rp.toLocaleString("id-ID")}/kg · {r.koin} koin/kg
                  </div>
                </div>
                <div className="flex flex-none items-center gap-2">
                  <button
                    onClick={() => setVal(m.k, val - 0.5)}
                    className={stepBtn}
                    aria-label={`Kurangi ${m.label}`}
                  >
                    −
                  </button>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    value={val}
                    onChange={(e) =>
                      setVal(m.k, parseFloat(e.target.value) || 0)
                    }
                    className="w-[60px] rounded-[9px] border border-line2 p-2 text-center text-[14px] text-ink"
                  />
                  <button
                    onClick={() => setVal(m.k, val + 0.5)}
                    className={stepBtn}
                    aria-label={`Tambah ${m.label}`}
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="sticky top-20 rounded-[18px] bg-primary p-[22px] text-[#ECF0EA]">
          <div className="text-[13px] text-[#CBD6C5]">Total berat dipilah</div>
          <div className="text-[34px] font-extrabold leading-[1.1] tracking-[-.02em] text-white">
            {berat.toFixed(1)} <span className="text-[18px] text-mint">kg</span>
          </div>
          <div className="my-[18px] h-px bg-white/[.12]" />
          <div className="grid gap-3.5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[13.5px] text-[#CBD6C5]">
                <Icon n="cash" className="text-mint" />
                Estimasi nilai jual
              </span>
              <span className="text-[17px] font-extrabold text-white">
                {fmtRp(rp)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[13.5px] text-[#CBD6C5]">
                <Icon n="coin" className="text-accent" />
                Perkiraan Luku Coin
              </span>
              <span className="text-[17px] font-extrabold text-accent">
                {Math.round(koin).toLocaleString("id-ID")}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[13.5px] text-[#CBD6C5]">
                <Icon n="leaf" className="text-mint" />
                CO₂ terhemat
              </span>
              <span className="text-[17px] font-extrabold text-white">
                {co2.toFixed(1)} kg
              </span>
            </div>
          </div>
          <button
            onClick={() => router.push("/setor")}
            className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-[11px] border-none bg-accent p-[13px] text-[14.5px] font-bold text-accent-ink"
          >
            <Icon n="scan" /> Setor Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}
