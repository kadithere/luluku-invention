// All static domain data for the LULUKU app, ported 1:1 from the design prototype.
// Kept framework-agnostic (plain data + pure helpers) so any view can import it.

export type Category = "bank" | "tps" | "tps3r" | "kumpul" | "jasa";
export type Status = "ok" | "warn" | "danger";

export interface Loc {
  name: string;
  lat: number;
  lng: number;
  cat: Category;
  types: string[];
  hours: string;
  status: Status;
  area: string;
  /** Alamat/desa-kelurahan asli lokasi (data publik). */
  alamat: string;
  tarif: string;
  wa: string;
  /** Foto lokasi di /public — tampil sebagai banner; fallback otomatis jika file belum ada. */
  img: string;
}

export interface CatMeta {
  label: string;
  color: string;
  icon: string;
}

export interface StatusMeta {
  label: string;
  color: string;
}

export interface Rate {
  koin: number;
  rp: number;
  co2: number;
}

// Lokasi nyata pengelolaan sampah di Kota Denpasar (data publik: DLHK/SIDARLING
// Denpasar, portal data denpasarkota.go.id, dan pemberitaan). Koordinat bersifat
// PERKIRAAN berdasarkan pusat desa/kelurahan — bukan titik GPS presisi Google Maps;
// nomor WhatsApp masih placeholder demo (bukan kontak asli mitra).
export const LOCS: Loc[] = [
  // ---------- Bank Sampah ----------
  { name: "Bank Sampah Induk (BSI) Bali Bersih", lat: -8.6585, lng: 115.1835, cat: "bank", types: ["PET", "HDPE", "Kertas", "Kardus", "Kaleng", "Kaca"], hours: "08.00–15.00", status: "ok", area: "Denpasar Barat", alamat: "Gg. Agastia No.3, Padangsambian, Denpasar Barat", tarif: "Beli sampah (per kg)", wa: "6281200000001", img: "/images/lokasi/bsi-bali-bersih.jpg" },
  { name: "Bank Sampah Sedhana Arsa", lat: -8.679, lng: 115.234, cat: "bank", types: ["PET", "HDPE", "Kertas", "Kaleng"], hours: "08.00–14.00", status: "ok", area: "Denpasar Selatan", alamat: "Jl. Tukad Balian No.133A, Renon, Denpasar Selatan", tarif: "Beli sampah (per kg)", wa: "6281200000002", img: "/images/lokasi/bank-sampah-sedhana-arsa.jpg" },
  { name: "Bank Sampah Prema Bali Lestari", lat: -8.6655, lng: 115.2065, cat: "bank", types: ["PET", "HDPE", "PP", "Kardus", "Kaca"], hours: "08.00–16.00", status: "ok", area: "Denpasar Barat", alamat: "Jl. Gilibiaha No.3–11, Dauh Puri Klod, Denpasar Barat", tarif: "Beli sampah (per kg)", wa: "6281200000003", img: "/images/lokasi/bank-sampah-prema-bali-lestari.jpg" },
  { name: "Bank Sampah Vijasukma", lat: -8.6925, lng: 115.211, cat: "bank", types: ["Plastik", "Kertas", "Kaca", "Botol", "Minyak jelantah"], hours: "08.00–16.00", status: "ok", area: "Denpasar Selatan", alamat: "Jl. Pulau Moyo, Perum Jadi Pesona Blok VII No.8, Pedungan, Denpasar Selatan", tarif: "Beli sampah (per kg)", wa: "6281200000004", img: "/images/lokasi/bank-sampah-vijasukma.jpg" },
  { name: "Bank Sampah Abukasa", lat: -8.6165, lng: 115.2145, cat: "bank", types: ["PET", "HDPE", "Kertas", "Kaleng"], hours: "08.00–15.00", status: "ok", area: "Denpasar Utara", alamat: "Jl. Bedahulu XXI Gg. Munduk, Peguyangan, Denpasar Utara", tarif: "Beli sampah (per kg)", wa: "6281200000005", img: "/images/lokasi/bank-sampah-abukasa.jpg" },
  { name: "Bank Sampah Tegeh Sari Lestari", lat: -8.631, lng: 115.2235, cat: "bank", types: ["PET", "HDPE", "Kertas", "Kardus"], hours: "08.00–15.00", status: "ok", area: "Denpasar Utara", alamat: "Tonja, Denpasar Utara", tarif: "Beli sampah (per kg)", wa: "6281200000006", img: "/images/lokasi/bank-sampah-tegeh-sari-lestari.jpg" },

  // ---------- TPS3R / TPST ----------
  { name: "TPST Kesiman Kertalangu", lat: -8.6355, lng: 115.2585, cat: "tps3r", types: ["Organik", "Anorganik", "Residu"], hours: "07.00–16.00", status: "warn", area: "Denpasar Timur", alamat: "Jl. By Pass Ngurah Rai, Kesiman Kertalangu, Denpasar Timur", tarif: "Gratis untuk warga", wa: "6281200000007", img: "/images/lokasi/tpst-kesiman-kertalangu.jpg" },
  { name: "TPS3R Ubung Kaja", lat: -8.6375, lng: 115.202, cat: "tps3r", types: ["Organik", "Anorganik"], hours: "07.00–15.00", status: "ok", area: "Denpasar Utara", alamat: "Ubung Kaja, Denpasar Utara", tarif: "Gratis untuk warga", wa: "6281200000008", img: "/images/lokasi/tps3r-ubung-kaja.jpg" },
  { name: "TPS3R Sanur Kauh", lat: -8.6855, lng: 115.252, cat: "tps3r", types: ["Organik", "Anorganik"], hours: "07.00–15.00", status: "ok", area: "Denpasar Selatan", alamat: "Sanur Kauh, Denpasar Selatan", tarif: "Gratis untuk warga", wa: "6281200000009", img: "/images/lokasi/tps3r-sanur-kauh.jpg" },
  { name: "TPS3R Pemogan", lat: -8.7055, lng: 115.1975, cat: "tps3r", types: ["Organik", "Anorganik"], hours: "07.00–15.00", status: "ok", area: "Denpasar Selatan", alamat: "Pemogan, Denpasar Selatan", tarif: "Gratis untuk warga", wa: "6281200000010", img: "/images/lokasi/tps3r-pemogan.jpg" },
  { name: "TPST Padangsambian Kaja", lat: -8.6375, lng: 115.1865, cat: "tps3r", types: ["Organik", "Anorganik", "Residu"], hours: "07.00–16.00", status: "ok", area: "Denpasar Barat", alamat: "Padangsambian Kaja, Denpasar Barat", tarif: "Gratis untuk warga", wa: "6281200000011", img: "/images/lokasi/tpst-padangsambian-kaja.jpg" },
  { name: "TPS3R Pemecutan Kaja", lat: -8.6455, lng: 115.2065, cat: "tps3r", types: ["Organik", "Anorganik"], hours: "07.00–15.00", status: "ok", area: "Denpasar Utara", alamat: "Pemecutan Kaja, Denpasar Utara", tarif: "Gratis untuk warga", wa: "6281200000012", img: "/images/lokasi/tps3r-pemecutan-kaja.jpg" },

  // ---------- TPS ----------
  { name: "TPS Pedungan", lat: -8.6905, lng: 115.2085, cat: "tps", types: ["Campuran"], hours: "24 jam", status: "warn", area: "Denpasar Selatan", alamat: "Pedungan, Denpasar Selatan", tarif: "—", wa: "6281200000013", img: "/images/lokasi/tps-pedungan.jpg" },
  { name: "TPS Sanur", lat: -8.688, lng: 115.257, cat: "tps", types: ["Campuran"], hours: "24 jam", status: "warn", area: "Denpasar Selatan", alamat: "Sanur, Denpasar Selatan", tarif: "—", wa: "6281200000014", img: "/images/lokasi/tps-sanur.jpg" },
  { name: "TPS Ubung", lat: -8.6395, lng: 115.2075, cat: "tps", types: ["Campuran"], hours: "24 jam", status: "warn", area: "Denpasar Utara", alamat: "Ubung, Denpasar Utara", tarif: "—", wa: "6281200000015", img: "/images/lokasi/tps-ubung.jpg" },

  // ---------- Jasa Angkut (bisnis nyata; nomor WA masih placeholder demo) ----------
  { name: "Jasa Angkut Sampah Denpasar", lat: -8.67, lng: 115.22, cat: "jasa", types: ["Semua", "Bulky", "Puing"], hours: "07.00–17.00", status: "ok", area: "Denpasar Selatan", alamat: "Melayani Denpasar, Gianyar & Tabanan", tarif: "Rp 50rb–200rb / angkut", wa: "6281200000016", img: "/images/lokasi/jasa-angkut-sampah-denpasar.jpg" },
  { name: "UD Prasistha", lat: -8.652, lng: 115.2, cat: "jasa", types: ["Semua", "Komersial", "Bulky"], hours: "07.00–17.00", status: "ok", area: "Denpasar Barat", alamat: "Melayani Denpasar & Badung (hotel, resto, villa, rumah tangga)", tarif: "Nego per volume", wa: "6281200000017", img: "/images/lokasi/ud-prasistha.jpg" },
  { name: "Reresik Bali", lat: -8.662, lng: 115.211, cat: "jasa", types: ["Puing", "Bulky", "Barang bekas"], hours: "08.00–17.00", status: "ok", area: "Denpasar Barat", alamat: "Melayani Denpasar, Badung & Tabanan", tarif: "Nego per volume", wa: "6281200000018", img: "/images/lokasi/reresik-bali.jpg" },
  { name: "Jasa Buang Puing Bali", lat: -8.632, lng: 115.201, cat: "jasa", types: ["Puing", "Bulky", "Bongkaran"], hours: "08.00–17.00", status: "ok", area: "Denpasar Utara", alamat: "Jl. Kusuma Bangsa, Gatot Subroto Barat, Denpasar", tarif: "Nego per volume", wa: "6281200000019", img: "/images/lokasi/jasa-buang-puing-bali.jpg" },
];

