"use client";

import "leaflet/dist/leaflet.css";
import type { CircleMarker, LayerGroup, Map as LMap } from "leaflet";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CATMETA, LOCS, enrich, type Category, type EnrichedLoc } from "@/src/lib/data";
import Icon from "@/src/components/Icon";

type LeafletModule = typeof import("leaflet");

const chipDef: { k: "all" | Category; l: string }[] = [
  { k: "all", l: "Semua" },
  { k: "bank", l: "Bank Sampah" },
  { k: "tps", l: "TPS" },
  { k: "tps3r", l: "TPS3R" },
  { k: "kumpul", l: "Titik Kumpul" },
  { k: "jasa", l: "Jasa Angkut" },
];

export default function PetaPage() {
  const router = useRouter();
  const [mapCat, setMapCat] = useState<"all" | Category>("all");
  const [sel, setSel] = useState<EnrichedLoc | null>(null);
  const [geoNote, setGeoNote] = useState("");

  const elRef = useRef<HTMLDivElement>(null);
  const LRef = useRef<LeafletModule | null>(null);
  const mapRef = useRef<LMap | null>(null);
  const layerRef = useRef<LayerGroup | null>(null);
  const meRef = useRef<CircleMarker | null>(null);
  const catRef = useRef(mapCat);

  // Draw markers for the currently-active category. Reads the category from a ref
  // so the callback stays stable while the Leaflet layers live outside React.
  const renderMarkers = useCallback(() => {
    const L = LRef.current;
    const layer = layerRef.current;
    if (!L || !layer) return;
    layer.clearLayers();
    const cat = catRef.current;
    LOCS.filter((l) => cat === "all" || l.cat === cat).forEach((l) => {
      const m = CATMETA[l.cat];
      const html = `<div style="width:32px;height:32px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:${m.color};box-shadow:0 3px 8px rgba(0,0,0,.35);display:grid;place-items:center;border:2px solid #fff;"><i class="ti ${m.icon}" style="transform:rotate(45deg);color:#fff;font-size:15px;line-height:1;"></i></div>`;
      const icon = L.divIcon({ html, className: "", iconSize: [32, 32], iconAnchor: [16, 32] });
      const mk = L.marker([l.lat, l.lng], { icon }).addTo(layer);
      mk.on("click", () => setSel(enrich(l)));
    });
  }, []);

  // Initialise the Leaflet map once, loading the library on the client only.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default as unknown as LeafletModule;
      if (cancelled || !elRef.current || mapRef.current) return;
      LRef.current = L;
      const map = L.map(elRef.current, { zoomControl: true, scrollWheelZoom: false }).setView([-8.656, 115.216], 13);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; OpenStreetMap" }).addTo(map);
      layerRef.current = L.layerGroup().addTo(map);
      mapRef.current = map;
      renderMarkers();
      setTimeout(() => map.invalidateSize(), 120);
    })();
    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        layerRef.current = null;
        meRef.current = null;
      }
    };
  }, [renderMarkers]);

  // Re-draw markers whenever the active category changes.
  useEffect(() => {
    catRef.current = mapCat;
    renderMarkers();
  }, [mapCat, renderMarkers]);

  function myLocation() {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGeoNote("Geolokasi tidak didukung browser ini. Pilih kelurahan manual di menu Jadwal.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (p) => {
        const L = LRef.current;
        const map = mapRef.current;
        if (L && map) {
          map.setView([p.coords.latitude, p.coords.longitude], 14);
          if (meRef.current) meRef.current.remove();
          meRef.current = L.circleMarker([p.coords.latitude, p.coords.longitude], { radius: 9, color: "#2A6FDB", fillColor: "#2A6FDB", fillOpacity: 0.7, weight: 3 })
            .addTo(map)
            .bindPopup("Perkiraan lokasimu")
            .openPopup();
        }
        setGeoNote("");
      },
      () => setGeoNote("Izin lokasi ditolak / gagal. Kamu bisa memilih kelurahan manual di menu Jadwal sebagai gantinya.")
    );
  }

  return (
    <div className="animate-fade">
      <div className="text-[clamp(22px,3vw,30px)] font-extrabold tracking-[-.02em] text-deep">Peta TPS &amp; Bank Sampah</div>
      <div className="mt-1 text-[14px] text-muted">Temukan titik pengelolaan sampah terdekat beserta status kondisinya.</div>

      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2.5 pt-[22px]">
        {chipDef.map((c) => {
          const on = mapCat === c.k;
          const dot = c.k === "all" ? "#5F6B76" : CATMETA[c.k].color;
          return (
            <button
              key={c.k}
              onClick={() => setMapCat(c.k)}
              className={`flex flex-none cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-[13px] font-bold ${on ? "border-primary bg-leaf text-primary" : "border-line2 bg-white text-[#3E4B54]"}`}
            >
              <span className="h-[9px] w-[9px] rounded-full" style={{ background: dot }} />
              {c.l}
            </button>
          );
        })}
      </div>

      {/* `isolate` mengurung z-index internal Leaflet (pane/kontrol s.d. 1000+)
          agar peta tidak menimpa drawer navigasi mobile (z-50). */}
      <div className="relative isolate z-0 mt-1.5 overflow-hidden rounded-2xl border border-line2">
        <div ref={elRef} className="h-[440px] w-full bg-[#dfe7e2]" />
        <button
          onClick={myLocation}
          className="absolute right-3 top-3 z-[1000] flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-line2 bg-white px-[13px] py-[9px] text-[13px] font-bold text-primary shadow-[0_4px_12px_rgba(0,0,0,.12)]"
        >
          <Icon n="current-location" /> Lokasi saya
        </button>

        {sel && (
          <div className="animate-fade absolute bottom-3 left-3 z-[1200] w-[calc(100%-24px)] max-w-[360px] rounded-2xl border border-line bg-white p-4 shadow-[0_16px_44px_rgba(0,0,0,.22)]">
            <div className="flex items-start gap-[11px]">
              <span className="grid h-10 w-10 flex-none place-items-center rounded-[11px] text-[20px] text-white" style={{ background: sel.catColor }}>
                <Icon n={sel.icon} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[15px] font-extrabold text-deep">{sel.name}</div>
                <div className="text-[12px] text-muted">
                  {sel.catLabel} · {sel.area}
                </div>
                <div className="mt-0.5 flex items-start gap-1 text-[11.5px] text-soft">
                  <Icon n="map-pin" className="mt-[1px] flex-none text-[12px] text-secondary" />
                  <span className="line-clamp-2">{sel.alamat}</span>
                </div>
              </div>
              <button onClick={() => setSel(null)} className="cursor-pointer border-none bg-none p-0 text-[20px] text-soft">
                <Icon n="x" />
              </button>
            </div>
            <div className="mt-2.5 flex items-center gap-1.5 text-[12px] font-bold" style={{ color: sel.statusColor }}>
              <span className="h-2 w-2 rounded-full" style={{ background: sel.statusColor }} />
              {sel.statusLabel}
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {sel.types.map((t) => (
                <span key={t} className="rounded-full bg-leaf px-2 py-[3px] text-[11px] font-semibold text-primary">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-2.5 flex items-center gap-1.5 text-[12.5px] text-muted">
              <Icon n="clock" className="text-secondary" />
              {sel.hours}
            </div>
            <div className="mt-3.5 flex gap-2">
              <a
                href={sel.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-[10px] border border-line2 p-2.5 text-[13px] font-bold text-primary"
              >
                <Icon n="navigation" /> Arah
              </a>
              <button
                onClick={() => router.push("/setor")}
                className="flex flex-[1.4] cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border-none bg-accent p-2.5 text-[13px] font-bold text-accent-ink"
              >
                <Icon n="scan" /> Daftarkan setor
              </button>
            </div>
          </div>
        )}
      </div>

      {geoNote && (
        <div className="mt-2.5 rounded-[10px] border border-warn-line bg-warn-bg px-3 py-2.5 text-[12.5px] text-warn">{geoNote}</div>
      )}
    </div>
  );
}
