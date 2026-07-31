"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { TREE_DATA, treeResult } from "@/src/lib/data";
import Icon from "@/src/components/Icon";

export default function SolusiPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [jenis, setJenis] = useState("");
  const [volume, setVolume] = useState("");

  const asking = step < 3;
  const curQ = TREE_DATA[step] || TREE_DATA[0];

  const pick = (key: string, val: string) => {
    if (key === "jenis") setJenis(val);
    if (key === "volume") setVolume(val);
    setStep((s) => s + 1);
  };

  const reset = () => {
    setStep(0);
    setJenis("");
    setVolume("");
  };

  // progress bar colours: done → secondary, current → accent, upcoming → app bg
  const progress = [0, 1, 2].map((i) =>
    i < step ? "#4CAF7D" : i === step && asking ? "#F9A826" : "#DCE6E0",
  );
  const tr = !asking ? treeResult(jenis, volume) : null;

  return (
    <div className="animate-fade mx-auto max-w-[620px]">
      <div className="text-center text-[clamp(22px,3vw,30px)] font-extrabold tracking-[-.02em] text-deep">
        Sampahku Harus Ke Mana?
      </div>
      <div className="mt-1 text-center text-[14px] text-muted">
        Jawab beberapa pertanyaan singkat untuk solusi sampah kamu.
      </div>

      <div className="mt-7 flex gap-1.5">
        {progress.map((p, i) => (
          <div
            key={i}
            className="h-1.5 flex-1 rounded-full"
            style={{ background: p }}
          />
        ))}
      </div>

      {asking && (
        <div className="mt-6 rounded-[18px] border border-line bg-white p-6">
          <div className="text-[12.5px] font-bold uppercase tracking-[.05em] text-secondary">
            Pertanyaan {step + 1} / 3
          </div>
          <div className="mt-2 text-[19px] font-extrabold text-deep">
            {curQ.q}
          </div>
          <div className="mt-[18px] grid gap-2.5">
            {curQ.opts.map((o) => (
              <button
                key={o.val}
                onClick={() => pick(curQ.key, o.val)}
                className="flex cursor-pointer items-center gap-3 rounded-[13px] border-[1.5px] border-line bg-[#F7FAF8] px-4 py-3.5 text-left transition hover:border-secondary hover:bg-leaf"
              >
                <span className="grid h-[38px] w-[38px] flex-none place-items-center rounded-[10px] bg-leaf text-[19px] text-primary">
                  <Icon n={o.icon} />
                </span>
                <span className="text-[15px] font-bold text-ink">
                  {o.label}
                </span>
                <Icon n="chevron-right" className="ml-auto text-soft" />
              </button>
            ))}
          </div>
          {step > 0 && (
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="mt-4 flex cursor-pointer items-center gap-1.5 border-none bg-none text-[13.5px] font-semibold text-muted"
            >
              <Icon n="arrow-left" /> Kembali
            </button>
          )}
        </div>
      )}

      {tr && (
        <div className="mt-6 overflow-hidden rounded-[18px] border border-line bg-white">
          <div className="bg-deep p-[22px] text-white">
            <div className="text-[12px] font-bold uppercase tracking-[.05em] text-mint">
              Rekomendasi untukmu
            </div>
            <div className="mt-3 flex items-center gap-3">
              <span className="grid h-[52px] w-[52px] flex-none place-items-center rounded-[14px] bg-accent text-[26px] text-accent-ink">
                <Icon n={tr.icon} />
              </span>
              <div className="text-[20px] font-extrabold leading-[1.2]">
                {tr.title}
              </div>
            </div>
          </div>
          <div className="p-[22px]">
            <div className="text-[14.5px] leading-[1.6] text-muted">
              {tr.desc}
            </div>
            {tr.note && (
              <div className="mt-3.5 flex gap-2 rounded-[11px] border border-warn-line bg-warn-bg px-3.5 py-3 text-[13px] text-warn">
                <Icon n="bulb" className="text-[16px]" />
                <span>{tr.note}</span>
              </div>
            )}
            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                onClick={() => router.push("/" + tr.view)}
                className="flex cursor-pointer items-center gap-2 rounded-[11px] border-none bg-accent px-5 py-[13px] text-[14.5px] font-bold text-accent-ink"
              >
                {tr.cta} <Icon n="arrow-right" />
              </button>
              <button
                onClick={reset}
                className="flex cursor-pointer items-center gap-[7px] rounded-[11px] border border-line2 bg-white px-[18px] py-[13px] text-[14.5px] font-bold text-primary"
              >
                <Icon n="refresh" /> Ulangi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