export const CATMETA: Record<Category, CatMeta> = {
  bank: { label: "Bank Sampah", color: "#1B5E3A", icon: "ti-building-bank" },
  tps: { label: "TPS", color: "#2A6FDB", icon: "ti-trash" },
  tps3r: { label: "TPS3R", color: "#0E9488", icon: "ti-recycle" },
  kumpul: { label: "Titik Kumpul", color: "#7A5AF8", icon: "ti-map-pin" },
  jasa: { label: "Jasa Angkut", color: "#C77D0A", icon: "ti-truck" },
};

export const STATUSMETA: Record<Status, StatusMeta> = {
  ok: { label: "Aktif & terawat", color: "#1B5E3A" },
  warn: { label: "Hampir penuh", color: "#8A5A00" },
  danger: { label: "Penuh / perlu perhatian", color: "#B3261E" },
};

export interface Schedule {
  days: string[];
  time: string;
  upd: string;
}

export const SCHED: Record<string, Record<string, Schedule>> = {
  "Denpasar Utara": {
    Ubung: { days: ["Senin", "Rabu", "Jumat"], time: "06.00–09.00", upd: "5 Jul 2026" },
    Peguyangan: { days: ["Selasa", "Kamis", "Sabtu"], time: "05.30–08.30", upd: "3 Jul 2026" },
    Tonja: { days: ["Senin", "Kamis"], time: "06.00–08.00", upd: "5 Jul 2026" },
  },
  "Denpasar Barat": {
    Padangsambian: { days: ["Senin", "Rabu", "Jumat"], time: "06.30–09.30", upd: "4 Jul 2026" },
    Pemecutan: { days: ["Selasa", "Jumat"], time: "06.00–09.00", upd: "2 Jul 2026" },
    "Dauh Puri": { days: ["Rabu", "Sabtu"], time: "05.30–08.30", upd: "4 Jul 2026" },
  },
  "Denpasar Selatan": {
    Sanur: { days: ["Senin", "Rabu", "Jumat"], time: "06.00–09.00", upd: "6 Jul 2026" },
    Renon: { days: ["Selasa", "Kamis"], time: "06.30–09.00", upd: "6 Jul 2026" },
    Sesetan: { days: ["Senin", "Kamis", "Sabtu"], time: "05.30–08.30", upd: "1 Jul 2026" },
  },
  "Denpasar Timur": {
    Kesiman: { days: ["Rabu", "Sabtu"], time: "06.00–09.00", upd: "5 Jul 2026" },
    Sumerta: { days: ["Senin", "Kamis"], time: "06.30–09.30", upd: "3 Jul 2026" },
    Penatih: { days: ["Selasa", "Jumat"], time: "06.00–08.30", upd: "4 Jul 2026" },
  },
};

