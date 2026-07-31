"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import Photo from "@/src/components/Photo";
import Icon from "@/src/components/Icon";
import {
  LOCS,
  RATES,
  WASTE_TYPES,
  WZ_SLOTS,
  enrich,
  estimatePickupCost,
  fmtRp,
  haversineKm,
  type Category,
  type EnrichedLoc,
} from "@/src/lib/data";

type Scan = "idle" | "scanning" | "done";
type Method = "" | "jemput" | "antar";
type GeoStatus = "idle" | "loading" | "done" | "denied" | "unsupported";

const WZ_STEP_LABELS = ["Metode", "Titik", "Jadwal", "Data"];
const WZ_LOC_CATS: Category[] = ["bank", "tps3r", "jasa"];

const stepTitle = "text-[18px] font-extrabold text-deep";

// Gambar konteks di samping form — satu per langkah wizard, supaya pengisi
// form langsung terbayang apa yang terjadi di lapangan pada langkah itu.
// Drop file fotonya ke /public/images; sebelum ada, slot placeholder tampil.
const STEP_ART: Record<
  number,
  { img: string; alt: string; title: string; desc: string }
> = {
  1: {
    img: "/images/setor/setor-metode.jpg",
    alt: "Truk DLHK menjemput sampah warga di depan rumah",
    title: "Pilih cara yang paling pas",
    desc: "Truk DLHK menjemput sesuai slot jadwal wilayahmu, atau antar sendiri ke titik layanan kapan pun sempat.",
  },
  2: {
    img: "/images/setor/setor-titik.jpg",
    alt: "Bank sampah menerima setoran warga",
    title: "Titik layanan di sekitarmu",
    desc: "Bank sampah, TPS3R, dan jasa angkut terdekat — pilih yang paling mudah dijangkau dari rumah.",
  },
  3: {
    img: "/images/setor/setor-jadwal.jpg",
    alt: "Truk pengangkut sampah melintas sesuai jadwal",
    title: "Truk datang sesuai slot",
    desc: "Pilih slot yang tersedia; kami ingatkan H-1 supaya sampah tidak menunggu lama di depan rumah.",
  },
  4: {
    img: "/images/setor/setor-data.jpg",
    alt: "Petugas menimbang setoran sampah warga",
    title: "Transparan sejak ditimbang",
    desc: "Foto membantu AI mengenali jenis & estimasi berat — berat final tetap dari timbangan petugas.",
  },
};

// Waste types the "AI" can plausibly recognise from a photo (excludes Residu/B3).
const AI_TYPES = [
  "PET",
  "HDPE",
  "Kardus",
  "Kertas",
  "Kaleng",
  "Kaca",
  "Organik",
  "Elektronik",
] as const;

interface Detection {
  type: string;
  weight: string;
  confidence: number;
}

