const karbonEquiv = [
  { icon: "ti-trees", value: "±3 pohon", label: "menyerap CO₂ setahun" },
  { icon: "ti-motorbike", value: "168 km", label: "setara berkendara motor" },
  { icon: "ti-bulb", value: "52 kWh", label: "listrik rumah tangga" },
];

const kbData = [
  { label: "Plastik (PET/HDPE)", kg: 18, color: "#1B5E3A" },
  { label: "Logam / kaleng", kg: 11, color: "#4CAF7D" },
  { label: "Kertas & kardus", kg: 7, color: "#8FE3B4" },
  { label: "Kaca", kg: 3, color: "#C9DED2" },
  { label: "Organik (kompos)", kg: 2, color: "#F9A826" },
];
const kbMax = Math.max(...kbData.map((x) => x.kg));

const kmData = [3, 5, 6, 8, 7, 12];
const kmMax = Math.max(...kmData);

export default function KarbonPage() {
  return (
    <div className="animate-fade">
      <div className="text-[clamp(22px,3vw,30px)] font-extrabold tracking-[-.02em] text-deep">Karbon Tracking</div>
      <div className="mt-1 text-[14px] text-muted">Setiap kg sampah yang kamu setor dikonversi jadi emisi CO₂ yang berhasil dihindari.</div>

      <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] items-start gap-[18px]">
        <div className="rounded-[20px] bg-[linear-gradient(155deg,#166043,#0B3220)] p-[26px] text-[#EAF3ED]">
          <div className="text-[13px] text-[#B9D2C4]">Total CO₂ terhemat</div>
          <div className="text-[46px] font-extrabold leading-none tracking-[-.03em] text-white">
            41,0 <span className="text-[22px] text-mint">kg</span>
          </div>
          <div className="mt-1.5 flex items-center gap-1.5 text-[13px] text-mint">
            <i className="ti ti-trending-up" /> +6,2 kg bulan ini
          </div>
          <div className="my-5 h-px bg-white/[.12]" />
          <div className="text-[12.5px] font-bold uppercase tracking-[.05em] text-[#8FA99A]">Setara dengan</div>
          <div className="mt-3.5 grid gap-3">
            {karbonEquiv.map((e) => (
              <div key={e.label} className="flex items-center gap-3">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-[11px] bg-mint/[.14] text-[20px] text-mint">
                  <i className={`ti ${e.icon}`} />
                </span>
                <div>
                  <div className="text-[17px] font-extrabold leading-[1.1] text-white">{e.value}</div>
                  <div className="text-[12px] text-[#B9D2C4]">{e.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-[18px]">
          <div className="rounded-[18px] border border-line bg-white p-5">
            <div className="text-[15px] font-bold text-deep">Kontribusi per jenis sampah</div>
            <div className="mt-4 grid gap-[13px]">
              {kbData.map((b) => (
                <div key={b.label}>
                  <div className="mb-1.5 flex justify-between text-[13px]">
                    <span className="font-semibold text-ink">{b.label}</span>
                    <span className="font-bold text-primary">{b.kg} kg</span>
                  </div>
                  <div className="h-[9px] overflow-hidden rounded-full bg-[#EEF3F0]">
                    <div className="h-full rounded-full" style={{ width: `${Math.round((b.kg / kbMax) * 100)}%`, background: b.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[18px] border border-line bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-[15px] font-bold text-deep">Tren 6 bulan</span>
              <span className="text-[12px] text-muted">kg CO₂ / bulan</span>
            </div>
            <div className="mt-4 flex h-[130px] items-end gap-2.5">
              {kmData.map((v, i) => (
                <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                  <span className="text-[10.5px] font-bold text-primary">{v}</span>
                  <div className="w-full rounded-t-md" style={{ background: i === kmData.length - 1 ? "#1B5E3A" : "#9FCFB4", height: Math.round((v / kmMax) * 100) + 8 }} />
                  <span className="text-[10px] text-soft">{"M" + (i + 1)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