export const RATES: Record<string, Rate> = {
  PET: { koin: 15, rp: 4000, co2: 1.5 },
  HDPE: { koin: 12, rp: 3500, co2: 1.4 },
  PP: { koin: 10, rp: 3000, co2: 1.2 },
  Kardus: { koin: 8, rp: 2000, co2: 0.9 },
  Kertas: { koin: 7, rp: 1800, co2: 0.9 },
  Kaleng: { koin: 20, rp: 6000, co2: 2.2 },
  Kaca: { koin: 5, rp: 800, co2: 0.3 },
  Organik: { koin: 3, rp: 500, co2: 0.2 },
  Residu: { koin: 0, rp: 0, co2: 0 },
  B3: { koin: 0, rp: 0, co2: 0 },
  Elektronik: { koin: 25, rp: 8000, co2: 3.0 },
};

// ----- pickup cost estimate -----
// Biaya "Dijemput" truk DLHK: biaya dasar + jarak ke titik layanan + penanganan
// per kg (berbeda tiap jenis — Residu/B3 lebih mahal karena tak ada nilai jual
// atau perlu penanganan khusus; sampah daur ulang lebih murah karena nilai
// jualnya ikut menutup ongkos angkut). "Antar sendiri" tidak dikenakan biaya ini.

export const PICKUP_BASE_FEE = 8000;
export const PICKUP_RATE_PER_KM = 1500;

export const PICKUP_RATE_PER_KG: Record<string, number> = {
  PET: 300, HDPE: 300, PP: 300, Kardus: 250, Kertas: 250, Kaleng: 300, Kaca: 350,
  Organik: 400, Residu: 900, B3: 2500, Elektronik: 1200,
};

export interface PickupCost {
  distanceKm: number;
  base: number;
  jarak: number;
  berat: number;
  total: number;
}

export function estimatePickupCost(distanceKm: number, type: string, weightKg: number): PickupCost {
  const perKg = PICKUP_RATE_PER_KG[type] ?? 500;
  const base = PICKUP_BASE_FEE;
  const jarak = Math.round(PICKUP_RATE_PER_KM * Math.max(0, distanceKm));
  const berat = Math.round(perKg * Math.max(0, weightKg));
  return { distanceKm, base, jarak, berat, total: base + jarak + berat };
}

// ----- decision tree -----

export interface TreeOption {
  label: string;
  val: string;
  icon: string;
}
export interface TreeStep {
  key: "jenis" | "volume" | "wilayah";
  q: string;
  opts: TreeOption[];
}

export const TREE_DATA: TreeStep[] = [
  {
    key: "jenis",
    q: "Jenis sampah apa yang mau kamu buang?",
    opts: [
      { label: "Organik (sisa makanan, daun)", val: "organik", icon: "ti-leaf" },
      { label: "Anorganik daur ulang (plastik, kertas, logam)", val: "anorganik", icon: "ti-recycle" },
      { label: "Residu (tak bisa didaur ulang)", val: "residu", icon: "ti-trash" },
      { label: "B3 (baterai, oli, bahan kimia)", val: "b3", icon: "ti-flask" },
      { label: "Elektronik (gadget, kabel)", val: "elektronik", icon: "ti-device-mobile" },
      { label: "Besar / bulky (furnitur, kasur)", val: "bulky", icon: "ti-sofa" },
    ],
  },
  {
    key: "volume",
    q: "Kira-kira berapa banyak?",
    opts: [
      { label: "Sedikit (< 1 kantong)", val: "sedikit", icon: "ti-circle" },
      { label: "Sedang (1–3 kantong)", val: "sedang", icon: "ti-circles" },
      { label: "Banyak (> 3 kantong / bulky)", val: "banyak", icon: "ti-stack-2" },
    ],
  },
  {
    key: "wilayah",
    q: "Di kecamatan mana lokasimu?",
    opts: [
      { label: "Denpasar Utara", val: "Denpasar Utara", icon: "ti-map-pin" },
      { label: "Denpasar Barat", val: "Denpasar Barat", icon: "ti-map-pin" },
      { label: "Denpasar Selatan", val: "Denpasar Selatan", icon: "ti-map-pin" },
      { label: "Denpasar Timur", val: "Denpasar Timur", icon: "ti-map-pin" },
    ],
  },
];

