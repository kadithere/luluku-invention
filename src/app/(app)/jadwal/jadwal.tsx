"use client";

import { useEffect, useState } from "react";
import { SCHED, buildIcs } from "@/src/lib/data";
import Icon from "@/src/components/Icon";

const selectCls = "mt-1.5 w-full rounded-[11px] border border-line2 bg-white p-3 text-[14px] text-ink";

export default function JadwalPage() {
  const [kec, setKec] = useState("");
  const [kel, setKel] = useState("");
  const [reminded, setReminded] = useState(false);

  // Restore the visitor's saved region on first load. localStorage is unavailable
  // during SSR, so reading it in an effect (not a lazy initializer) is required here.
  useEffect(() => {
    try {
      const savedKec = localStorage.getItem("lk_kec") || "";
      const savedKel = localStorage.getItem("lk_kel") || "";
      if (savedKec) {
        /* eslint-disable react-hooks/set-state-in-effect */
        setKec(savedKec);
        setKel(savedKel);
        /* eslint-enable react-hooks/set-state-in-effect */
      }
    } catch {}
  }, []);

  const kecList = Object.keys(SCHED);
  const kelList = kec ? Object.keys(SCHED[kec]) : [];
  const sc = (kec && kel && SCHED[kec] && SCHED[kec][kel]) || null;

  const onKec = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setKec(e.target.value);
    setKel("");
  };
  const onKel = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setKel(value);
    try {
      localStorage.setItem("lk_kec", kec);
      localStorage.setItem("lk_kel", value);
    } catch {}
  };

  const remind = () => {
    if (!reminded && typeof window !== "undefined" && "Notification" in window) {
      try {
        Notification.requestPermission();
      } catch {}
    }
    setReminded(true);
  };

  const saveIcs = () => {
    if (!sc) return;
    const ics = buildIcs(kel, sc);
    const blob = new Blob([ics], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "jadwal-luluku-" + kel + ".ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="animate-fade">
      <div className="text-[clamp(22px,3vw,30px)] font-extrabold tracking-[-.02em] text-deep">Jadwal Pengangkutan</div>
      <div className="mt-1 text-[14px] text-muted">Pilih wilayahmu untuk melihat hari &amp; estimasi jam truk lewat.</div>

      <div className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3.5">
        <label className="block">
          <span className="text-[12.5px] font-bold text-muted">Kecamatan</span>
          <select value={kec} onChange={onKec} className={selectCls}>
            <option value="">Pilih kecamatan…</option>
            {kecList.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-[12.5px] font-bold text-muted">Kelurahan / Banjar</span>
          <select value={kel} onChange={onKel} className={selectCls}>
            <option value="">Pilih kelurahan…</option>
            {kelList.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </label>
      </div>

      {sc ? (
        <div className="mt-6 rounded-[18px] border border-line bg-white p-[22px]">
          <div className="flex items-center gap-2.5">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-leaf text-[22px] text-primary">
              <Icon n="calendar-event" />
            </span>
            <div>
              <div className="text-[16px] font-extrabold text-deep">{kel}</div>
              <div className="text-[12.5px] text-muted">{kec}</div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {sc.days.map((d) => (
              <span key={d} className="flex items-center gap-1.5 rounded-[10px] bg-leaf px-3 py-2 text-[13px] font-bold text-primary">
                <Icon n="truck" className="text-[15px]" />
                {d}
              </span>
            ))}
          </div>
          <div className="mt-3.5 flex items-center gap-2 text-[14px] text-ink">
            <Icon n="clock" className="text-secondary" />
            Estimasi jam: <strong>{sc.time}</strong>
          </div>
          <div className="mt-2 text-[12px] text-soft">Diperbarui {sc.upd} · jadwal dapat berubah sewaktu-waktu.</div>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              onClick={remind}
              className={`flex cursor-pointer items-center gap-[7px] rounded-[11px] border-none px-4 py-[11px] text-[14px] font-bold ${reminded ? "bg-leaf text-primary" : "bg-accent text-accent-ink"}`}
            >
              <Icon n={reminded ? "ti-bell-check" : "ti-bell"} /> {reminded ? "Pengingat aktif" : "Ingatkan saya (H-1)"}
            </button>
            <button
              onClick={saveIcs}
              className="flex cursor-pointer items-center gap-[7px] rounded-[11px] border border-line2 bg-white px-4 py-[11px] text-[14px] font-bold text-primary"
            >
              <Icon n="calendar-plus" /> Simpan ke kalender (.ics)
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-4 px-5 py-10 text-center text-soft">
          <Icon n="map-search" className="text-[40px] text-line2" />
          <div className="mt-2.5 text-[14px]">Pilih kecamatan &amp; kelurahan untuk melihat jadwal.</div>
        </div>
      )}
    </div>
  );
}
