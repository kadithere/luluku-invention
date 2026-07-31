"use client";

import { useRef, useState, type ChangeEvent } from "react";
import Icon from "@/src/components/Icon";

const laporCatsDef = [
  { v: "tumpukan", l: "Tumpukan liar" },
  { v: "bakar", l: "Pembakaran sampah" },
  { v: "sungai", l: "Sampah di sungai" },
  { v: "b3", l: "Limbah B3" },
];

const fieldLabel = "mt-5 text-[12.5px] font-bold text-muted";
const inputCls =
  "min-w-0 flex-1 rounded-[11px] border border-line2 p-3 text-[14px] text-ink";

export default function LaporPage() {
  const [cat, setCat] = useState("");
  const [loc, setLoc] = useState("");
  const [desc, setDesc] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [ticket, setTicket] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const catLabel = laporCatsDef.find((c) => c.v === cat)?.l || "-";
  const disabled = !(cat && loc.trim());

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow re-selecting the same file later
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result as string);
    reader.readAsDataURL(file);
  };

  const useGeo = () => {
    if (typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (p) =>
          setLoc(
            `Koordinat ${p.coords.latitude.toFixed(5)}, ${p.coords.longitude.toFixed(5)}`,
          ),
        () => {},
      );
    }
  };

  const submit = () => {
    if (disabled) return;
    setTicket("LP-" + Math.random().toString(36).slice(2, 7).toUpperCase());
    setSent(true);
  };

  const reset = () => {
    setSent(false);
    setCat("");
    setLoc("");
    setDesc("");
    setPhoto(null);
    setTicket("");
  };

  if (sent) {
    const preview = `LAPORAN SAMPAH LIAR — LULUKU\nNo: ${ticket}\nJenis: ${catLabel}\nLokasi: ${loc}\nFoto: ${photo ? "terlampir" : "tidak ada"}\nCatatan: ${desc || "-"}`;
    const waUrl =
      "https://wa.me/6281200000000?text=" + encodeURIComponent(preview);
    return (
      <div className="animate-fade mx-auto max-w-[620px]">
        <div className="pt-2.5 text-center">
          <span className="mx-auto grid h-[72px] w-[72px] place-items-center rounded-full bg-leaf text-[38px] text-primary">
            <Icon n="flag-check" />
          </span>
          <div className="mt-4 text-[24px] font-extrabold text-deep">
            Laporan terekam!
          </div>
          <div className="mx-auto mt-1.5 max-w-[440px] text-[14px] text-muted">
            No. laporan <strong className="text-primary">{ticket}</strong>.
            Teruskan ke DLH agar segera ditindaklanjuti.
          </div>
          <div className="mx-auto mt-5 max-w-[460px] rounded-2xl border border-line bg-white p-5 text-left">
            <div className="text-[12px] font-bold uppercase tracking-[.05em] text-soft">
              Ringkasan laporan
            </div>
            {photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photo}
                alt="Foto temuan sampah liar"
                className="mt-3 h-[160px] w-full rounded-[12px] object-cover"
              />
            )}
            <div className="mt-3 whitespace-pre-line text-[13.5px] leading-[1.6] text-ink">
              {preview}
            </div>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-[11px] bg-primary px-5 py-[13px] text-[14.5px] font-bold text-white"
            >
              <Icon n="brand-whatsapp" className="text-[18px]" /> Teruskan ke
              DLH
            </a>
            <button
              onClick={reset}
              className="flex cursor-pointer items-center gap-[7px] rounded-[11px] border border-line2 bg-white px-[18px] py-[13px] text-[14.5px] font-bold text-primary"
            >
              <Icon n="plus" /> Lapor lagi
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade mx-auto max-w-[620px]">
      <div className="text-[clamp(22px,3vw,30px)] font-extrabold tracking-[-.02em] text-deep">
        Lapor Sampah Liar
      </div>
      <div className="mt-1 text-[14px] text-muted">
        Laporkan tumpukan sampah liar agar dapat ditindak lanjuti oleh tim kami.
      </div>

      <div className="mt-6 rounded-[18px] border border-line bg-white p-[22px]">
        <div className="text-[12.5px] font-bold text-muted">Jenis temuan</div>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {laporCatsDef.map((c) => {
            const on = cat === c.v;
            return (
              <button
                key={c.v}
                onClick={() => setCat(c.v)}
                className={`cursor-pointer rounded-full border-[1.5px] px-3.5 py-[9px] text-[13px] font-bold ${on ? "border-primary bg-leaf text-primary" : "border-line2 bg-white text-[#3E4B54]"}`}
              >
                {c.l}
              </button>
            );
          })}
        </div>

        <div className={fieldLabel}>Lokasi</div>
        <div className="mt-2.5 flex gap-2">
          <input
            value={loc}
            onChange={(e) => setLoc(e.target.value)}
            placeholder="Alamat / patokan lokasi"
            className={inputCls}
          />
          <button
            onClick={useGeo}
            aria-label="Ambil lokasi saat ini"
            className="flex flex-none cursor-pointer items-center gap-1.5 rounded-[11px] border border-line2 bg-leaf px-3.5 text-[13px] font-bold text-primary"
          >
            <Icon n="current-location" />
          </button>
        </div>

        <div className={fieldLabel}>Foto (opsional)</div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden"
        />
        {photo ? (
          <div className="mt-2.5 flex items-center gap-3 rounded-[14px] border-[1.5px] border-secondary bg-leaf p-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo}
              alt="Foto temuan sampah liar"
              className="h-[64px] w-[64px] flex-none rounded-[10px] object-cover"
            />
            <div className="min-w-0">
              <div className="text-[13.5px] font-bold text-deep">
                Foto terlampir
              </div>
              <div className="text-[11.5px] text-muted">
                Ikut dilampirkan ke laporan DLH
              </div>
            </div>
            <div className="ml-auto flex flex-none gap-1.5">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex cursor-pointer items-center gap-1.5 rounded-[9px] border border-line2 bg-white px-3 py-2 text-[12.5px] font-bold text-primary hover:bg-leaf"
              >
                <Icon n="camera-rotate" /> Ganti
              </button>
              <button
                type="button"
                onClick={() => setPhoto(null)}
                aria-label="Hapus foto"
                className="flex cursor-pointer items-center rounded-[9px] border border-line2 bg-white px-2.5 py-2 text-[15px] text-danger hover:bg-danger hover:text-white"
              >
                <Icon n="trash" />
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="mt-2.5 w-full cursor-pointer rounded-[14px] border-[1.5px] border-dashed border-line2 bg-[#F7FAF8] p-[22px] text-center hover:border-primary hover:bg-leaf"
          >
            <span className="mx-auto grid h-[46px] w-[46px] place-items-center rounded-xl bg-leaf text-[23px] text-primary">
              <Icon n="camera-plus" />
            </span>
            <div className="mt-2.5 text-[13.5px] font-bold text-deep">
              Ketuk untuk lampirkan foto
            </div>
            <div className="mt-1 text-[11.5px] text-muted">
              Pilih dari galeri atau ambil langsung dari kamera
            </div>
          </button>
        )}

        <div className={fieldLabel}>Deskripsi</div>
        <textarea
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Contoh: tumpukan karung di pinggir sungai, ±10 kantong, mulai berbau…"
          className="mt-2.5 min-h-[88px] w-full resize-y rounded-[11px] border border-line2 p-3 text-[14px] text-ink"
        />

        <button
          onClick={submit}
          disabled={disabled}
          className={`mt-6 flex w-full items-center justify-center gap-2 rounded-[11px] border-none p-[13px] text-[14.5px] font-bold ${disabled ? "cursor-not-allowed bg-[#EAEDEB] text-[#A9B2AB]" : "cursor-pointer bg-accent text-accent-ink"}`}
        >
          <Icon n="send" /> Kirim laporan
        </button>
      </div>
    </div>
  );
}