export interface TreeResult {
  icon: string;
  title: string;
  desc: string;
  cta: string;
  view: string;
  note: string;
}

export function treeResult(jenis: string, volume: string): TreeResult {
  const map: Record<string, TreeResult> = {
    organik: { icon: "ti-plant-2", title: "Kompos di rumah atau tunggu truk", desc: "Sampah organik paling baik dikompos di rumah — mengurangi beban TPA drastis. Jika tak memungkinkan, tunggu jadwal truk pengangkutan wilayahmu.", cta: "Lihat jadwal wilayah", view: "jadwal", note: "Sisa dapur bisa jadi kompos dalam 3–4 minggu. Pelajari caranya di Pusat Edukasi." },
    anorganik: { icon: "ti-building-bank", title: "Setor ke bank sampah", desc: "Plastik, kertas, dan logam yang bersih punya nilai jual. Setor ke bank sampah terdekat — dapat Luku Coin sekaligus rupiah.", cta: "Cari bank sampah di peta", view: "peta", note: "Cuci & keringkan dulu agar berat bersih dan nilainya naik." },
    residu: { icon: "ti-calendar-event", title: "Tunggu jadwal truk / antar ke TPS", desc: "Residu tidak bisa didaur ulang, jadi arahkan ke TPS resmi lewat truk pengangkutan atau antar sendiri ke TPS terdekat.", cta: "Lihat jadwal wilayah", view: "jadwal", note: "" },
    b3: { icon: "ti-flask", title: "Butuh penanganan khusus (B3)", desc: "Jangan campur B3 dengan sampah biasa. Antar ke drop point B3 resmi agar ditangani aman dan tidak mencemari lingkungan.", cta: "Cari drop point B3", view: "peta", note: "Simpan baterai/oli terpisah dalam wadah tertutup sebelum diantar." },
    elektronik: { icon: "ti-device-mobile", title: "Antar ke drop point elektronik", desc: "Sampah elektronik mengandung logam berharga dan bahan berbahaya. Serahkan ke bank sampah/drop point yang menerima elektronik.", cta: "Buka direktori", view: "direktori", note: "" },
    bulky: { icon: "ti-truck", title: "Hubungi jasa angkut", desc: "Barang besar tidak muat di truk reguler. Gunakan jasa angkut swasta yang melayani barang bulky di wilayahmu.", cta: "Buka direktori jasa angkut", view: "direktori", note: "" },
  };
  const r = { ...(map[jenis] || map.residu) };
  if (volume === "banyak" && (jenis === "residu" || jenis === "anorganik")) {
    r.desc += " Karena volumenya banyak, jasa angkut bisa jadi pilihan tercepat.";
  }
  return r;
}

// ----- setor wizard slots -----

export interface Slot {
  day: string;
  time: string;
  past: boolean;
}

export const WZ_SLOTS: Slot[] = [
  { day: "Selasa, 12 Jul 2026", time: "06.00–09.00 · sudah lewat", past: true },
  { day: "Kamis, 14 Jul 2026", time: "06.00–09.00 · wilayahmu", past: false },
  { day: "Sabtu, 16 Jul 2026", time: "06.00–09.00 · wilayahmu", past: false },
  { day: "Senin, 18 Jul 2026", time: "06.00–09.00 · wilayahmu", past: false },
];

export interface Product {
  name: string;
  partner: string;
  coin: number;
  cat: "Kerajinan" | "Pupuk" | "Ecobrick" | "Reuse" | "Material";
  icon: string;
  /** Optional local photo (in /public). Falls back to the icon placeholder if missing. */
  img?: string;
  rating: number;
  sold: number;
  stock: number;
  material: string;
  saves: string;
  desc: string;
}