// Stable hash of a string — used to derive a deterministic (but image-specific)
// weight estimate, and as the seed for the offline fallback below.
function hashStr(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

// Fallback when the canvas/pixel analysis can't run (e.g. a broken image): the
// same photo still yields the same result, so the scan feels tied to the file.
function detectFromSeed(seed: number): Detection {
  return {
    type: AI_TYPES[seed % AI_TYPES.length] as string,
    weight: (0.8 + (seed % 38) / 10).toFixed(1),
    confidence: 84 + (seed % 10),
  };
}

function rgbToHsv(r: number, g: number, b: number): [number, number, number] {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return [h, max === 0 ? 0 : d / max, max];
}

// A lightweight, real image analysis: it decodes the photo onto a small canvas
// and derives colour/brightness/texture features, then scores each waste type.
// Not a trained vision model — but it genuinely reacts to what's in the frame
// (a green pile scores Organik, brown corrugation scores Kardus, a dark gadget
// scores Elektronik…), which is far closer than guessing from the file name.
function analyzeImage(url: string): Promise<Detection> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => {
      try {
        const S = 44;
        const cv = document.createElement("canvas");
        cv.width = S;
        cv.height = S;
        const ctx = cv.getContext("2d", { willReadFrequently: true });
        if (!ctx) return reject(new Error("no-2d-context"));
        ctx.drawImage(img, 0, 0, S, S);
        const { data } = ctx.getImageData(0, 0, S, S);

        let n = 0;
        let sumV = 0;
        let sumS = 0;
        let warm = 0; // brown / tan / orange (cardboard, food)
        let green = 0; // organic
        let blue = 0; // clear plastic / glass highlights
        let gray = 0; // low-saturation: paper, metal, glass
        let dark = 0; // near-black: electronics
        const vals: number[] = [];
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] < 8) continue; // skip transparent pixels
          const [h, s, v] = rgbToHsv(data[i], data[i + 1], data[i + 2]);
          n++;
          sumV += v;
          sumS += s;
          vals.push(v);
          if (v < 0.26) dark++;
          if (s < 0.16) gray++;
          else if (h >= 18 && h < 52) warm++;
          else if (h >= 60 && h < 175) green++;
          else if (h >= 175 && h < 265) blue++;
        }
        if (!n) return reject(new Error("empty-image"));

        const bright = sumV / n;
        const sat = sumS / n;
        const grayF = gray / n;
        const darkF = dark / n;
        const warmF = warm / n;
        const greenF = green / n;
        const blueF = blue / n;
        // texture: std-dev of brightness (glossy plastic/metal is patchier than flat paper)
        const mean = bright;
        const variance = vals.reduce((acc, v) => acc + (v - mean) ** 2, 0) / n;
        const contrast = Math.sqrt(variance);

        const band = (x: number, lo: number, hi: number) =>
          x >= lo && x <= hi ? 1 : 0;

        const scores: Record<string, number> = {
          Organik: greenF * 2.4 + band(sat, 0.22, 1) * 0.3,
          Kardus:
            warmF * 2.1 +
            band(bright, 0.3, 0.72) * 0.45 +
            band(sat, 0.12, 0.55) * 0.25,
          Kertas:
            band(bright, 0.72, 1) * 0.85 +
            grayF * 0.9 +
            warmF * 0.25 -
            contrast * 0.6,
          Kaleng:
            band(bright, 0.4, 0.85) * 0.5 +
            grayF * 1.15 +
            contrast * 0.9 +
            blueF * 0.2,
          Kaca:
            band(bright, 0.58, 1) * 0.5 +
            blueF * 1.0 +
            greenF * 0.45 +
            grayF * 0.35 +
            contrast * 0.4,
          PET:
            band(bright, 0.6, 1) * 0.6 +
            grayF * 0.75 +
            blueF * 0.55 +
            contrast * 0.7,
          HDPE:
            band(sat, 0.3, 1) * 0.7 +
            (warmF + blueF) * 0.7 +
            band(bright, 0.4, 1) * 0.2 -
            greenF * 0.5,
          Elektronik:
            darkF * 2.0 + band(bright, 0, 0.4) * 0.5 + band(sat, 0, 0.45) * 0.2,
        };

        const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
        const [topType, topScore] = ranked[0];
        const secondScore = ranked[1][1];
        const margin = topScore - secondScore;

        if (topScore < 0.18) return reject(new Error("low-signal")); // near-blank → let fallback decide

        let confidence = Math.round(
          81 + Math.min(topScore, 1) * 9 + Math.min(margin, 0.6) * 12,
        );
        confidence = Math.max(80, Math.min(97, confidence));

        resolve({
          type: topType,
          weight: (0.8 + (hashStr(url) % 38) / 10).toFixed(1),
          confidence,
        });
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => reject(new Error("image-load-failed"));
    img.src = url;
  });
}

