"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Reveal from "@/src/components/Reveal";
import Photo from "@/src/components/Photo";

const H2 =
  "mt-4 text-[clamp(27px,3.7vw,40px)] font-extrabold leading-[1.14] tracking-[-.02em] text-deep";

// Friendly section kicker: soft pill with a leaf dot instead of bare uppercase text.
function Kicker({
  children,
  tone = "light",
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
}) {
  const cls =
    tone === "dark"
      ? "border-mint/25 bg-mint/[.12] text-mint"
      : "border-line2/70 bg-leaf text-primary";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-[7px] text-[12px] font-extrabold uppercase tracking-[.09em] ${cls}`}
    >
      <i className="ti ti-leaf text-[13px]" />
      {children}
    </span>
  );
}

// Soft wavy divider between full-bleed colour bands. `fill` is a text-* colour
// class the wave paints with (usually the adjacent section's background);
// `edge="top"` flips it vertically to sit at a section's top edge.
function Wave({
  fill,
  edge = "bottom",
}: {
  fill: string;
  edge?: "top" | "bottom";
}) {
  return (
    <svg
      className={`pointer-events-none relative block h-[42px] w-full md:h-[62px] ${fill} ${edge === "top" ? "-scale-y-100" : ""}`}
      viewBox="0 0 1440 70"
      preserveAspectRatio="none"
      fill="currentColor"
      aria-hidden
    >
      <path d="M0 70V28c180 34 360 42 720 20S1260 6 1440 30v40H0Z" />
    </svg>
  );
}

const services = [
  {
    icon: "ti-map-2",
    name: "Peta Interaktif",
    desc: "Titik TPS, TPS3R & bank sampah terdekat lengkap dengan status kondisi.",
    tag: "Peta",
    href: "/peta",
    hot: false,
  },
  {
    icon: "ti-calendar-event",
    name: "Jadwal Pengangkutan",
    desc: "Tahu kapan truk lewat wilayahmu — simpan ke kalender & ingatkan.",
    tag: "Jadwal",
    href: "/jadwal",
    hot: false,
  },
  {
    icon: "ti-route",
    name: "Sampahku Harus Ke Mana?",
    desc: "Alat bantu keputusan; solusi tepat dalam ≤ 4 pertanyaan.",
    tag: "Solusi",
    href: "/solusi",
    hot: false,
  },
  {
    icon: "ti-truck",
    name: "Direktori Jasa Angkut",
    desc: "Jasa angkut & bank sampah, request langsung via WhatsApp.",
    tag: "Direktori",
    href: "/direktori",
    hot: false,
  },
  {
    icon: "ti-scan",
    name: "Setor + AI Scanner",
    desc: "Daftarkan penjemputan; foto sampah, AI kenali jenis & estimasi berat.",
    tag: "Setor",
    href: "/setor",
    hot: true,
  },
  {
    icon: "ti-plant-2",
    name: "Karbon Tracking",
    desc: "Setiap setoran diterjemahkan jadi kg CO₂e yang kamu hemat.",
    tag: "Karbon",
    href: "/karbon",
    hot: false,
  },
  {
    icon: "ti-flag-3",
    name: "Lapor Sampah Liar",
    desc: "Laporkan tumpukan liar ke DLH dengan lokasi & foto terformat.",
    tag: "Lapor",
    href: "/lapor",
    hot: false,
  },
  {
    icon: "ti-calculator",
    name: "Kalkulator Sampah",
    desc: "Estimasi volume & nilai rupiah sampah rumahmu bila dipilah.",
    tag: "Kalkulator",
    href: "/kalkulator",
    hot: false,
  },
  {
    icon: "ti-robot",
    name: "Luku Bot AI",
    desc: "Optimasi rute setor & tips personal mingguan dari asisten AI.",
    tag: "AI",
    href: "/bot",
    hot: false,
  },
];

const problems = [
  {
    icon: "ti-clock-question",
    title: "Jadwal tak pasti",
    desc: "Warga tak tahu kapan truk lewat — sampah menumpuk berhari-hari.",
  },
  {
    icon: "ti-map-pin-off",
    title: "Lokasi buang tak jelas",
    desc: "Tak tahu TPS, TPS3R, atau bank sampah terdekat & apa yang diterima.",
  },
  {
    icon: "ti-help-octagon",
    title: "Tak ada kanal alternatif",
    desc: "Saat angkut resmi terhambat, tak tahu harus menghubungi siapa.",
  },
  {
    icon: "ti-recycle-off",
    title: "Minim pemilahan",
    desc: "Sampah tercampur memperberat angkut & memperpendek umur TPA.",
  },
];

const loopSteps = [
  {
    no: "01",
    icon: "ti-book-2",
    title: "Tahu",
    desc: "Edukasi singkat & decision tree memandu keputusanmu.",
  },
  {
    no: "02",
    icon: "ti-scan",
    title: "Bertindak",
    desc: "Daftarkan penjemputan dengan bantuan AI Scanner.",
  },
  {
    no: "03",
    icon: "ti-chart-line",
    title: "Terukur",
    desc: "Luku Coin, kg CO₂ & rupiah dihitung dari setoran nyata.",
  },
  {
    no: "04",
    icon: "ti-gift",
    title: "Dihargai",
    desc: "Tukar Luku Coin jadi barang di marketplace.",
  },
  {
    no: "05",
    icon: "ti-recycle",
    title: "Sirkular",
    desc: "Barang itu terbuat dari sampah warga sendiri.",
  },
];

const impactStats = [
  { value: "12.480 kg", label: "Sampah tersetor warga" },
  { value: "8,2 ton", label: "CO₂ terhemat" },
  { value: "Rp 18,6 jt", label: "Nilai kembali ke warga" },
  { value: "340+", label: "Warga aktif" },
];

const badges = [
  { icon: "ti-seeding", label: "Setoran pertama" },
  { icon: "ti-weight", label: "10 kg pertama" },
  { icon: "ti-versions", label: "3 jenis sampah" },
  { icon: "ti-flame", label: "Rutin 4 minggu" },
];

const lessons = [
  {
    icon: "ti-recycle",
    tag: "2 min baca",
    title: "Memilah 3 kategori dasar",
    desc: "Organik, anorganik, residu — mulai pemilahan dari sini.",
    intro:
      "Memilah tidak harus rumit. Dengan tiga wadah sederhana kamu sudah memangkas sebagian besar sampah yang salah tujuan dan menaikkan nilai yang bisa didaur ulang.",
    points: [
      {
        t: "Organik",
        d: "Sisa makanan, kulit buah, daun. Bisa dikompos di rumah dan jadi pupuk dalam 3–4 minggu.",
      },
      {
        t: "Anorganik daur ulang",
        d: "Plastik, kertas, logam, kaca yang bersih. Punya nilai jual — setor ke bank sampah.",
      },
      {
        t: "Residu",
        d: "Popok, puntung, styrofoam. Tak bisa didaur ulang; arahkan ke TPS lewat truk pengangkut.",
      },
    ],
    tip: "Cuci & keringkan yang daur ulang agar berat bersih dan nilainya tidak turun karena kotor.",
  },
  {
    icon: "ti-bottle",
    tag: "2 min baca",
    title: "Kode plastik & nilainya",
    desc: "PET, HDPE, PP — mana yang bernilai jual tinggi.",
    intro:
      "Angka di dalam segitiga daur ulang menunjukkan jenis plastik. Mengenalinya membantumu tahu mana yang laku dan mana yang sebaiknya dikurangi dari sumbernya.",
    points: [
      {
        t: "PET (1)",
        d: "Botol air & minuman. Paling dicari bank sampah, ±Rp4.000/kg.",
      },
      {
        t: "HDPE (2)",
        d: "Galon, jerigen, tutup botol. Kuat & bernilai, ±Rp3.500/kg.",
      },
      {
        t: "PP (5)",
        d: "Gelas & wadah plastik. Diterima bila bersih, ±Rp3.000/kg.",
      },
      {
        t: "Hindari",
        d: "Plastik multilayer (bungkus kopi/snack) & styrofoam — nyaris tak bernilai.",
      },
    ],
    tip: "Lepas tutup & label, lalu remukkan botol agar hemat ruang dan tidak dihargai sebagai campuran.",
  },
  {
    icon: "ti-droplet",
    tag: "2 min baca",
    title: "Siapkan sampah sebelum dijemput",
    desc: "Dicuci, dikeringkan, dipipihkan → berat bersih & nilai naik.",
    intro:
      "Sedikit persiapan membuat sampahmu diterima dengan harga terbaik dan mempercepat penimbangan petugas saat penjemputan.",
    points: [
      {
        t: "Cuci",
        d: "Bilas sisa makanan/minuman agar tidak berbau dan tidak menurunkan mutu.",
      },
      {
        t: "Keringkan",
        d: "Air menambah berat 'palsu' dan merusak kertas — tiriskan lebih dulu.",
      },
      {
        t: "Pipihkan",
        d: "Botol & kardus dipipihkan/dilipat agar muat lebih banyak.",
      },
      {
        t: "Pisahkan",
        d: "Kelompokkan per jenis; sampah campuran dihargai paling rendah.",
      },
    ],
    tip: "Simpan di karung terpisah per jenis supaya tinggal diserahkan saat truk datang.",
  },
];

const testimonials = [
  {
    name: "Ibu Kadek Ayu",
    area: "Kelurahan Ubung",
    init: "KA",
    quote:
      "Sekarang saya tahu persis kapan truk lewat. Sampah nggak numpuk lagi di depan rumah, dan anak-anak ikut belajar memilah.",
  },
  {
    name: "Ibu Ratna Dewi",
    area: "Padangsambian",
    init: "RD",
    quote:
      "Kompos dari koin sudah saya pakai buat kebun. Rasanya senang, sampah dapur jadi ada gunanya dan malah balik jadi barang.",
  },
  {
    name: "Ibu Sri Wahyuni",
    area: "Denpasar Timur",
    init: "SW",
    quote:
      "Gampang banget, tanpa daftar pun bisa lihat peta dan jadwal. Ibu-ibu di banjar saya sekarang pada pakai bareng.",
  },
];

const faqData = [
  {
    q: "LULUKU itu apa, sih?",
    a: "LULUKU adalah platform digital untuk pengangkutan sampah sekaligus ekonomi sirkular. Dalam satu tempat kamu bisa tahu ke mana sampah harus dibuang, kapan truk lewat, mendaftarkan penjemputan dengan bantuan AI, lalu mendapat Luku Coin yang bisa ditukar jadi barang — semua dalam satu lingkaran tertutup.",
  },
  {
    q: "Apakah harus punya akun untuk memakainya?",
    a: "Tidak. Fitur inti seperti Peta titik sampah, Jadwal pengangkutan, decision tree “Sampahku ke mana?”, Direktori, dan Kalkulator bisa dipakai tanpa akun. Akun hanya diperlukan bila kamu ingin mengumpulkan Luku Coin dan menukarnya di Marketplace.",
  },
  {
    q: "Apa itu Luku Coin dan bagaimana cara mendapatkannya?",
    a: "Luku Coin adalah poin yang kamu peroleh dari setiap setoran sampah yang benar-benar terangkut dan ditimbang petugas. Koin baru cair penuh saat status setoran “Selesai”, sehingga nilainya selalu bisa ditelusuri ke sampah nyata — bukan sekadar klaim.",
  },
  {
    q: "Luku Coin bisa ditukar dengan apa?",
    a: "Di Marketplace, koin bisa ditukar dengan barang buatan sampah warga sendiri: pupuk kompos, kerajinan daur ulang, ecobrick, hingga material seperti paving blok. Reward bersifat digital untuk memotivasi memilah, bukan janji hadiah uang tunai.",
  },
  {
    q: "Bagaimana AI Scanner mengenali sampah saya?",
    a: "Saat mendaftarkan penjemputan, kamu memotret sampahmu dan AI memperkirakan jenis serta beratnya. Hasilnya selalu bisa kamu koreksi manual, dan berat final tetap ditentukan lewat penimbangan petugas di hari pengangkutan.",
  },
  {
    q: "Datanya untuk wilayah mana?",
    a: "Prototipe ini memakai data contoh untuk wilayah Kota Denpasar, Bali — mulai dari titik TPS/bank sampah, jadwal per kelurahan, hingga statistik sampah provinsi. Cakupan wilayah dapat diperluas sesuai kebutuhan.",
  },
];

const profileMenu = [
  { icon: "ti-layout-dashboard", label: "Dashboard", href: "/dashboard" },
  { icon: "ti-scan", label: "Setor Sampah", href: "/setor" },
  { icon: "ti-history", label: "Riwayat", href: "/dashboard" },
  { icon: "ti-ticket", label: "Voucher Saya", href: "/dashboard" },
  { icon: "ti-user", label: "Profil", href: "/dashboard" },
];

const footerCols = [
  {
    title: "Layanan",
    items: [
      "Peta Interaktif",
      "Jadwal",
      "Sampahku Ke Mana?",
      "Setor + AI Scanner",
    ],
  },
  {
    title: "Ekonomi Sirkular",
    items: [
      "Luku Coin & Level",
      "Marketplace",
      "Voucher Saya",
      "Karbon Tracking",
    ],
  },
  {
    title: "Sumber Daya",
    items: [
      "Pusat Edukasi",
      "Lapor Sampah Liar",
      "Luku Bot AI",
      "Tentang & Metodologi",
    ],
  },
];

// In-page sections listed in the mobile sidebar for quick jumping around.
const mobileLinks = [
  { href: "#beranda", label: "Beranda", icon: "ti-home" },
  { href: "#layanan", label: "Layanan", icon: "ti-apps" },
  { href: "#cara-kerja", label: "Cara Kerja", icon: "ti-refresh" },
  { href: "#dampak", label: "Dampak", icon: "ti-chart-bar" },
  { href: "#edukasi", label: "Edukasi", icon: "ti-book-2" },
  { href: "#faq", label: "FAQ", icon: "ti-help-circle" },
];

const WASTE_RATE = 0.0507; // ton per second (≈1.6M ton/year for Bali)

export default function LandingPage() {
  const [tonnes, setTonnes] = useState(0);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLesson, setActiveLesson] = useState<
    (typeof lessons)[number] | null
  >(null);

  useEffect(() => {
    const yearStart = new Date(new Date().getFullYear(), 0, 1).getTime();
    const iv = setInterval(
      () => setTonnes(((Date.now() - yearStart) / 1000) * WASTE_RATE),
      80,
    );
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest?.("[data-menu]")) return;
      setServiceOpen(false);
      setProfileOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  // Navbar reacts to scroll: tighter, stronger shadow once the page moves.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile drawer: lock body scroll and close on Escape while open.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  // Edukasi detail modal: lock body scroll and close on Escape while open.
  useEffect(() => {
    if (!activeLesson) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveLesson(null);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [activeLesson]);

  const tonnesFmt = tonnes.toLocaleString("id-ID", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  // Nav floats over the dark hero at the top, then sits on light sections once
  // scrolled — so its text/underline flip colour to stay legible on both.
  const navText = scrolled
    ? "text-ink"
    : "text-white [text-shadow:0_1px_3px_rgba(4,20,12,.6)]";
  const navHover = scrolled ? "hover:text-primary" : "hover:text-mint";
  const navUnderline = scrolled ? "bg-primary" : "bg-mint";

  return (
    <div id="beranda">
      {/* ============ NAVBAR ============ */}
      <nav className="fixed inset-x-0 top-0 z-50 px-3 md:px-5">
        <div
          className={`mx-auto flex max-w-[1240px] items-center gap-4 rounded-full border px-4 backdrop-blur-2xl backdrop-saturate-[1.8] transition-all duration-300 md:gap-[26px] md:px-6 ${
            scrolled
              ? "mt-2 h-[58px] border-white/60 bg-white/65 shadow-[0_12px_40px_rgba(14,61,36,.18),inset_0_1px_0_rgba(255,255,255,.85),inset_0_-1px_0_rgba(14,61,36,.06)]"
              : "mt-3.5 h-[64px] border-white/30 bg-deep/25 shadow-[0_14px_44px_rgba(4,20,12,.4),inset_0_1px_0_rgba(255,255,255,.45),inset_0_-1px_0_rgba(0,0,0,.12)]"
          }`}
        >
          <a
            href="#beranda"
            className="group flex flex-none items-center gap-[9px]"
          >
            <span className="grid h-[36px] w-[36px] place-items-center rounded-[11px] bg-primary text-[19px] text-white shadow-[0_6px_16px_rgba(27,94,58,.28)] transition-transform duration-500 group-hover:rotate-[180deg]">
              <i className="ti ti-recycle" />
            </span>
            <span
              className={`text-[20px] font-extrabold tracking-[-.03em] transition-colors ${navText} ${navHover}`}
            >
              LULUKU
            </span>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            <a
              href="#beranda"
              className={`group relative rounded-full px-3.5 py-[9px] text-[15px] font-bold transition-colors ${navText} ${navHover}`}
            >
              Beranda
              <span
                className={`pointer-events-none absolute inset-x-3.5 bottom-1 h-[2.5px] origin-center scale-x-0 rounded-full transition-transform duration-300 group-hover:scale-x-100 ${navUnderline}`}
              />
            </a>
            <a
              href="#edukasi"
              className={`group relative rounded-full px-3.5 py-[9px] text-[15px] font-bold transition-colors ${navText} ${navHover}`}
            >
              Edukasi
              <span
                className={`pointer-events-none absolute inset-x-3.5 bottom-1 h-[2.5px] origin-center scale-x-0 rounded-full transition-transform duration-300 group-hover:scale-x-100 ${navUnderline}`}
              />
            </a>

            <div data-menu className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setServiceOpen((o) => !o);
                  setProfileOpen(false);
                }}
                className={`group relative flex cursor-pointer items-center gap-[5px] rounded-full border-none bg-transparent px-3.5 py-[9px] text-[15px] font-bold transition-colors ${navHover} ${serviceOpen ? (scrolled ? "text-primary" : "text-mint") : navText}`}
              >
                Service{" "}
                <i
                  className={`ti ti-chevron-down text-[15px] transition-transform ${serviceOpen ? "rotate-180" : ""}`}
                />
                <span
                  className={`pointer-events-none absolute inset-x-3.5 bottom-1 h-[2.5px] origin-center rounded-full transition-transform duration-300 ${navUnderline} ${serviceOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                />
              </button>
              {serviceOpen && (
                <div className="absolute left-0 top-[calc(100%+12px)] w-[min(660px,86vw)] animate-fade rounded-[20px] border border-line bg-white p-4 shadow-[0_24px_60px_rgba(14,61,36,.16)]">
                  <div className="px-2 pb-3 pt-0.5 text-[11px] font-bold uppercase tracking-[.08em] text-muted">
                    Layanan LULUKU
                  </div>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-1">
                    {services.map((s) => (
                      <Link
                        key={s.name}
                        href={s.href}
                        onClick={() => setServiceOpen(false)}
                        className="flex items-start gap-3 rounded-[13px] p-[11px] text-ink hover:bg-leaf"
                      >
                        <span className="grid h-[38px] w-[38px] flex-none place-items-center rounded-[11px] bg-leaf text-[19px] text-primary">
                          <i className={`ti ${s.icon}`} />
                        </span>
                        <span className="block">
                          <span className="block text-[14px] font-bold text-deep">
                            {s.name}
                          </span>
                          <span className="mt-0.5 block text-[12.5px] leading-[1.4] text-muted">
                            {s.desc}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/marketplace"
              className={`group relative rounded-full px-3.5 py-[9px] text-[15px] font-bold transition-colors ${navText} ${navHover}`}
            >
              Marketplace
              <span
                className={`pointer-events-none absolute inset-x-3.5 bottom-1 h-[2.5px] origin-center scale-x-0 rounded-full transition-transform duration-300 group-hover:scale-x-100 ${navUnderline}`}
              />
            </Link>
          </div>

          <div className="ml-auto flex items-center gap-3.5">
            <span className="hidden items-center gap-1.5 rounded-full border border-warn-line bg-accent-soft px-3 py-[7px] text-[13px] font-bold text-warn sm:flex">
              <i className="ti ti-coin text-[16px] text-accent" /> 1.240
            </span>
            <div data-menu className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setProfileOpen((o) => !o);
                  setServiceOpen(false);
                }}
                className="flex cursor-pointer items-center gap-[9px] rounded-full border border-line bg-white p-[5px_9px_5px_5px] hover:border-secondary"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-[13px] font-bold text-white">
                  WS
                </span>
                <span className="hidden text-[13.5px] font-bold text-ink sm:block">
                  Wayan S.
                </span>
                <i className="ti ti-chevron-down text-[14px] text-muted" />
              </button>
              {profileOpen && !menuOpen && (
                <div className="absolute right-0 top-[calc(100%+10px)] w-[230px] animate-fade rounded-[16px] border border-line bg-white p-2 shadow-[0_24px_60px_rgba(14,61,36,.16)]">
                  <div className="mb-1.5 border-b border-[#EEF3F0] px-3 pb-3 pt-2.5">
                    <div className="text-[14px] font-bold text-deep">
                      Wayan Sukra
                    </div>
                    <div className="text-[12px] text-muted">
                      Kelurahan Ubung · Penjaga Lingkungan
                    </div>
                  </div>
                  {profileMenu.map((m) => (
                    <Link
                      key={m.label}
                      href={m.href}
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-[11px] px-3 py-[9px] text-[13.5px] font-semibold text-ink hover:bg-leaf"
                    >
                      <i
                        className={`ti ${m.icon} text-[17px] text-secondary`}
                      />
                      {m.label}
                    </Link>
                  ))}
                  <a
                    href="#beranda"
                    onClick={() => setProfileOpen(false)}
                    className="mt-1 flex items-center gap-2.5 border-t border-[#EEF3F0] px-3 py-[9px] text-[13.5px] font-semibold text-danger hover:bg-[#FBE9E7]"
                  >
                    <i className="ti ti-logout text-[17px]" /> Keluar
                  </a>
                </div>
              )}
            </div>

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={menuOpen}
              className={`grid h-10 w-10 place-items-center rounded-full text-[24px] transition-colors lg:hidden ${navText} ${navHover}`}
            >
              <i className="ti ti-menu-2" />
            </button>
          </div>
        </div>
      </nav>

      {/* ============ MOBILE SIDEBAR ============ */}
      <div
        className={`fixed inset-0 z-[70] lg:hidden ${menuOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <button
          aria-label="Tutup menu"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-deep/50 backdrop-blur-sm transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          className={`absolute right-0 top-0 flex h-full w-[min(86vw,340px)] flex-col bg-page shadow-[0_0_60px_rgba(4,20,12,.35)] transition-transform duration-300 ease-out ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          {/* header */}
          <div className="flex flex-none items-center justify-between border-b border-line px-5 py-4">
            <a
              href="#beranda"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-[9px]"
            >
              <span className="grid h-[34px] w-[34px] place-items-center rounded-[10px] bg-primary text-[18px] text-white">
                <i className="ti ti-recycle" />
              </span>
              <span className="text-[18px] font-extrabold tracking-[-.03em] text-deep">
                LULUKU
              </span>
            </a>
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Tutup menu"
              className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-[20px] text-deep transition hover:bg-danger hover:text-white"
            >
              <i className="ti ti-x" />
            </button>
          </div>

          {/* scrollable body */}
          <div className="flex-1 overflow-y-auto px-4 py-5">
            <span className="mb-2.5 flex w-fit items-center gap-1.5 rounded-full border border-warn-line bg-accent-soft px-3 py-[7px] text-[13px] font-bold text-warn">
              <i className="ti ti-coin text-[16px] text-accent" /> 1.240 koin
            </span>

            <div className="mb-1.5 mt-4 px-1.5 text-[11px] font-bold uppercase tracking-[.08em] text-muted">
              Navigasi
            </div>
            <nav className="flex flex-col gap-0.5">
              {mobileLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-[12px] px-3 py-[11px] text-[15px] font-bold text-ink transition hover:bg-leaf hover:text-primary"
                >
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-[9px] bg-leaf text-[18px] text-primary">
                    <i className={`ti ${l.icon}`} />
                  </span>
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="mb-1.5 mt-5 px-1.5 text-[11px] font-bold uppercase tracking-[.08em] text-muted">
              Layanan
            </div>
            <div className="flex flex-col gap-0.5">
              {services.map((s) => (
                <Link
                  key={s.name}
                  href={s.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-[12px] px-3 py-2.5 text-ink transition hover:bg-leaf"
                >
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-[9px] bg-leaf text-[17px] text-primary">
                    <i className={`ti ${s.icon}`} />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[14px] font-bold text-deep">
                    {s.name}
                  </span>
                  {s.hot && (
                    <span className="flex-none rounded-full bg-accent-soft px-2 py-[3px] text-[10px] font-extrabold text-warn">
                      HOT
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* pinned CTAs */}
          <div className="flex flex-none flex-col gap-2.5 border-t border-line px-4 py-4">
            <Link
              href="/dashboard"
              className="group relative inline-flex items-center gap-[9px] overflow-hidden rounded-2xl bg-[#F2B84B] px-[26px] py-[15px] text-[16px] font-bold text-[#F4F1E9] shadow-[0_10px_28px_rgba(242,184,75,.32)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(242,184,75,.42)] active:scale-[.97]"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 z-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <span className="relative z-10 flex items-center gap-[9px] text-[#F4F1E9] drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]">
                Buka aplikasi
                <i className="ti ti-arrow-right text-[#F4F1E9] transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
            <Link
              href="/marketplace"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-2xl border border-line2 bg-white px-5 py-[13px] text-[15px] font-bold text-primary transition hover:bg-leaf"
            >
              <i className="ti ti-building-store" /> Marketplace
            </Link>
          </div>
        </aside>
      </div>

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-deep text-[#EAF3ED]">
        {/* background photo — falls back to the solid deep bg */}
        <Photo
          src="/img/hero.jpg"
          alt=""
          priority
          sizes="100vw"
          imgClassName="opacity-[.6]"
          fallback={null}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,33,26,.4),rgba(11,26,20,.74))]"
        />
        {/* soft decorative orbs */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 animate-blob bg-secondary/25 blur-[70px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 top-24 h-80 w-80 animate-blob bg-accent/20 blur-[80px]"
          style={{ animationDelay: "-4s" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,.05) 1px,transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        <div className="relative mx-auto grid max-w-[1320px] grid-cols-[repeat(auto-fit,minmax(340px,1fr))] items-center gap-[52px] px-6 pb-[104px] pt-[104px]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-secondary/35 bg-secondary/[.16] px-3.5 py-[7px] text-[12.5px] font-bold tracking-[.02em] text-mint">
              <span className="h-2 w-2 animate-pulse-soft rounded-full bg-mint" />{" "}
              Going Green · Ekonomi Sirkular Sampah
            </span>
            <h1 className="mt-[22px] text-[clamp(35px,5vw,55px)] font-extrabold leading-[1.07] tracking-[-.03em] text-white">
              Bumi Tidak Pernah Membuang,
              <br />
              <span className="relative inline-block text-accent">
                Kita Yang Terlalu Banyak Meninggalkan.
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  height="10"
                  viewBox="0 0 300 10"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M2 7C60 2 130 2 298 6"
                    stroke="#f9a826"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity=".55"
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-[26px] max-w-[520px] text-[18px] leading-[1.65] text-[#B9D2C4]">
              Bersama LULUKU, mari tinggalkan jejak yang lebih baik, bukan lebih
              banyak sampah. Jadwalkan pickup, kumpulkan reward, dan jadikan
              setiap aksi itu berarti.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {/* Tombol utama */}
              <Link
                href="/dashboard"
                className="group relative inline-flex items-center gap-[9px] overflow-hidden rounded-2xl bg-accent px-[26px] py-[15px] text-[16px] font-bold text-[#F4F1E9] shadow-[0_10px_28px_rgba(249,168,38,.32)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(249,168,38,.42)] active:scale-[.97]"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative z-10 flex items-center gap-[9px] text-[#F4F1E9] [text-shadow:0_1px_2px_rgba(0,0,0,.25)]">
                  Buka aplikasi{" "}
                  <i className="ti ti-arrow-right text-[#F4F1E9] transition-transform group-hover:translate-x-1" />
                </span>
              </Link>

              {/* Tombol sekunder */}
              <a
                href="#cara-kerja"
                className="group inline-flex items-center gap-[9px] rounded-2xl border border-white/20 bg-white/[.08] px-6 py-[15px] text-[16px] font-bold text-[#F4F1E9] transition duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/[.16] active:scale-[.97]"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/15 text-[#F4F1E9] transition-transform group-hover:scale-110">
                  <i className="ti ti-player-play text-[13px]" />
                </span>{" "}
                <span className="text-[#F4F1E9] [text-shadow:0_1px_2px_rgba(0,0,0,.2)]">
                  Lihat cara kerja
                </span>
              </a>
            </div>
          </div>

          <div className="animate-float rounded-[24px] border border-white/[.12] bg-white/[.05] p-7 shadow-[0_30px_70px_rgba(0,0,0,.3)] backdrop-blur-[6px]">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[.04em] text-[#8FA99A]">
                <i className="ti ti-map-pin" /> Sampah Bali · realtime
              </span>
              <span className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-[.08em] text-[#FF8A80]">
                <span className="h-2 w-2 animate-pulse-soft rounded-full bg-[#FF5A4D]" />
                LIVE
              </span>
            </div>
            <div className="mt-5 flex flex-wrap items-baseline gap-2.5">
              <span className="text-[clamp(38px,6vw,58px)] font-extrabold leading-none tracking-[-.03em] text-white tabular-nums">
                {tonnesFmt}
              </span>
              <span className="text-[20px] font-bold text-accent">ton</span>
            </div>
            <div className="mt-2 text-[14px] text-[#B9D2C4]">
              Sampah yang dihasilkan Bali sepanjang tahun 2026 — dan terus
              bertambah tiap detik.
            </div>
            <div className="my-[22px] h-px bg-white/10" />
            <div className="grid grid-cols-3 gap-3.5">
              <div>
                <div className="text-[22px] font-extrabold leading-[1.1] text-mint">
                  50
                </div>
                <div className="mt-[3px] text-[11.5px] leading-[1.35] text-[#8FA99A]">
                  kg / detik
                </div>
              </div>
              <div>
                <div className="text-[22px] font-extrabold leading-[1.1] text-mint">
                  1,6 jt
                </div>
                <div className="mt-[3px] text-[11.5px] leading-[1.35] text-[#8FA99A]">
                  ton / tahun
                </div>
              </div>
              <div>
                <div className="text-[22px] font-extrabold leading-[1.1] text-[#FF8A80]">
                  48%
                </div>
                <div className="mt-[3px] text-[11.5px] leading-[1.35] text-[#8FA99A]">
                  belum dikelola
                </div>
              </div>
            </div>
            <div className="mt-[18px] text-[11px] text-[#6E8578]">
              Sumber: DLHK Provinsi Bali · SIPSN
            </div>
          </div>
        </div>

        {/* soft wave into the light sections */}
        <Wave fill="text-page" />
      </section>

      {/* ============ TRUST STRIP ============ */}
      <section className="mx-auto -mt-2 max-w-[1320px] px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-9 gap-y-4 rounded-[22px] border border-line bg-white px-7 py-6 shadow-[0_16px_40px_rgba(14,61,36,.06)]">
          <div className="flex items-center gap-3 pr-2">
            <div className="flex -space-x-2.5">
              {["KA", "RD", "SW", "WS"].map((in_, i) => (
                <span
                  key={in_}
                  className={`grid h-9 w-9 place-items-center rounded-full border-2 border-white text-[11px] font-extrabold text-white ${["bg-primary", "bg-secondary", "bg-accent", "bg-deep"][i]}`}
                >
                  {in_}
                </span>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-accent">
                {[0, 1, 2, 3, 4].map((s) => (
                  <i key={s} className="ti ti-star-filled text-[13px]" />
                ))}
              </div>
              <div className="text-[12.5px] font-semibold text-muted">
                Dipercaya <strong className="text-deep">340+ warga</strong>{" "}
                Denpasar
              </div>
            </div>
          </div>
          <span className="hidden h-9 w-px bg-line md:block" />
          {[
            { icon: "ti-shield-check", label: "Data terverifikasi timbangan" },
            { icon: "ti-heart-handshake", label: "Bareng bank sampah lokal" },
            { icon: "ti-leaf", label: "Ramah lingkungan & warga" },
          ].map((t) => (
            <span
              key={t.label}
              className="flex items-center gap-2 text-[13.5px] font-semibold text-muted"
            >
              <i className={`ti ${t.icon} text-[18px] text-secondary`} />{" "}
              {t.label}
            </span>
          ))}
        </div>
      </section>

      {/* ============ PROBLEM ============ */}
      <section className="mx-auto max-w-[1320px] scroll-mt-20 px-6 pb-5 pt-[70px]">
        <div className="max-w-[640px]">
          <Kicker>Masalah di lapangan</Kicker>
          <h2 className={H2}>
            Ketidakpastian bikin sampah menumpuk — dan nilainya hilang.
          </h2>
        </div>
        <div className="mt-9 grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[18px]">
          {problems.map((p, i) => (
            <Reveal
              key={p.title}
              delay={(i % 4) * 80}
              className="group rounded-[18px] border border-line bg-white p-[22px] transition hover:-translate-y-1 hover:border-line2 hover:shadow-[0_16px_40px_rgba(14,61,36,.08)]"
            >
              <span className="grid h-12 w-12 place-items-center rounded-[14px] bg-[#FBE9E7] text-[22px] text-danger transition group-hover:scale-105">
                <i className={`ti ${p.icon}`} />
              </span>
              <div className="mt-4 text-[16px] font-bold text-deep">
                {p.title}
              </div>
              <div className="mt-1.5 text-[14px] leading-[1.55] text-muted">
                {p.desc}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section
        id="layanan"
        className="mx-auto max-w-[1320px] scroll-mt-20 px-6 py-[70px]"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[600px]">
            <Kicker>Layanan LULUKU</Kicker>
            <h2 className={H2}>
              Sembilan alat, satu tujuan: sampahmu terkelola benar.
            </h2>
          </div>
          <Link
            href="/solusi"
            className="inline-flex items-center gap-2 rounded-full border border-line2 px-4 py-[11px] text-[14.5px] font-bold text-primary transition hover:bg-leaf"
          >
            Mulai dari decision tree <i className="ti ti-arrow-right" />
          </Link>
        </div>
        <div className="mt-[38px] grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-[18px]">
          {services.map((s, i) => (
            <Reveal
              key={s.name}
              delay={(i % 4) * 80}
              className="group relative overflow-hidden rounded-[20px] border border-line bg-white p-6 transition hover:-translate-y-1.5 hover:border-line2 hover:shadow-[0_20px_46px_rgba(14,61,36,.12)]"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-leaf opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              {s.hot && (
                <span className="absolute right-[18px] top-[18px] z-10 rounded-full bg-accent-soft px-[9px] py-1 text-[10.5px] font-extrabold tracking-[.05em] text-warn">
                  FITUR UTAMA
                </span>
              )}
              <span className="relative grid h-[54px] w-[54px] place-items-center rounded-[16px] bg-leaf text-[26px] text-primary transition group-hover:bg-primary group-hover:text-white">
                <i className={`ti ${s.icon}`} />
              </span>
              <div className="relative mt-[18px] text-[18px] font-bold tracking-[-.01em] text-deep">
                {s.name}
              </div>
              <div className="relative mt-2 text-[14px] leading-[1.55] text-muted">
                {s.desc}
              </div>
              <Link
                href={s.href}
                className="relative mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-secondary"
              >
                Buka {s.tag}{" "}
                <i className="ti ti-arrow-narrow-right transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ CLOSED LOOP ============ */}
      <section
        id="cara-kerja"
        className="relative scroll-mt-20 overflow-hidden bg-leaf"
      >
        {/* soft wave: light page dips down into the mint band */}
        <Wave fill="text-page" edge="top" />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 top-10 h-64 w-64 animate-blob bg-secondary/15 blur-[70px]"
        />
        <div className="relative mx-auto max-w-[1320px] px-6 py-[80px]">
          <div className="mx-auto max-w-[680px] text-center">
            <div className="flex justify-center">
              <Kicker>Lingkaran tertutup</Kicker>
            </div>
            <h2 className={H2}>
              Bukan sekadar aplikasi — sebuah siklus yang tertutup penuh.
            </h2>
            <p className="mt-3.5 text-[16px] text-[#3E5B4C]">
              Setiap Luku Coin selalu bisa ditelusuri ke sampah nyata yang
              benar-benar diangkut.
            </p>
          </div>
          <div className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4">
            {loopSteps.map((l, i) => (
              <Reveal
                key={l.no}
                delay={(i % 4) * 80}
                className="group relative rounded-[20px] border border-[#D2E6DA] bg-white p-[26px_20px] text-center transition hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(14,61,36,.1)]"
              >
                <div className="text-[13px] font-extrabold tracking-[.05em] text-accent">
                  {l.no}
                </div>
                <span className="mx-auto mt-3.5 grid h-16 w-16 place-items-center rounded-[20px] bg-deep text-[28px] text-mint transition group-hover:scale-105">
                  <i className={`ti ${l.icon}`} />
                </span>
                <div className="mt-4 text-[19px] font-extrabold text-deep">
                  {l.title}
                </div>
                <div className="mt-[7px] text-[13.5px] leading-[1.5] text-muted">
                  {l.desc}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ IMPACT / LUKU COIN ============ */}
      <section
        id="dampak"
        className="relative scroll-mt-20 overflow-hidden bg-deep text-[#EAF3ED]"
      >
        {/* soft wave: mint band dips down into the deep section */}
        <Wave fill="text-leaf" edge="top" />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-10 h-72 w-72 animate-blob bg-accent/15 blur-[80px]"
        />
        <div className="relative mx-auto grid max-w-[1320px] grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-center gap-[52px] px-6 py-[84px]">
          <div>
            <Kicker tone="dark">Dampak terukur</Kicker>
            <h2 className={`${H2} !text-white`}>
              Setiap setoran jadi Luku Coin, kg CO₂, dan rupiah nyata.
            </h2>
            <p className="mt-3.5 max-w-[480px] text-[16px] text-[#B9D2C4]">
              Koin hanya cair saat sampah benar-benar terangkut dan tertimbang —
              itulah yang membuat ekonomi LULUKU kredibel dan tidak bisa
              diakali.
            </p>
            <div className="mt-8 grid max-w-[460px] grid-cols-2 gap-4">
              {impactStats.map((i) => (
                <div
                  key={i.label}
                  className="rounded-[16px] border border-white/10 bg-white/[.05] p-[18px] transition hover:border-mint/25 hover:bg-white/[.08]"
                >
                  <div className="text-[26px] font-extrabold leading-[1.1] tracking-[-.02em] text-accent">
                    {i.value}
                  </div>
                  <div className="mt-[5px] text-[13px] text-[#B9D2C4]">
                    {i.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Reveal className="rounded-[24px] border border-mint/20 bg-[linear-gradient(160deg,#166043,#0B3220)] p-7 shadow-[0_30px_70px_rgba(0,0,0,.35)]">
            <div className="flex items-center gap-3.5">
              <span className="grid h-[52px] w-[52px] place-items-center rounded-full bg-accent text-[26px] text-accent-ink">
                <i className="ti ti-trophy" />
              </span>
              <div>
                <div className="text-[18px] font-extrabold text-white">
                  Penjaga Lingkungan
                </div>
                <div className="text-[13px] text-[#B9D2C4]">
                  Level 2 dari 3 · Wayan S.
                </div>
              </div>
              <span className="ml-auto flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-2 text-[14px] font-extrabold text-warn">
                <i className="ti ti-coin text-accent" />
                1.240
              </span>
            </div>
            <div className="mt-6">
              <div className="mb-2 flex justify-between text-[12.5px] text-[#B9D2C4]">
                <span>Menuju Pahlawan Lingkungan</span>
                <span>62 / 100 kg</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-white/[.12]">
                <div className="h-full w-[62%] rounded-full bg-secondary" />
              </div>
            </div>
            <div className="mt-6 flex gap-2.5">
              {badges.map((b) => (
                <span
                  key={b.label}
                  title={b.label}
                  className="grid h-[46px] w-[46px] place-items-center rounded-[14px] border border-white/[.12] bg-white/[.06] text-[22px] text-mint"
                >
                  <i className={`ti ${b.icon}`} />
                </span>
              ))}
              <span className="grid h-[46px] w-[46px] place-items-center rounded-[14px] border border-dashed border-white/[.14] bg-white/[.03] text-[13px] font-bold text-[#6E8578]">
                +5
              </span>
            </div>
            <a
              href="#dampak"
              className="mt-6 flex items-center justify-center gap-2 rounded-[13px] border border-white/[.16] bg-white/[.08] p-3 text-[14px] font-bold text-[#EAF3ED] opacity-100 transition hover:bg-white/[.14]"
            >
              <i className="ti ti-download text-[#EAF3ED]" />
              <span className="text-[#EAF3ED] drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                Unduh kartu pencapaian
              </span>
            </a>
          </Reveal>
        </div>
        {/* soft wave: deep section flows back into the light testimonials */}
        <Wave fill="text-page" />
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="mx-auto max-w-[1320px] scroll-mt-20 px-6 py-[78px]">
        <div className="mx-auto max-w-[640px] text-center">
          <div className="flex justify-center">
            <Kicker>Cerita warga</Kicker>
          </div>
          <h2 className={H2}>
            Sudah jadi kebiasaan baik keluarga di Denpasar.
          </h2>
          <p className="mt-3.5 text-[16px] text-muted">
            Dari ibu rumah tangga sampai anak muda — memilah kini terasa mudah
            dan berarti.
          </p>
        </div>
        <div className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-[18px]">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={(i % 3) * 90}
              className="relative rounded-[20px] border border-line bg-white p-7 transition hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(14,61,36,.1)]"
            >
              <i className="ti ti-quote absolute right-6 top-5 text-[38px] text-leaf" />
              <div className="relative flex items-center gap-1 text-accent">
                {[0, 1, 2, 3, 4].map((s) => (
                  <i key={s} className="ti ti-star-filled text-[15px]" />
                ))}
              </div>
              <p className="relative mt-4 text-[15.5px] leading-[1.65] text-ink">
                “{t.quote}”
              </p>
              <div className="relative mt-6 flex items-center gap-3 border-t border-divide pt-5">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-primary text-[14px] font-extrabold text-white">
                  {t.init}
                </span>
                <div>
                  <div className="text-[14.5px] font-bold text-deep">
                    {t.name}
                  </div>
                  <div className="text-[12.5px] text-muted">{t.area}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ MARKETPLACE PROMO ============ */}
      <section
        id="marketplace"
        className="mx-auto max-w-[1320px] scroll-mt-20 px-6 py-[70px]"
      >
        <Reveal className="group relative overflow-hidden rounded-[28px] border border-[#D2E6DA] bg-[linear-gradient(135deg,#EDF6F0,#DFEFE6)] p-[clamp(28px,4vw,52px)]">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-secondary/10 blur-[60px] transition-opacity duration-500 group-hover:opacity-70"
          />
          <div className="relative grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
            <div>
              <Kicker>Marketplace daur ulang</Kicker>
              <h2 className={H2}>
                Tukar koinmu jadi barang — buatan sampah warga sendiri.
              </h2>
              <p className="mt-3.5 max-w-[520px] text-[16px] leading-[1.6] text-[#3E5B4C]">
                Kompos, kerajinan, ecobrick, hingga paving blok. Semua bisa
                ditebus dengan Luku Coin hasil setoranmu — dan setiap barang
                menyerap sampah nyata.
              </p>
              <Link
                href="/marketplace"
                className="group/btn relative mt-7 inline-flex items-center gap-2.5 overflow-hidden rounded-2xl bg-primary px-7 py-[15px] text-[16px] font-bold text-[#f4f1e9] opacity-100 shadow-[0_12px_30px_rgba(27,94,58,.28)] transition-transform duration-300 hover:-translate-y-0.5 active:scale-[.97]"
              >
                {/* layer shine, harus tetap di belakang & tidak mempengaruhi opacity teks */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full"
                />

                {/* teks & icon, paksa selalu opacity-100 dan warna eksplisit */}
                <span className="relative z-10 flex items-center gap-2.5 text-[#f4f1e9] opacity-100">
                  <i className="ti ti-building-store text-[19px] text-[#f4f1e9]" />
                  Jelajahi Marketplace
                  <i className="ti ti-arrow-right text-[#f4f1e9] transition-transform group-hover/btn:translate-x-1" />
                </span>
              </Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] border border-[#D2E6DA] shadow-[0_18px_44px_rgba(14,61,36,.12)]">
              <Photo
                src="/images/marketplace-promo.jpg"
                alt="Aneka produk daur ulang buatan warga"
                sizes="(max-width:768px) 100vw, 460px"
                fallback={
                  <div className="flex h-full w-full flex-wrap content-center justify-center gap-3 bg-[linear-gradient(135deg,#F3F9F5,#E7F1EA)] p-5">
                    {[
                      "ti-basket",
                      "ti-plant",
                      "ti-flower",
                      "ti-wallet",
                      "ti-bottle",
                      "ti-wall",
                    ].map((ic) => (
                      <span
                        key={ic}
                        className="grid h-[74px] w-[74px] place-items-center rounded-[18px] border border-[#D2E6DA] bg-white text-[30px] text-primary shadow-[0_10px_24px_rgba(14,61,36,.08)] transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-3"
                      >
                        <i className={`ti ${ic}`} />
                      </span>
                    ))}
                  </div>
                }
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============ EDUKASI ============ */}
      <section
        id="edukasi"
        className="mx-auto max-w-[1320px] scroll-mt-20 px-6 py-[80px]"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[600px]">
            <Kicker>Pusat edukasi</Kicker>
            <h2 className={H2}>
              Bacaan singkat &lt; 2 menit yang langsung bisa dipakai.
            </h2>
          </div>
          <a
            href="#edukasi"
            className="inline-flex items-center gap-2 rounded-full border border-line2 bg-white px-4 py-[11px] text-[14.5px] font-bold text-primary transition hover:border-secondary"
          >
            Semua modul <i className="ti ti-arrow-right" />
          </a>
        </div>
        <div className="mt-[38px] grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-[18px]">
          {lessons.map((l, i) => (
            <Reveal key={l.title} delay={(i % 4) * 80}>
              <button
                type="button"
                onClick={() => setActiveLesson(l)}
                aria-label={`Baca: ${l.title}`}
                className="group block h-full w-full cursor-pointer rounded-[20px] border border-line bg-white p-6 text-left transition hover:-translate-y-1.5 hover:border-line2 hover:shadow-[0_20px_46px_rgba(14,61,36,.12)]"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-[48px] w-[48px] place-items-center rounded-[14px] bg-leaf text-[23px] text-primary transition group-hover:bg-primary group-hover:text-white">
                    <i className={`ti ${l.icon}`} />
                  </span>
                  <span className="rounded-full bg-[#F1F6F3] px-2.5 py-[5px] text-[12px] font-bold text-muted">
                    {l.tag}
                  </span>
                </div>
                <div className="mt-[18px] text-[17px] font-bold tracking-[-.01em] text-deep">
                  {l.title}
                </div>
                <div className="mt-[7px] text-[14px] leading-[1.55] text-muted">
                  {l.desc}
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-secondary">
                  Baca{" "}
                  <i className="ti ti-arrow-narrow-right transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ EDUKASI DETAIL MODAL ============ */}
      {activeLesson && (
        <div
          onClick={() => setActiveLesson(null)}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-deep/55 backdrop-blur-sm animate-fade sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeLesson.title}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-t-[26px] bg-white shadow-[0_40px_100px_rgba(14,61,36,.4)] sm:rounded-[26px]"
          >
            <button
              type="button"
              onClick={() => setActiveLesson(null)}
              aria-label="Tutup"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-white/90 text-[20px] text-deep shadow-md backdrop-blur transition hover:bg-danger hover:text-white"
            >
              <i className="ti ti-x" />
            </button>

            <div className="p-6 sm:p-7">
              <div className="flex items-center gap-3.5 pr-10">
                <span className="grid h-[54px] w-[54px] flex-none place-items-center rounded-[16px] bg-leaf text-[26px] text-primary">
                  <i className={`ti ${activeLesson.icon}`} />
                </span>
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F6F3] px-2.5 py-[4px] text-[11.5px] font-bold text-muted">
                    <i className="ti ti-clock text-[13px] text-secondary" />{" "}
                    {activeLesson.tag}
                  </span>
                  <h3 className="mt-1.5 text-[22px] font-extrabold leading-[1.15] tracking-[-.02em] text-deep">
                    {activeLesson.title}
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-[14.5px] leading-[1.65] text-ink">
                {activeLesson.intro}
              </p>

              <div className="mt-5 flex flex-col gap-2.5">
                {activeLesson.points.map((p) => (
                  <div
                    key={p.t}
                    className="flex gap-3 rounded-[14px] border border-line bg-leaf/50 p-3.5"
                  >
                    <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-primary text-[13px] text-white">
                      <i className="ti ti-check" />
                    </span>
                    <div>
                      <div className="text-[14px] font-bold text-deep">
                        {p.t}
                      </div>
                      <div className="mt-0.5 text-[13px] leading-[1.55] text-muted">
                        {p.d}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex gap-2.5 rounded-[14px] border border-warn-line bg-accent-soft px-4 py-3.5">
                <i className="ti ti-bulb text-[18px] text-warn" />
                <p className="text-[13.5px] leading-[1.55] text-warn">
                  <strong className="font-extrabold">Tips:</strong>{" "}
                  {activeLesson.tip}
                </p>
              </div>

              <div className="mt-5 flex gap-2.5">
                <Link
                  href="/bot"
                  onClick={() => setActiveLesson(null)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-[13px] text-[15px] font-bold text-[#F4F1E9] opacity-100 shadow-[0_10px_24px_rgba(27,94,58,.28)] transition hover:-translate-y-0.5 hover:bg-deep"
                >
                  <i className="ti ti-robot text-[#F4F1E9]" />
                  <span className="text-[#F4F1E9] drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                    Tanya Luku Bot
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveLesson(null)}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-line2 bg-white px-5 py-[13px] text-[15px] font-bold text-primary transition hover:bg-leaf"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============ CTA ============ */}
      <section className="mx-auto max-w-[1320px] scroll-mt-20 px-6 pb-[82px] pt-2">
        <Reveal className="relative overflow-hidden rounded-[28px] bg-deep p-[clamp(34px,5vw,64px)] text-center">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-10 -top-10 h-56 w-56 animate-blob bg-secondary/25 blur-[60px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-16 -right-10 h-64 w-64 animate-blob bg-accent/20 blur-[70px]"
            style={{ animationDelay: "-5s" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,.05) 1px,transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/[.12] px-3.5 py-[7px] text-[12px] font-extrabold uppercase tracking-[.09em] text-mint">
              <i className="ti ti-sparkles" /> Mulai hari ini
            </span>
            <h2 className="mx-auto mt-5 max-w-[720px] text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.12] tracking-[-.02em] text-white">
              Mulai dari satu setoran. Lingkarannya jalan sendiri.
            </h2>
            <p className="mx-auto mt-[18px] max-w-[560px] text-[17px] text-[#B9D2C4]">
              Daftarkan penjemputan sampahmu hari ini, atau jelajahi dulu tanpa
              akun — semua fitur inti tetap berjalan.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/setor"
                className="group relative inline-flex items-center gap-[9px] overflow-hidden rounded-2xl bg-[#F2B84B] px-7 py-[15px] text-[16px] font-bold text-[#F4F1E9] shadow-[0_10px_28px_rgba(242,184,75,.32)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(242,184,75,.42)] active:scale-[.97]"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative z-10 flex items-center gap-[9px] text-[#F4F1E9] drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]">
                  <i className="ti ti-scan text-[#F4F1E9] transition-transform group-hover:rotate-6" />
                  Daftarkan penjemputan
                </span>
              </Link>

              <Link
                href="/dashboard"
                className="group inline-flex items-center gap-[9px] rounded-2xl border border-white/20 bg-white/[.08] px-[26px] py-[15px] text-[16px] font-bold text-[#F4F1E9] transition duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/[.16] active:scale-[.97]"
              >
                <span className="text-[#F4F1E9] drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                  Coba tanpa akun
                </span>
                <i className="ti ti-arrow-right text-[#F4F1E9] transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============ FAQ ============ */}
      <section
        id="faq"
        className="mx-auto max-w-[820px] scroll-mt-20 px-6 pb-[88px] pt-5"
      >
        <div className="text-center">
          <div className="flex justify-center">
            <Kicker>Pertanyaan umum</Kicker>
          </div>
          <h2 className={H2}>Masih ada yang mengganjal? Ini jawabannya.</h2>
        </div>
        <div className="mt-9 flex flex-col gap-3">
          {faqData.map((f, i) => {
            const open = faqOpen === i;
            return (
              <div
                key={f.q}
                className={`overflow-hidden rounded-[18px] border bg-white transition-colors ${open ? "border-secondary shadow-[0_12px_32px_rgba(14,61,36,.08)]" : "border-line"}`}
              >
                <button
                  onClick={() => setFaqOpen(open ? -1 : i)}
                  className="flex w-full cursor-pointer items-center gap-4 px-[22px] py-5 text-left"
                >
                  <span className="flex-1 text-[16.5px] font-bold tracking-[-.01em] text-deep">
                    {f.q}
                  </span>
                  <span
                    className={`grid h-8 w-8 flex-none place-items-center rounded-[10px] text-[19px] transition-transform ${open ? "rotate-45 bg-primary text-white" : "bg-leaf text-primary"}`}
                  >
                    <i className="ti ti-plus" />
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-[max-height] duration-300 ease-in-out"
                  style={{ maxHeight: open ? 320 : 0 }}
                >
                  <div className="px-[22px] pb-5 text-[14.5px] leading-[1.65] text-muted">
                    {f.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-[26px] text-center text-[14px] text-muted">
          Masih ada pertanyaan lain?{" "}
          <Link href="/bot" className="font-bold">
            Tanya Luku Bot AI <i className="ti ti-arrow-right text-[13px]" />
          </Link>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="bg-[#0A2A19] text-[#B9D2C4]">
        {/* soft wave: light page dips down into the footer */}
        <Wave fill="text-page" edge="top" />
        <div className="mx-auto grid max-w-[1320px] grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-10 px-6 pb-10 pt-14">
          <div className="max-w-[280px]">
            <div className="flex items-center gap-[9px]">
              <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-secondary text-[18px] text-[#0A2A19]">
                <i className="ti ti-recycle" />
              </span>
              <span className="text-[19px] font-extrabold tracking-[-.02em] text-white">
                LULUKU
              </span>
            </div>
            <p className="mt-4 text-[13.5px] leading-[1.6] text-[#8FA99A]">
              Solusi digital pengangkutan &amp; ekonomi sirkular sampah. Website
              statis, ringan, dan tetap berfungsi tanpa koneksi.
            </p>
          </div>
          {footerCols.map((c) => (
            <div key={c.title}>
              <div className="text-[13px] font-bold uppercase tracking-[.06em] text-[#EAF3ED]">
                {c.title}
              </div>
              <div className="mt-4 flex flex-col gap-2.5">
                {c.items.map((it) => (
                  <a
                    key={it}
                    href="#beranda"
                    className="text-[14px] text-[#8FA99A] hover:text-mint"
                  >
                    {it}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-white/[.08]">
          <div className="mx-auto flex max-w-[1320px] flex-wrap justify-between gap-3 px-6 py-5 text-[12.5px] text-[#6E8578]">
            <span>
              © 2026 LULUKU · Going Green Through Smart Digital Solutions
            </span>
            <span>
              Data setoran bersifat self-reported · reward digital = motivasi,
              bukan janji hadiah
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