export const PRODUCTS: Product[] = [
  { name: "Tas Anyaman Plastik", partner: "Bank Sampah Tegeh Sari Lestari", coin: 450, cat: "Kerajinan", icon: "ti-basket", img: "/images/produk/tas-anyaman.jpg", rating: 4.9, sold: 128, stock: 14, material: "Kemasan plastik multilayer", saves: "0,4 kg plastik / tas", desc: "Tas belanja anyaman rapat dari bungkus kopi & deterjen bekas. Kuat menahan hingga 8 kg, tahan air, dan tiap tas menyerap sekitar 0,4 kg sampah plastik dari lingkungan." },
  { name: "Pupuk Kompos 5 kg", partner: "TPS3R Pemecutan Kaja", coin: 120, cat: "Pupuk", icon: "ti-plant", img: "/images/produk/pupuk-kompos.jpg", rating: 4.8, sold: 342, stock: 60, material: "Sampah organik dapur & taman", saves: "5 kg organik / karung", desc: "Kompos matang hasil pengolahan sampah organik warga selama 40 hari. Kaya unsur hara, siap pakai untuk tanaman hias, sayur, maupun kebun rumah." },
  { name: "Ecobrick Pot Set", partner: "Komunitas Hijau", coin: 300, cat: "Ecobrick", icon: "ti-flower", img: "/images/produk/ecobrick-pot.jpg", rating: 4.7, sold: 76, stock: 9, material: "Botol PET + plastik padat", saves: "1,2 kg plastik / set", desc: "Set tiga pot tanaman dari ecobrick padat. Setiap botol diisi rapat plastik lunak sehingga tidak berakhir di TPA, lalu dirangkai jadi pot dekoratif." },
  { name: "Dompet Kanvas Daur", partner: "UMKM Rajut Asih", coin: 520, cat: "Kerajinan", icon: "ti-wallet", img: "/images/produk/dompet-kanvas.jpg", rating: 5.0, sold: 54, stock: 6, material: "Kanvas & spanduk bekas", saves: "0,3 kg kain / dompet", desc: "Dompet jahit tangan dari potongan spanduk dan kanvas bekas. Motif tiap unit unik karena mengikuti sisa bahan — benar-benar satu dari sekian." },
  { name: "Tumbler Kaca Reuse", partner: "Bank Sampah Prema Bali Lestari", coin: 380, cat: "Reuse", icon: "ti-bottle", img: "/images/produk/tumbler-kaca.jpg", rating: 4.6, sold: 201, stock: 22, material: "Botol kaca dibersihkan ulang", saves: "1 botol kaca / unit", desc: "Botol kaca bekas yang disterilkan dan diberi tutup baru serta sarung rajut. Alternatif tumbler sekali pakai yang jauh lebih ramah lingkungan." },
  { name: "Paving Blok Ecoblock", partner: "TPS3R Padangsambian", coin: 640, cat: "Material", icon: "ti-wall", img: "/images/produk/paving-blok.jpg", rating: 4.8, sold: 39, stock: 120, material: "Plastik cacah + pasir", saves: "2,5 kg plastik / blok", desc: "Paving blok padat dari campuran plastik cacah dan pasir. Lebih ringan dari beton, tidak mudah retak, cocok untuk jalan setapak dan carport." },
  { name: "Tote Bag Spanduk Bekas", partner: "Komunitas Hijau", coin: 410, cat: "Kerajinan", icon: "ti-shopping-bag", img: "/images/produk/tote-bag.jpg", rating: 4.9, sold: 97, stock: 18, material: "Spanduk vinil bekas acara", saves: "0,5 kg vinil / tas", desc: "Tote bag anti air dari spanduk vinil bekas kegiatan. Ukuran besar, muat laptop dan belanja mingguan, dengan jahitan diperkuat di tiap sudut." },
  { name: "Sabun Minyak Jelantah", partner: "PKK Sari Merta", coin: 180, cat: "Reuse", icon: "ti-soap", img: "/images/produk/sabun-jelantah.jpg", rating: 4.7, sold: 156, stock: 40, material: "Minyak jelantah warga", saves: "0,25 L jelantah / batang", desc: "Sabun cuci ramah lingkungan dari minyak jelantah yang dimurnikan. Mengangkat noda membandel tanpa mencemari saluran air dengan lemak bekas." },
  { name: "Kursi Palet Daur", partner: "UMKM Kayu Lestari", coin: 720, cat: "Material", icon: "ti-armchair", img: "/images/produk/kursi-palet.jpg", rating: 4.9, sold: 21, stock: 5, material: "Palet kayu & ban bekas", saves: "1 palet kayu / kursi", desc: "Kursi santai kokoh dari palet kayu bekas logistik yang diamplas halus dan difinishing. Dudukan empuk dari potongan ban dalam bekas." },
];

export const WASTE_TYPES = ["PET", "HDPE", "Kardus", "Kertas", "Kaleng", "Kaca", "Organik", "Residu", "B3", "Elektronik"] as const;

// ----- luku bot -----

// ----- Luku Bot: a small context-aware conversation engine -----
// Still a static demo (no live model): it detects intent by keywords, resolves
// short follow-ups against the previous turn's topic, and pulls concrete numbers
// from RATES / SCHED / LOCS so answers feel specific. Each reply carries dynamic
// follow-up chips so the chat stays interactive.

export type BotTopic =
  | "pilah" | "nilai" | "jadwal" | "coin" | "b3" | "lapor"
  | "kompos" | "peta" | "setor" | "karbon" | "smalltalk" | "help" | null;

export interface BotReply {
  text: string;
  chips: string[];
  topic: BotTopic;
}

// Everyday words → canonical RATES key. Checked in order (longest/specific first).
const WASTE_ALIASES: [string, string][] = [
  ["botol plastik", "PET"], ["botol air", "PET"], ["botol aqua", "PET"], ["pet", "PET"],
  ["galon", "HDPE"], ["jerigen", "HDPE"], ["tutup botol", "HDPE"], ["hdpe", "HDPE"],
  ["gelas plastik", "PP"], ["ember", "PP"],
  ["kardus", "Kardus"], ["karton", "Kardus"], ["dus", "Kardus"],
  ["koran", "Kertas"], ["majalah", "Kertas"], ["hvs", "Kertas"], ["buku", "Kertas"], ["kertas", "Kertas"],
  ["kaleng", "Kaleng"], ["aluminium", "Kaleng"], ["besi", "Kaleng"], ["logam", "Kaleng"],
  ["kaca", "Kaca"], ["beling", "Kaca"],
  ["sisa makanan", "Organik"], ["sisa dapur", "Organik"], ["daun", "Organik"], ["organik", "Organik"],
  ["popok", "Residu"], ["puntung", "Residu"], ["styrofoam", "Residu"], ["residu", "Residu"],
  ["elektronik", "Elektronik"], ["laptop", "Elektronik"], ["kabel", "Elektronik"], ["gadget", "Elektronik"],
];