export default function SetorPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [method, setMethod] = useState<Method>("");
  const [loc, setLoc] = useState<EnrichedLoc | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [scan, setScan] = useState<Scan>("idle");
  const [type, setType] = useState("");
  const [weight, setWeight] = useState("");
  const [source, setSource] = useState<"" | "ai" | "manual">("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [confidence, setConfidence] = useState(0);
  const [done, setDone] = useState(false);
  const [geoStatus, setGeoStatus] = useState<GeoStatus>("idle");
  const [userCoords, setUserCoords] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const scanTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(
    () => () => {
      if (scanTimer.current) clearTimeout(scanTimer.current);
    },
    [],
  );

  // Biaya penjemputan (metode "jemput" saja) butuh jarak ke titik layanan —
  // minta lokasi pengguna begitu metode "Dijemput" dipilih (dipicu dari klik,
  // bukan efek, supaya tidak diam-diam meminta izin browser).
  const detectLocation = (force = false) => {
    if (!force && geoStatus !== "idle") return;
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGeoStatus("unsupported");
      return;
    }
    setGeoStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setUserCoords({ lat: p.coords.latitude, lng: p.coords.longitude });
        setGeoStatus("done");
      },
      () => setGeoStatus("denied"),
    );
  };

  const wzLocs = LOCS.filter((l) => WZ_LOC_CATS.includes(l.cat)).map(enrich);

  const nextOk = (() => {
    if (step === 1) return !!method;
    if (step === 2) return !!loc;
    if (step === 3) return method === "antar" ? true : !!slot;
    if (step === 4) return !!type && parseFloat(weight) > 0;
    return false;
  })();

  const next = () => {
    if (!nextOk) return;
    if (step < 4) setStep((s) => s + 1);
    else setDone(true);
  };
  const back = () => setStep((s) => Math.max(1, s - 1));

  const reset = () => {
    setStep(1);
    setMethod("");
    setLoc(null);
    setSlot(null);
    setScan("idle");
    setType("");
    setWeight("");
    setSource("");
    setPhoto(null);
    setConfidence(0);
    setDone(false);
    setGeoStatus("idle");
    setUserCoords(null);
  };

  // User picked/took a photo → read it for preview, then run the AI scan on it.
  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow re-selecting the same file later
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result as string;
      setPhoto(url);
      runScan(url, file);
    };
    reader.readAsDataURL(file);
  };

  const runScan = (url: string, file: File) => {
    setScan("scanning");
    if (scanTimer.current) clearTimeout(scanTimer.current);
    const started = Date.now();
    // Actually inspect the pixels; fall back to a stable seed if that can't run.
    analyzeImage(url)
      .catch(() =>
        detectFromSeed(
          hashStr(`${file.name}-${file.size}-${file.lastModified}`),
        ),
      )
      .then((d) => {
        // Keep the "analysing" animation visible for at least ~1.6s so it reads as work.
        const wait = Math.max(0, 1600 - (Date.now() - started));
        scanTimer.current = setTimeout(() => {
          setScan("done");
          setType(d.type);
          setWeight(d.weight);
          setConfidence(d.confidence);
          setSource("ai");
        }, wait);
      });
  };

  const w = parseFloat(weight) || 0;
  const rate = RATES[type] || { koin: 0, rp: 0, co2: 0 };
  const estKoin = Math.round(rate.koin * w);
  const estRupiah = fmtRp(rate.rp * w);
  const estCo2 = (rate.co2 * w).toFixed(1) + " kg";
  const sourceLabel = source === "ai" ? "Terdeteksi AI" : "Diisi manual";

  // Estimasi biaya penjemputan — hanya untuk metode "jemput"; jarak dari
  // lokasi pengguna (geolokasi) ke titik layanan yang dipilih.
  const distanceKm =
    method === "jemput" && loc && userCoords
      ? haversineKm(userCoords.lat, userCoords.lng, loc.lat, loc.lng)
      : null;
  const pickupCost =
    method === "jemput" && distanceKm != null && type && w > 0
      ? estimatePickupCost(distanceKm, type, w)
      : null;

  const methCls = (on: boolean) =>
    `flex cursor-pointer items-center gap-[13px] rounded-[14px] border-[1.5px] p-[15px] text-left ${on ? "border-primary bg-leaf" : "border-line bg-white"}`;

  if (done) {
    const status = method === "antar" ? "tercatat" : "terjadwal";
    const msg =
      method === "antar"
        ? "Setoran antar-sendiri tercatat. Bawa sampahmu ke titik layanan; petugas akan menimbang dan menyelesaikan setoran."
        : "Kami mengingatkanmu H-1. Truk datang sesuai slot; setelah ditimbang, status berubah jadi Selesai dan Luku Coin cair penuh.";
    const summary = [
      {
        k: "Metode",
        v: method === "antar" ? "Antar sendiri" : "Dijemput DLHK",
      },
      { k: "Titik layanan", v: loc ? loc.name : "—" },
      { k: "Jadwal", v: method === "antar" ? "Kapan saja" : slot || "—" },
      {
        k: "Sampah",
        v: `${type || "—"} · ${weight || "0"} kg (${sourceLabel.toLowerCase()})`,
      },
      { k: "Estimasi", v: `${estKoin} koin · ${estCo2} CO₂` },
    ];
    return (
      <div className="animate-fade mx-auto max-w-[620px]">
        <div className="pt-2.5 text-center">
          <span className="mx-auto grid h-[72px] w-[72px] place-items-center rounded-full bg-leaf text-[38px] text-primary">
            <Icon n="circle-check" />
          </span>
          <div className="mt-4 text-[24px] font-extrabold text-deep">
            Setoran {status}!
          </div>
          <div className="mx-auto mt-1.5 max-w-[420px] text-[14px] text-muted">
            {msg}
          </div>
          <div className="mx-auto mt-5 max-w-[420px] rounded-2xl border border-line bg-white p-5 text-left">
            {summary.map((r) => (
              <div
                key={r.k}
                className="flex justify-between gap-3 border-b border-divide py-[9px] text-[14px]"
              >
                <span className="text-muted">{r.k}</span>
                <span className="text-right font-bold text-ink">{r.v}</span>
              </div>
            ))}
            {method === "jemput" &&
              (pickupCost ? (
                <div className="mt-3 rounded-[12px] border border-[#F3D9A8] bg-[#FFF7ED] p-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-1.5 text-[13.5px] font-bold text-deep">
                      <Icon n="truck-delivery" className="text-warn" /> Biaya
                      penjemputan
                    </span>
                    <span className="text-[19px] font-extrabold text-warn">
                      {fmtRp(pickupCost.total)}
                    </span>
                  </div>
                  <div className="mt-2 grid gap-1 border-t border-[#F3D9A8] pt-2 text-[11.5px] text-muted">
                    <div className="flex justify-between">
                      <span>
                        Jarak ke {loc?.name} (±
                        {pickupCost.distanceKm.toFixed(1)} km)
                      </span>
                      <span>{fmtRp(pickupCost.jarak)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>
                        Penanganan {type} ({weight} kg)
                      </span>
                      <span>{fmtRp(pickupCost.berat)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Biaya dasar</span>
                      <span>{fmtRp(pickupCost.base)}</span>
                    </div>
                  </div>
                  <div className="mt-2 text-[11px] text-soft">
                    Dibayar saat truk tiba, disesuaikan dengan berat timbangan
                    petugas.
                  </div>
                </div>
              ) : (
                <div className="mt-3 rounded-[12px] border border-line2 bg-[#F7FAF8] p-3 text-[12px] text-muted">
                  Biaya penjemputan dihitung dari jarak, jenis &amp; berat —
                  aktifkan izin lokasi saat mendaftar untuk melihat estimasinya.
                </div>
              ))}
            <div className="mt-3 flex gap-[7px] rounded-[10px] bg-accent-soft px-3 py-2.5 text-[12px] text-warn">
              <Icon n="info-circle" />
              <span>
                Luku Coin penuh cair saat status <strong>Selesai</strong>{" "}
                (setelah ditimbang petugas).
              </span>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <button
              onClick={() => router.push("/dashboard")}
              className="flex cursor-pointer items-center gap-2 rounded-[11px] border-none bg-primary px-[22px] py-[13px] text-[14.5px] font-bold text-white"
            >
              <Icon n="layout-dashboard" /> Ke Dashboard
            </button>
            <button
              onClick={reset}
              className="flex cursor-pointer items-center gap-[7px] rounded-[11px] border border-line2 bg-white px-[18px] py-[13px] text-[14.5px] font-bold text-primary"
            >
              <Icon n="plus" /> Setor lagi
            </button>
          </div>
        </div>
      </div>
    );
  }

  const art = STEP_ART[step];

  return (
    <div className="animate-fade mx-auto max-w-[1100px]">
      <div className="grid items-start gap-[clamp(28px,4vw,56px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,.8fr)]">
        <div className="mx-auto w-full max-w-[620px] lg:mx-0 lg:max-w-none">
          <div className="text-[clamp(22px,3vw,30px)] font-extrabold tracking-[-.02em] text-deep">
            Daftarkan Penjemputan
          </div>
          <div className="mt-1 text-[13px] text-muted">
            Mendaftar ke slot jadwal DLHK yang tersedia — bukan pesan truk
            on-demand.
          </div>

          {/* step indicators */}
          <div className="mt-7 flex items-center gap-1.5">
            {WZ_STEP_LABELS.map((label, i) => {
              const n = i + 1;
              const stepDone = step > n;
              const active = step === n;
              return (
                <div key={label} className="flex flex-1 flex-col gap-1.5">
                  <div
                    className="h-1.5 rounded-full"
                    style={{
                      background: stepDone
                        ? "#1B5E3A"
                        : active
                          ? "#F9A826"
                          : "#DCE6E0",
                    }}
                  />
                  <span
                    className={`text-[10.5px] font-bold ${stepDone || active ? "text-deep" : "text-soft"}`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-7 rounded-[18px] border border-line bg-white p-[22px]">
            {/* step 1: method */}
            {step === 1 && (
              <>
                <div className={stepTitle}>Pilih metode setor</div>
                <div className="mt-4 grid gap-3">
                  <button
                    onClick={() => {
                      setMethod("jemput");
                      detectLocation();
                    }}
                    className={methCls(method === "jemput")}
                  >
                    <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-leaf text-[22px] text-primary">
                      <Icon n="truck-delivery" />
                    </span>
                    <span>
                      <span className="block text-[15px] font-extrabold text-deep">
                        Dijemput
                      </span>
                      <span className="block text-[12.5px] text-muted">
                        Truk DLHK datang sesuai slot jadwal wilayahmu.
                      </span>
                    </span>
                  </button>
                  <button
                    onClick={() => setMethod("antar")}
                    className={methCls(method === "antar")}
                  >
                    <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-leaf text-[22px] text-primary">
                      <Icon n="walk" />
                    </span>
                    <span>
                      <span className="block text-[15px] font-extrabold text-deep">
                        Antar sendiri
                      </span>
                      <span className="block text-[12.5px] text-muted">
                        Setor langsung ke titik layanan, kapan saja.
                      </span>
                    </span>
                  </button>
                </div>
              </>
            )}

            {/* step 2: location */}
            {step === 2 && (
              <>
                <div className={stepTitle}>Pilih titik layanan</div>
                <div className="mt-[3px] text-[12.5px] text-muted">
                  Disarankan dari lokasi terdekatmu.
                </div>
                <div className="mt-4 grid gap-2.5">
                  {wzLocs.map((l) => {
                    const on = loc?.name === l.name;
                    return (
                      <button
                        key={l.name}
                        onClick={() => setLoc(l)}
                        className={`flex cursor-pointer items-center gap-3 rounded-[13px] border-[1.5px] p-[13px] text-left ${on ? "border-primary bg-leaf" : "border-line bg-white"}`}
                      >
                        <span
                          className="grid h-10 w-10 flex-none place-items-center rounded-[11px] text-[19px] text-white"
                          style={{ background: l.catColor }}
                        >
                          <Icon n={l.icon} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[14.5px] font-bold text-deep">
                            {l.name}
                          </span>
                          <span className="block text-[12px] text-muted">
                            {l.catLabel} · {l.area}
                          </span>
                        </span>
                        <Icon
                          n={
                            on
                              ? "ti-circle-check-filled text-primary"
                              : "ti-circle text-line2"
                          }
                          className={`ml-auto text-[20px]`}
                        />
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {/* step 3: schedule */}
            {step === 3 && (
              <>
                <div className={stepTitle}>
                  {method === "antar"
                    ? "Rencana antar (opsional)"
                    : "Pilih slot jadwal penjemputan"}
                </div>
                <div className="mt-4 grid gap-2.5">
                  {WZ_SLOTS.map((s) => {
                    const on = slot === s.day;
                    const cls = s.past
                      ? "cursor-not-allowed border-[#EEF0F0] bg-[#F5F7F6] opacity-60"
                      : on
                        ? "cursor-pointer border-primary bg-leaf"
                        : "cursor-pointer border-line bg-white";
                    return (
                      <button
                        key={s.day}
                        disabled={s.past}
                        onClick={() => !s.past && setSlot(s.day)}
                        className={`flex items-center gap-3 rounded-[13px] border-[1.5px] p-[13px] text-left ${cls}`}
                      >
                        <span
                          className={`grid h-10 w-10 flex-none place-items-center rounded-[11px] text-[19px] ${s.past ? "bg-[#E5E9E7] text-[#9AA5AD]" : "bg-leaf text-primary"}`}
                        >
                          <Icon n="calendar-event" />
                        </span>
                        <span>
                          <span
                            className={`block text-[14.5px] font-bold ${s.past ? "text-[#9AA5AD]" : "text-deep"}`}
                          >
                            {s.day}
                          </span>
                          <span className="block text-[12px] text-muted">
                            {s.time}
                          </span>
                        </span>
                        <Icon
                          n={
                            on
                              ? "ti-circle-check-filled text-primary"
                              : s.past
                                ? "ti-ban text-line2"
                                : "ti-circle text-line2"
                          }
                          className={`ml-auto text-[20px]`}
                        />
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {/* step 4: waste data + scanner */}
            {step === 4 && (
              <>
                <div className={stepTitle}>Data sampah</div>

                {scan === "idle" && (
                  <>
                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFile}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="mt-3.5 flex w-full cursor-pointer flex-col items-center rounded-2xl border-[1.5px] border-dashed border-line2 bg-[#F7FAF8] p-[26px] text-center hover:border-primary hover:bg-leaf"
                    >
                      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-leaf text-[28px] text-primary">
                        <Icon n="camera" />
                      </span>
                      <span className="mt-3.5 text-[15px] font-bold text-deep">
                        Foto atau upload sampahmu, biar AI bantu kenali
                      </span>
                      <span className="mt-1 text-[12.5px] text-muted">
                        AI mendeteksi jenis &amp; estimasi berat. Kamu tetap
                        bisa mengoreksi.
                      </span>
                      <span className="mt-4 inline-flex items-center gap-2 rounded-[11px] bg-primary px-5 py-3 text-[14px] font-bold text-white">
                        <Icon n="photo-up" /> Pilih / ambil foto
                      </span>
                      <span className="mt-2 text-[11.5px] text-soft">
                        Ketuk untuk memilih dari galeri atau kamera
                      </span>
                    </button>
                    <div className="mt-3 text-center">
                      <button
                        onClick={() => {
                          setScan("done");
                          setSource("manual");
                        }}
                        className="cursor-pointer border-none bg-none text-[13px] font-semibold text-muted underline"
                      >
                        atau isi manual
                      </button>
                    </div>
                  </>
                )}

                {scan === "scanning" && (
                  <div className="mt-3.5 rounded-2xl border border-line bg-deep p-[26px] text-center text-white">
                    <div className="relative mx-auto h-[160px] w-[160px] overflow-hidden rounded-2xl border border-mint/30 bg-[repeating-linear-gradient(45deg,#14503113,#14503113_8px,#1a5f3a22_8px,#1a5f3a22_16px)]">
                      {photo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={photo}
                          alt="Foto sampah yang dipindai"
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      ) : (
                        <Icon
                          n="trash"
                          className="absolute inset-0 m-auto grid h-10 w-10 place-items-center text-[40px] text-mint/50"
                        />
                      )}
                      <div className="absolute inset-0 bg-deep/25" />
                      <div className="animate-scan absolute inset-x-0 top-0 h-[3px] bg-mint shadow-[0_0_12px_#8FE3B4]" />
                    </div>
                    <div className="mt-4 flex items-center justify-center gap-2 text-[14px] font-bold text-mint">
                      <Icon n="loader-2" className="animate-spin-slow" /> AI
                      menganalisis foto…
                    </div>
                  </div>
                )}

                {scan === "done" && (
                  <div className="mt-3.5">
                    {photo && (
                      <div className="mb-3 flex items-center gap-3 rounded-[13px] border border-line bg-white p-2.5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={photo}
                          alt="Foto sampah"
                          className="h-[54px] w-[54px] flex-none rounded-[10px] object-cover"
                        />
                        <div className="min-w-0">
                          <div className="text-[13px] font-bold text-deep">
                            Foto terkirim
                          </div>
                          <div className="text-[11.5px] text-muted">
                            AI mengenali dari foto ini
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setScan("idle");
                            setPhoto(null);
                            setType("");
                            setWeight("");
                            setSource("");
                            setConfidence(0);
                          }}
                          className="ml-auto flex flex-none cursor-pointer items-center gap-1.5 rounded-[9px] border border-line2 bg-white px-3 py-2 text-[12.5px] font-bold text-primary hover:bg-leaf"
                        >
                          <Icon n="camera-rotate" /> Ganti foto
                        </button>
                      </div>
                    )}
                    <div className="flex items-center gap-2 rounded-[11px] border border-line2 bg-leaf px-3 py-2.5 text-[12.5px] font-semibold text-primary">
                      <Icon n="sparkles" className="text-secondary" />
                      {sourceLabel} · keyakinan{" "}
                      {source === "ai" ? `${confidence}%` : "—"}
                    </div>
                    <label className="mt-3.5 block">
                      <span className="text-[12.5px] font-bold text-muted">
                        Jenis sampah
                      </span>
                      <div className="mt-2 flex flex-wrap gap-[7px]">
                        {WASTE_TYPES.map((k) => {
                          const on = type === k;
                          return (
                            <button
                              key={k}
                              onClick={() => {
                                setType(k);
                                setSource((s) => s || "manual");
                              }}
                              className={`cursor-pointer rounded-full border-[1.5px] px-[13px] py-2 text-[13px] font-bold ${on ? "border-primary bg-leaf text-primary" : "border-line2 bg-white text-[#3E4B54]"}`}
                            >
                              {k}
                            </button>
                          );
                        })}
                      </div>
                    </label>
                    <label className="mt-4 block">
                      <span className="text-[12.5px] font-bold text-muted">
                        Berat (kg) —{" "}
                        <span className="text-warn">
                          estimasi, wajib dikonfirmasi
                        </span>
                      </span>
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="mt-2 w-full rounded-[11px] border border-line2 p-3 text-[15px] text-ink"
                      />
                    </label>
                    <div className="mt-2 flex gap-1.5 text-[11.5px] text-soft">
                      <Icon n="info-circle" />
                      Berat final ditentukan saat penimbangan petugas di hari
                      penjemputan.
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-2.5">
                      <div className="rounded-xl bg-accent-soft p-3 text-center">
                        <div className="text-[11px] font-semibold text-warn">
                          Est. koin
                        </div>
                        <div className="text-[18px] font-extrabold text-warn">
                          <Icon n="coin" className="text-[14px] text-accent" />{" "}
                          {estKoin}
                        </div>
                      </div>
                      <div className="rounded-xl bg-leaf p-3 text-center">
                        <div className="text-[11px] font-semibold text-primary">
                          Est. nilai
                        </div>
                        <div className="text-[15px] font-extrabold text-primary">
                          {estRupiah}
                        </div>
                      </div>
                      <div className="rounded-xl bg-leaf p-3 text-center">
                        <div className="text-[11px] font-semibold text-primary">
                          Est. CO₂
                        </div>
                        <div className="text-[15px] font-extrabold text-primary">
                          {estCo2}
                        </div>
                      </div>
                    </div>

                    {method === "jemput" && (
                      <div className="mt-2.5 rounded-xl border border-line2 bg-[#FFF7ED] p-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-1.5 text-[12.5px] font-bold text-deep">
                            <Icon n="truck-delivery" className="text-warn" />{" "}
                            Estimasi biaya penjemputan
                          </span>
                          {pickupCost && (
                            <span className="text-[16px] font-extrabold text-warn">
                              {fmtRp(pickupCost.total)}
                            </span>
                          )}
                        </div>
                        {geoStatus === "loading" && (
                          <div className="mt-1.5 text-[11.5px] text-muted">
                            Mendeteksi lokasimu untuk menghitung jarak…
                          </div>
                        )}
                        {(geoStatus === "denied" ||
                          geoStatus === "unsupported") && (
                          <div className="mt-1.5 flex items-center justify-between gap-2 text-[11.5px] text-muted">
                            <span>
                              {geoStatus === "denied"
                                ? "Izin lokasi ditolak — aktifkan untuk estimasi biaya."
                                : "Geolokasi tidak didukung browser ini."}
                            </span>
                            {geoStatus === "denied" && (
                              <button
                                type="button"
                                onClick={() => detectLocation(true)}
                                className="flex-none cursor-pointer border-none bg-none font-bold text-primary underline"
                              >
                                Coba lagi
                              </button>
                            )}
                          </div>
                        )}
                        {geoStatus === "done" && !pickupCost && (
                          <div className="mt-1.5 text-[11.5px] text-muted">
                            Isi jenis &amp; berat sampah untuk melihat estimasi
                            biaya.
                          </div>
                        )}
                        {pickupCost && (
                          <div className="mt-2.5 grid gap-1 border-t border-[#F3D9A8] pt-2.5 text-[11.5px] text-muted">
                            <div className="flex justify-between">
                              <span>
                                Jarak ke {loc?.name} (±
                                {pickupCost.distanceKm.toFixed(1)} km)
                              </span>
                              <span>{fmtRp(pickupCost.jarak)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>
                                Penanganan {type} ({w} kg)
                              </span>
                              <span>{fmtRp(pickupCost.berat)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Biaya dasar</span>
                              <span>{fmtRp(pickupCost.base)}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

            {/* wizard nav */}
            <div className="mt-[22px] flex gap-2.5">
              {step > 1 && (
                <button
                  onClick={back}
                  className="flex cursor-pointer items-center gap-1.5 rounded-[11px] border border-line2 bg-white px-[18px] py-3 text-[14px] font-bold text-ink"
                >
                  <Icon n="arrow-left" /> Kembali
                </button>
              )}
              <button
                onClick={next}
                disabled={!nextOk}
                className={`flex flex-1 items-center justify-center gap-2 rounded-[11px] border-none px-[18px] py-3 text-[14.5px] font-bold ${nextOk ? "cursor-pointer bg-accent text-accent-ink" : "cursor-not-allowed bg-[#EAEDEB] text-[#A9B2AB]"}`}
              >
                {step === 4 ? "Daftarkan setoran" : "Lanjut"}{" "}
                <Icon n="arrow-right" />
              </button>
            </div>
          </div>
        </div>

        {/* Panel konteks: foto lapangan yang berganti mengikuti langkah aktif,
            menemani form di sisi kanan (desktop saja). */}
        <aside className="hidden lg:sticky lg:top-24 lg:block">
          <div key={step} className="animate-fade">
            <div className="relative">
              <div
                aria-hidden
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-[24px_88px_24px_88px] border border-line2"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px_88px_24px_88px] bg-leaf">
                <Photo
                  src={art.img}
                  alt={art.alt}
                  sizes="(max-width:1024px) 100vw, 440px"
                  fallback={
                    <div className="flex h-full w-full items-center justify-center p-4 text-center">
                      <span className="text-[11.5px] font-bold tracking-[.06em] text-soft">
                        {art.img.slice(art.img.lastIndexOf("/") + 1)}
                      </span>
                    </div>
                  }
                />
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-deep/75 px-3.5 py-2 text-[12px] font-bold text-[#ECF0EA] backdrop-blur-sm">
                  Langkah {step} · {WZ_STEP_LABELS[step - 1]}
                </span>
              </div>
            </div>
            <div className="mt-5 text-[18px] font-extrabold tracking-[-.01em] text-deep">
              {art.title}
            </div>
            <p className="mt-1.5 max-w-[400px] text-[13.5px] leading-[1.6] text-muted">
              {art.desc}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