function findWaste(s: string): string | null {
  for (const [k, v] of WASTE_ALIASES) if (s.includes(k)) return v;
  return null;
}

function wasteValue(key: string): string {
  const rt = RATES[key];
  if (!rt) return "";
  if (rt.rp === 0) {
    if (key === "B3") return "Limbah B3 tidak dijual — antar ke drop point B3 resmi agar ditangani aman.";
    return `${key} praktis tak bernilai jual; kurangi dari sumbernya dan buang ke residu.`;
  }
  return `${key} dihargai ±${fmtRp(rt.rp)}/kg (≈${rt.koin} koin/kg, menghindarkan ~${rt.co2.toString().replace(".", ",")} kg CO₂ per kg).`;
}

const PREP_TIPS: Record<string, string> = {
  PET: "buang isinya, remukkan, lepas tutup & label.",
  HDPE: "bilas dan keringkan; tutup botol dikumpulkan terpisah.",
  PP: "bilas sisa makanan sampai bersih.",
  Kardus: "bongkar & lipat rata biar ringkas.",
  Kertas: "jaga tetap kering, pisahkan dari plastik.",
  Kaleng: "bilas, lalu penyet agar hemat ruang.",
  Kaca: "bilas; jika pecah, bungkus aman dulu.",
  Organik: "tiriskan airnya, pisahkan dari anorganik.",
  Residu: "ini tidak didaur ulang — minimalkan dari sumbernya.",
  Elektronik: "kumpulkan utuh; jangan dibongkar sendiri.",
};

// Two other waste types to offer as "Kalau …?" follow-up chips.
function nextWasteChips(key: string): string[] {
  const pool = ["Kaleng", "Kaca", "Kardus", "PET", "Kertas"].filter((k) => k !== key);
  return [`Kalau ${pool[0].toLowerCase()}?`, `Kalau ${pool[1].toLowerCase()}?`, "Cara setor sampah?"];
}

function findSchedule(s: string): { area: string; kel: string; sc: Schedule } | null {
  for (const [area, kels] of Object.entries(SCHED))
    for (const [kel, sc] of Object.entries(kels))
      if (s.includes(kel.toLowerCase())) return { area, kel, sc };
  return null;
}

function reply(text: string, chips: string[], topic: BotTopic): BotReply {
  return { text, chips, topic };
}

// When the user says something vague ("kenapa?", "gimana?"), elaborate on the
// last topic instead of falling back to the generic menu.
function followUp(topic: BotTopic): BotReply | null {
  switch (topic) {
    case "nilai":
      return reply("Sebut jenis sampahnya ya (PET, kaleng, kardus, kaca, elektronik) — nanti kuberi harga & estimasi koinnya. Atau pakai Kalkulator Sampah untuk hitung total sesuai beratmu.", ["Kalau kaleng?", "Kalau kaca?", "Cara setor sampah?"], "nilai");
    case "jadwal":
      return reply("Sebutkan nama kelurahanmu (mis. Ubung, Sanur, Renon, Kesiman) — aku beri hari & jam truknya langsung.", ["Jadwal di Ubung?", "Jadwal di Sanur?"], "jadwal");
    case "pilah":
      return reply("Intinya pisahkan Organik, Anorganik daur ulang, dan Residu. Yang daur ulang dicuci & dikeringkan agar nilainya naik. Mau tahu nilai jual tiap jenis?", ["Berapa nilai plastik?", "Cara bikin kompos?"], "pilah");
    case "coin":
      return reply("Koin didapat dari setoran yang tertimbang petugas, cair penuh saat status Selesai, lalu ditukar barang di Toko. Mau tahu cara setornya?", ["Cara setor sampah?", "Berapa nilai botol plastik?"], "coin");
    case "b3":
      return reply("Untuk B3, serahkan ke Bank Sampah Induk (BSI) Bali Bersih (Padangsambian, Denpasar Barat) atau layanan DLHK Kota Denpasar — jangan campur sampah biasa. Lihat lokasi & rutenya di menu Peta.", ["Sampah elektronik gimana?", "Cara lapor sampah liar?"], "b3");
    case "kompos":
      return reply("Kunci kompos: seimbangkan 'hijau' (sisa dapur) & 'coklat' (daun kering), pakai wadah berlubang, aduk tiap beberapa hari, jaga lembap. Jadi dalam 3–4 minggu.", ["Berapa nilai organik?", "Cara memilah sampah?"], "kompos");
    case "setor":
      return reply("Langkahnya: menu Setor → pilih dijemput/antar → titik layanan → jadwal → foto sampah (AI kenali jenis & berat). Mau cek jadwal truk dulu?", ["Kapan truk lewat?", "Apa itu Luku Coin?"], "setor");
    default:
      return null;
  }
}

export function botAnswer(q: string, prevTopic: BotTopic = null): BotReply {
  const s = q.toLowerCase().trim();
  const has = (...w: string[]) => w.some((x) => s.includes(x));
  const short = s.split(/\s+/).filter(Boolean).length <= 3;
  const priceWords = has("nilai", "harga", "laku", "jual", "berapa");

  // greetings
  if (/^(hai|halo|hallo|hi|hey|pagi|siang|sore|malam|assalam|selamat)\b/.test(s))
    return reply("Halo! 🌱 Aku Luku Bot. Aku bisa bantu soal memilah, nilai jual sampah, jadwal truk per kelurahan, setor, Luku Coin, kompos, atau limbah B3. Mau mulai dari mana?", ["Cara memilah sampah?", "Berapa nilai botol plastik?", "Kapan truk lewat?"], "smalltalk");

  // thanks
  if (has("terima kasih", "makasih", "thanks", "thx", "mantap", "keren") || s === "sip" || s === "ok" || s === "oke")
    return reply("Sama-sama! 😊 Masih ada yang mau ditanyakan soal sampahmu?", ["Berapa nilai kaca?", "Apa itu Luku Coin?", "Kapan truk lewat?"], prevTopic);

  // exact schedule when a kelurahan is named (also resolves a short follow-up after a jadwal turn)
  const sched = findSchedule(s);
  if (sched && (has("jadwal", "truk", "kapan", "angkut", "jemput", "lewat") || prevTopic === "jadwal" || short)) {
    const { area, kel, sc } = sched;
    return reply(`Di ${kel} (${area}), truk lewat hari ${sc.days.join(", ")} pukul ${sc.time} (update ${sc.upd}). Buka menu Jadwal untuk menyimpannya ke kalender (.ics).`, ["Jadwal di Sanur?", "Jadwal di Renon?", "Cara setor sampah?"], "jadwal");
  }

  // pilah
  if (has("pilah", "milah", "pisah", "kategori", "jenis sampah"))
    return reply("Mulai dari 3 kategori: (1) Organik — sisa makanan/daun; (2) Anorganik daur ulang — plastik/kertas/logam/kaca; (3) Residu — popok, puntung, styrofoam. Cuci & keringkan yang daur ulang agar berat bersih & nilainya naik.", ["Berapa nilai plastik?", "Cara bikin kompos?", "Sampah B3 gimana?"], "pilah");

  // B3 / hazardous
  if (has("b3", "baterai", "oli", "aki", "lampu", "cat ", "kimia", "berbahaya", "beracun"))
    return reply("Limbah B3 (baterai, oli, lampu, aki, bahan kimia) jangan dicampur sampah biasa. Serahkan ke Bank Sampah Induk (BSI) Bali Bersih (Padangsambian, Denpasar Barat) atau layanan DLHK Kota Denpasar. Lokasi lain ada di menu Peta.", ["Di mana lokasinya?", "Sampah elektronik gimana?", "Cara lapor sampah liar?"], "b3");

  // Luku Coin
  if (has("coin", "koin", "poin", "reward", "tukar", "level", "toko", "marketplace"))
    return reply("Luku Coin adalah poin dari tiap setoran sampah yang tertimbang petugas. Koin cair penuh saat status setoran Selesai, lalu bisa ditukar jadi barang (kompos, kerajinan, dll) di Toko.", ["Cara dapat koin?", "Berapa nilai botol plastik?", "Cara setor sampah?"], "coin");

  // compost (guarded so "berapa nilai organik" still goes to price)
  if (has("kompos", "pupuk") || (has("organik", "sisa makanan", "sisa dapur") && !priceWords))
    return reply("Sisa dapur bisa jadi kompos dalam 3–4 minggu: pisahkan dari anorganik, simpan di wadah berlubang, aduk berkala, jaga lembap (jangan basah). Ini memangkas beban TPA drastis. Nilai jualnya rendah, tapi manfaat lingkungannya besar.", ["Berapa nilai organik?", "Cara memilah sampah?", "Kapan truk lewat?"], "kompos");

  // setor / pickup
  if (has("setor", "daftar", "pickup", "jemput sampah", "ai scan", "scanner"))
    return reply("Buka menu Setor Sampah: pilih metode (dijemput truk DLHK sesuai slot / antar sendiri), pilih titik layanan & jadwal, lalu foto sampahmu — AI Scanner mengenali jenis & estimasi berat. Koin cair setelah ditimbang petugas.", ["Kapan truk lewat?", "Apa itu Luku Coin?", "Sampah apa yang laku?"], "setor");

  // report illegal dumping
  if (has("lapor", "buang sembarangan", "tumpukan", "sampah liar", "dlh"))
    return reply("Pakai menu Lapor Sampah Liar: pilih jenis temuan, isi lokasi & unggah foto, lalu laporan terformat diteruskan ke DLH via WhatsApp.", ["Cara setor sampah?", "Sampah B3 gimana?", "Apa itu LULUKU?"], "lapor");

  // carbon
  if (has("karbon", "co2", "co₂", "emisi", "carbon", "iklim"))
    return reply("Tiap kg sampah yang kamu setor dikonversi jadi kg CO₂ yang dihindari (mis. Kaleng ~2,2 kg CO₂/kg, PET ~1,5). Lihat total penghematanmu di menu Karbon Tracking.", ["Berapa nilai kaleng?", "Cara setor sampah?", "Apa itu Luku Coin?"], "karbon");

  // map / location
  if (has("peta", "lokasi", "terdekat", "di mana", "dimana", "bank sampah", "tps", "drop point"))
    return reply("Menu Peta menampilkan TPS, TPS3R, bank sampah & jasa angkut terdekat lengkap status & jam buka — mis. Bank Sampah Tegeh Sari Lestari (Denpasar Utara · 08.00–15.00) atau TPST Kesiman Kertalangu. Filter sesuai jenis sampah yang mau kamu buang.", ["Di mana buang B3?", "Kapan truk lewat?", "Sampah apa yang laku?"], "peta");

  // generic schedule (no kelurahan named)
  if (has("jadwal", "truk", "kapan", "lewat", "angkut"))
    return reply("Buka menu Jadwal, pilih kecamatan & kelurahanmu untuk melihat hari & jam truk lewat, lalu simpan ke kalender (.ics). Sebut nama kelurahanmu (mis. Ubung, Sanur, Renon) dan aku beri jadwalnya langsung.", ["Jadwal di Ubung?", "Jadwal di Sanur?", "Cara setor sampah?"], "jadwal");

  // what is LULUKU
  if (has("luluku", "apa ini", "aplikasi ini", "fitur apa"))
    return reply("LULUKU menyatukan peta titik sampah, jadwal angkut, edukasi, setor ber-AI, Luku Coin, dan karbon tracking dalam satu lingkaran tertutup: tahu → bertindak → terukur → dihargai → sirkular.", ["Cara setor sampah?", "Apa itu Luku Coin?", "Cara memilah sampah?"], "help");

  // price / value — explicit, or a bare waste type while we were already talking value
  const waste = findWaste(s);
  if (priceWords || (waste && prevTopic === "nilai")) {
    if (waste) return reply(wasteValue(waste) + " Hitung total rupiah & koin sesuai beratmu di menu Kalkulator Sampah.", nextWasteChips(waste), "nilai");
    return reply("Nilai berbeda tiap jenis. Tertinggi: Elektronik (±Rp8.000/kg) & Kaleng (±Rp6.000/kg); PET ±Rp4.000/kg; Kardus ±Rp2.000/kg. Sebut jenisnya atau pakai Kalkulator Sampah.", ["Kalau botol plastik?", "Kalau kaca?", "Kalau kardus?"], "nilai");
  }

  // a specific material mentioned without any other intent → prep tip + value
  if (waste)
    return reply(`${wasteValue(waste)} Sebelum disetor, ${PREP_TIPS[waste] ?? "cuci & keringkan agar nilainya naik."}`, nextWasteChips(waste), "nilai");

  // vague follow-up → lean on the previous topic
  if (short || has("kenapa", "gimana", "bagaimana", "terus", "lalu", "maksud", "kok", "contoh", "lanjut"))
    return followUp(prevTopic) ?? reply("Boleh diperjelas sedikit? Aku bisa bantu soal memilah, nilai jual, jadwal truk, setor, kompos, Luku Coin, atau B3.", ["Cara memilah sampah?", "Berapa nilai botol plastik?", "Kapan truk lewat?"], prevTopic);

  // fallback
  return reply("Aku belum yakin menangkap maksudmu 🤔 Tapi aku bisa bantu soal: memilah sampah, nilai jual per jenis, jadwal truk per kelurahan, setor, kompos, Luku Coin, atau limbah B3. Mau yang mana?", ["Cara memilah sampah?", "Berapa nilai botol plastik?", "Kapan truk lewat?", "Apa itu Luku Coin?"], prevTopic);
}

// ----- helpers -----

export interface EnrichedLoc extends Loc {
  catLabel: string;
  catColor: string;
  icon: string;
  statusLabel: string;
  statusColor: string;
  mapsUrl: string;
  waUrl: string;
}

export function enrich(l: Loc): EnrichedLoc {
  const cm = CATMETA[l.cat];
  const sm = STATUSMETA[l.status];
  return {
    ...l,
    catLabel: cm.label,
    catColor: cm.color,
    icon: cm.icon,
    statusLabel: sm.label,
    statusColor: sm.color,
    mapsUrl: `https://maps.google.com/?q=${encodeURIComponent(`${l.name}, ${l.alamat}`)}`,
    waUrl: `https://wa.me/${l.wa}?text=${encodeURIComponent("Halo, saya ingin request pengangkutan sampah di [alamat]. Jenis sampah: ..., estimasi volume: ...")}`,
  };
}

export function fmtRp(n: number): string {
  return "Rp " + Math.round(n).toLocaleString("id-ID");
}

// Great-circle distance between two coordinates, in km.
export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Build a valid iCalendar file body for a recurring pickup schedule.
export function buildIcs(kel: string, s: Schedule): string {
  const dmap: Record<string, string> = { Senin: "MO", Selasa: "TU", Rabu: "WE", Kamis: "TH", Jumat: "FR", Sabtu: "SA", Minggu: "SU" };
  const byday = s.days.map((d) => dmap[d]).join(",");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//LULUKU//ID",
    "BEGIN:VEVENT",
    "UID:" + Date.now() + "@luluku",
    "DTSTAMP:20260712T000000Z",
    "DTSTART:20260713T060000",
    "DTEND:20260713T090000",
    "RRULE:FREQ=WEEKLY;BYDAY=" + byday,
    "SUMMARY:Pengangkutan sampah - " + kel,
    "DESCRIPTION:Jadwal truk " + s.days.join("\\, ") + " pukul " + s.time,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
