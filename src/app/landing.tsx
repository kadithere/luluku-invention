"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "@/src/components/Reveal";
import Photo from "@/src/components/Photo";
import { PRODUCTS } from "@/src/lib/data";
import Icon from "@/src/components/Icon";

// Products the marketplace promo card cycles through. Real entries from
// data.ts, so names, coin prices and photos stay in sync with /marketplace.
const promoProducts = PRODUCTS.slice(0, 5);

const H2 =
  "mt-4 text-[clamp(27px,3.7vw,40px)] font-extrabold leading-[1.14] tracking-[-.02em] text-deep";

// Section kicker rendered as a stylish <h1>: a circular leaf medallion with a
// soft ring, tracked uppercase wordmark, and a trailing accent rule. Flat,
// on-brand, and tuned for both light and dark section backgrounds.
function Kicker({
  children,
  tone = "light",
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
}) {
  const isDark = tone === "dark";
  const chip = isDark
    ? "bg-mint/20 text-mint ring-mint/25"
    : "bg-primary text-white ring-primary/15";
  const text = isDark ? "text-mint" : "text-primary";
  const line = isDark ? "bg-mint/40" : "bg-primary/20";
  return (
    <h1 className="inline-flex items-center gap-3">
      <span
        className={`text-[clamp(13px,1.4vw,15px)] font-extrabold uppercase leading-none tracking-[.18em] ${text}`}
      >
        {children}
      </span>
    </h1>
  );
}

// Empty photo slot: branded placeholder shown until the real file is dropped
// into /public/img. `label` names the file we're waiting for.
function PhotoSlot({ label }: { label: string }) {
  return (
    <div className="flex h-full w-full items-center justify-center bg-leaf p-4 text-center">
      <span className="text-[11.5px] font-bold tracking-[.06em] text-soft">
        {label}
      </span>
    </div>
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
    desc: "Titik TPS, TPS3R & bank sampah terdekat.",
    tag: "Peta",
    href: "/peta",
    hot: false,
  },
  {
    icon: "ti-calendar-event",
    name: "Jadwal Pengangkutan",
    desc: "Mencari jadwal truk di setiap wilayah kamu.",
    tag: "Jadwal",
    href: "/jadwal",
    hot: false,
  },
  {
    icon: "ti-route",
    name: "Solusi penyetoran sampah",
    desc: "Membimbing kamu untuk menentukan sampah kamu dibawa kemana",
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
    name: "AI Scanner sampah",
    desc: "Daftarkan penjemputan foto sampah, AI kenali jenis & estimasi berat.",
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
    desc: "Laporkan tumpukan liar ke DLHK dengan lokasi & foto terformat.",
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
    name: "Luku Bot",
    desc: "Optimasi rute setor & tips personal mingguan dari asisten AI.",
    tag: "AI",
    href: "/bot",
    hot: false,
  },
];

const misi = [
  {
    no: "01",
    title: "Menghadirkan solusi pengelolaan sampah yang terintegrasi",
    desc: "Mengembangkan platform digital yang memudahkan masyarakat dalam mengakses layanan, informasi, dan berbagai solusi pengelolaan sampah secara efektif, transparan, dan berkelanjutan..",
  },
  {
    no: "02",
    title: "Meningkatkan partisipasi masyarakat",
    desc: "Mendorong keterlibatan masyarakat dalam menerapkan kebiasaan memilah dan mengelola sampah melalui edukasi, inovasi, dan pengalaman digital yang mudah diakses",
  },
  {
    no: "03",
    title: "Mendukung penerapan ekonomi sirkular",
    desc: "Menciptakan nilai dari sampah melalui pemanfaatan kembali sumber daya, sistem apresiasi, serta kolaborasi dengan berbagai mitra untuk mendukung ekonomi yang berkelanjutan.",
  },
  {
    no: "04",
    title: "Memperkuat kolaborasi untuk keberlanjutan",
    desc: "Membangun ekosistem yang menghubungkan masyarakat, pemerintah, komunitas, bank sampah, dan pelaku usaha dalam mewujudkan pengelolaan sampah yang lebih efektif dan berdampak.",
  },
];

const loopSteps = [
  {
    no: "01",
    title: "Pelajari",
    desc: "Akses edukasi dan panduan untuk memahami cara memilah serta mengelola sampah dengan tepat.",
    cta: "Buka decision tree",
    href: "/solusi",
  },
  {
    no: "02",
    title: "Jadwalkan",
    desc: "Ajukan penjemputan sampah dengan mudah melalui platform LULUKU sesuai kebutuhan Anda.",
    cta: "Daftarkan setoran",
    href: "/setor",
  },
  {
    no: "03",
    title: "Pantau",
    desc: "Lihat riwayat penjemputan, jumlah sampah yang dikelola, serta dampak lingkungan yang telah Anda berikan.",
    cta: "Lihat karbon tracking",
    href: "/karbon",
  },
  {
    no: "04",
    title: "Raih Hadiahmu",
    desc: "Setiap kontribusi yang berhasil akan memberikan poin yang dapat ditukarkan dengan berbagai manfaat.",
    cta: "Buka toko",
    href: "/marketplace",
  },
  {
    no: "05",
    title: "Ciptakan Dampak",
    desc: "Bersama LULUKU, setiap langkah kecil membantu membangun lingkungan yang lebih bersih dan mendukung ekonomi sirkular.",
    cta: "Lihat produknya",
    href: "/marketplace",
  },
];

const lessons = [
  {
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

// `init` tetap dipakai sebagai fallback bila foto wargannya belum/gagal dimuat.
const testimonials = [
  {
    name: "Kadek Ayu",
    area: "Kelurahan Ubung",
    init: "KA",
    photo: "/images/warga1.jpg",
    quote:
      "Sekarang saya tahu persis kapan truk lewat. Sampah nggak numpuk lagi di depan rumah, dan anak-anak ikut belajar memilah.",
  },
  {
    name: "Ratna Dewi",
    area: "Padangsambian",
    init: "RD",
    photo: "/images/warga2.jpg",
    quote:
      "Kompos dari koin sudah saya pakai buat kebun. Rasanya senang, sampah dapur jadi ada gunanya dan malah balik jadi barang.",
  },
  {
    name: "Sri Wahyuni",
    area: "Denpasar Timur",
    init: "SW",
    photo: "/images/warga3.jpg",
    quote:
      "Gampang banget, tanpa daftar pun bisa lihat peta dan jadwal. Ibu-ibu di banjar saya sekarang pada pakai bareng.",
  },
];

// Foto kegiatan pengangkutan. Judul & lokasi ini contoh — samakan dengan foto
// yang benar-benar dipasang di /public/images.
const gallery = [
  {
    img: "/images/kegiatan-pilah.jpg",
    title: "Pemilahan sampah",
    meta: "Kelurahan Ubung",
    alt: "Warga memilah sampah ke dalam wadah terpisah di rumah",
  },
  {
    img: "/images/kegiatan-angkut.jpg",
    title: "Pengangkutan sampah oleh truk",
    meta: "Padangsambian",
    alt: "Truk pengangkut sampah melintas di gang banjar",
  },
  {
    img: "/images/kegiatan-timbang.jpg",
    title: "Penimbangan setoran sampah",
    meta: "Bank Sampah Tegeh Sari Lestari",
    alt: "Petugas menimbang setoran sampah warga",
  },
  {
    img: "/images/kegiatan-olah.jpg",
    title: "pengolahan sampah rutin",
    meta: "TPS3R Pemecutan Kaja",
    alt: "Sampah organik diolah menjadi kompos di TPS3R",
  },
];

const faqData = [
  {
    q: "LULUKU itu apa, sih?",
    a: "LULUKU adalah platform digital untuk pengangkutan sampah sekaligus ekonomi sirkular. Dalam satu tempat kamu bisa tahu ke mana sampah harus dibuang, kapan truk lewat, mendaftarkan penjemputan dengan bantuan AI, lalu mendapat Luku Coin yang bisa ditukar jadi barang — semua dalam satu lingkaran tertutup.",
  },
  {
    q: "Apakah harus punya akun untuk memakainya?",
    a: "Tidak. Fitur inti seperti Peta titik sampah, Jadwal pengangkutan, decision tree “Sampahku ke mana?”, Direktori, dan Kalkulator bisa dipakai tanpa akun. Akun hanya diperlukan bila kamu ingin mengumpulkan Luku Coin dan menukarnya di Toko.",
  },
  {
    q: "Apa itu Luku Coin dan bagaimana cara mendapatkannya?",
    a: "Luku Coin adalah poin yang kamu peroleh dari setiap setoran sampah yang benar-benar terangkut dan ditimbang petugas. Koin baru cair penuh saat status setoran “Selesai”, sehingga nilainya selalu bisa ditelusuri ke sampah nyata — bukan sekadar klaim.",
  },
  {
    q: "Luku Coin bisa ditukar dengan apa?",
    a: "Di Toko, koin bisa ditukar dengan barang buatan sampah warga sendiri: pupuk kompos, kerajinan daur ulang, ecobrick, hingga material seperti paving blok. Reward bersifat digital untuk memotivasi memilah, bukan janji hadiah uang tunai.",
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
    items: ["Peta TPS", "Jadwal", "Atur sampah kamu", "Setor sampah"],
  },
  {
    title: "keuntungan LULUKU",
    items: [
      "Hadiah dari setor sampah",
      "Toko kerajinan",
      "Penjemputan terjadwal",
      "Karbon Tracking",
    ],
  },
  {
    title: "Sumber Edukasi",
    items: [
      "Pusat Edukasi",
      "Lapor Sampah Liar",
      "Luku Bot AI",
      "Tentang & Metodologi",
    ],
  },
];

// Kontak di footer — data placeholder demo; ganti dengan kontak resmi saat rilis.
const footerContact = {
  email: "halo@luluku.id",
  phone: "(0361) 123-456",
  phoneHref: "tel:+62361123456",
  address: "Denpasar, Bali, Indonesia",
  socials: [
    { icon: "ti-brand-instagram", label: "Instagram" },
    { icon: "ti-brand-facebook", label: "Facebook" },
    { icon: "ti-brand-x", label: "X (Twitter)" },
    { icon: "ti-brand-youtube", label: "YouTube" },
  ],
};

// In-page sections listed in the mobile sidebar for quick jumping around.
const mobileLinks = [
  { href: "#beranda", label: "Beranda", icon: "ti-home" },
  { href: "#tentang", label: "Tentang Kami", icon: "ti-users-group" },
  { href: "#visi-misi", label: "Visi & Misi", icon: "ti-target-arrow" },
  { href: "#cara-kerja", label: "Cara Kerja", icon: "ti-refresh" },
  { href: "#dampak", label: "Dampak", icon: "ti-chart-bar" },
  { href: "#galeri", label: "Galeri Kegiatan", icon: "ti-photo" },
  { href: "#edukasi", label: "Edukasi", icon: "ti-book-2" },
  { href: "#faq", label: "FAQ", icon: "ti-help-circle" },
];

// The slice of the ScrollSmoother instance this page uses. `scrollTo` takes a
// number or an element, whether to animate, and an optional ScrollTrigger-style
// position string for the landing offset (clears the fixed navbar).
type Smoother = {
  kill(): void;
  scrollTo(target: number | Element, smooth?: boolean, position?: string): void;
};

export default function LandingPage() {
  const smootherRef = useRef<Smoother | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lesson, setLesson] = useState(0);
  const [step, setStep] = useState(0);
  const [stepPaused, setStepPaused] = useState(false);
  const [promo, setPromo] = useState(0);
  const [promoPaused, setPromoPaused] = useState(false);

  // "Cara kerja" walks its own loop so the cycle tells itself, then hands over
  // to the visitor on hover/focus and picks up again once they leave.
  useEffect(() => {
    if (stepPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const iv = setInterval(
      () => setStep((s) => (s + 1) % loopSteps.length),
      2800,
    );
    return () => clearInterval(iv);
  }, [stepPaused]);

  // Marketplace promo card rotates through real products, and hands control
  // back the moment a visitor hovers or focuses it.
  useEffect(() => {
    if (promoPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const iv = setInterval(
      () => setPromo((p) => (p + 1) % promoProducts.length),
      3200,
    );
    return () => clearInterval(iv);
  }, [promoPaused]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest?.("[data-menu]")) return;
      setServiceOpen(false);
      setProfileOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  // The navbar has two colour modes, and the switch must follow the SECTION it
  // floats over — not an arbitrary scroll distance. Flipping at a few pixels put
  // the light-glass/dark-ink treatment on top of the dark hero photo for the
  // whole first screen. So: stay in "over hero" mode until the hero has very
  // nearly scrolled past (its height minus the navbar), then go light.
  useEffect(() => {
    const onScroll = () => {
      const hero = heroRef.current;
      const limit = hero ? hero.offsetHeight - 88 : 12;
      setScrolled(window.scrollY > limit);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // GSAP ScrollSmoother: the content lerps toward the native scroll position,
  // so wheel scrolling feels smooth. The native scrollbar keeps driving
  // window.scrollY (navbar state + body scroll-lock keep working), and the
  // fixed chrome (navbar, drawer) lives OUTSIDE #smooth-content on purpose —
  // fixed positioning breaks inside the transformed wrapper. Touch devices
  // keep native scrolling (smoothTouch stays off).
  // On top of the smoothing, every top-level layout band (each section +
  // footer inside #smooth-content) fades in once as it enters the viewport —
  // opacity only, no shift, so the wave seams between bands never separate.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let smoother: Smoother | null = null;
    let ctx: { revert(): void } | null = null;
    let cancelled = false;
    (async () => {
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      const { ScrollSmoother } = await import("gsap/ScrollSmoother");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
      smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1.2,
      }) as unknown as Smoother;
      smootherRef.current = smoother;
      ctx = gsap.context(() => {
        gsap.utils
          .toArray<HTMLElement>("#smooth-content > *")
          .forEach((band) => {
            gsap.fromTo(
              band,
              { autoAlpha: 0 },
              {
                autoAlpha: 1,
                duration: 0.9,
                ease: "power1.out",
                scrollTrigger: { trigger: band, start: "top 85%", once: true },
              },
            );
          });
      });
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
      smoother?.kill();
      smootherRef.current = null;
    };
  }, []);

  // In-page anchors must NOT use the browser's native jump: ScrollSmoother
  // translates #smooth-content, so the native scroll lands at the wrong offset
  // and can drop the visitor on a band still faded out by its reveal trigger.
  // Route every "#hash" link through the smoother (which animates real scroll,
  // so the reveal triggers along the way still fire) and fall back to
  // scrollIntoView when GSAP is absent (reduced motion / import failure).
  const scrollToHash = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
      const el = document.querySelector(hash);
      if (!el) return;
      e.preventDefault();
      setMenuOpen(false);
      setServiceOpen(false);
      setProfileOpen(false);

      // #beranda is the page root (it wraps the fixed chrome too) — treat it
      // as "back to top" rather than measuring its offset.
      const top = hash === "#beranda";
      const smoother = smootherRef.current;
      if (smoother) smoother.scrollTo(top ? 0 : el, true, "top 96px");
      else if (top) window.scrollTo({ top: 0, behavior: "smooth" });
      else el.scrollIntoView({ behavior: "smooth", block: "start" });

      history.replaceState(
        null,
        "",
        top ? location.pathname + location.search : hash,
      );
    },
    [],
  );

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

  // Nav floats over the dark hero at the top, then sits on light sections once
  // scrolled — so its text/underline flip colour to stay legible on both.
  const navText = scrolled
    ? "text-deep"
    : "text-white [text-shadow:0_1px_3px_rgba(0,0,0,.5)]";
  // Over the hero the label is already white, so hover keeps it white and the
  // feedback comes from the pill behind it — turned up, because a 9% white wash
  // reads as nothing on a photo. Only the light sections shift hue to primary.
  const navHover = scrolled ? "hover:text-primary" : "hover:text-white";
  const navHoverPill = scrolled
    ? "group-hover:opacity-[.09]"
    : "group-hover:opacity-[.22]";

  // Shared styling for the minimalist top-nav links (soft pill on hover).
  const navLink = `group relative rounded-full px-3.5 py-[9px] text-[15px] font-extrabold transition-colors duration-300 ${navText} ${navHover}`;
  const navGlow = `pointer-events-none absolute inset-0 -z-10 scale-[.85] rounded-full bg-current opacity-0 transition-all duration-300 ease-out group-hover:scale-100 ${navHoverPill}`;

  return (
    <div id="beranda">
      {/* ============ NAVBAR — centered logo · split navigation · frameless ============ */}
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled
            ? "bg-page/70 backdrop-blur-xl backdrop-saturate-150"
            : "bg-transparent"
        }`}
      >
        {/* Scrim gelap di atas foto hero — hilang begitu nav pindah ke section
            terang, supaya teks putih tetap kontras tanpa memberi nav "kotak". */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 h-[190px] bg-gradient-to-b from-deep/60 from-0% via-deep/15 via-45% to-transparent to-100% transition-opacity duration-500 lg:h-[215px] ${
            scrolled ? "opacity-0" : "opacity-100"
          }`}
        />

        <div className="relative mx-auto flex h-[74px] max-w-[1320px] items-center justify-between gap-4 px-5 md:px-8 lg:h-[88px]">
          {/* LEFT — logo image + primary navigation */}
          <div className="flex items-center gap-2 justify-self-start lg:gap-3">
            <a
              href="#beranda"
              onClick={(e) => scrollToHash(e, "#beranda")}
              aria-label="LULUKU beranda"
              className="group flex flex-none items-center gap-[9px] focus-visible:outline-none"
            >
              <Image
                src="/images/logo/logoluluku.svg"
                alt="Logo LULUKU"
                width={38}
                height={38}
                priority
                className="h-[38px] w-[38px] flex-none rounded-[12px] object-cover shadow-[0_6px_18px_rgba(43,87,72,.32)] transition-transform duration-500 group-hover:scale-105"
              />
              {/* wordmark beside the logo */}
              <span
                className={`text-[20px] font-extrabold tracking-[-.03em] transition-colors ${navText} ${navHover}`}
              >
                LULUKU
              </span>
            </a>

            {/* primary nav — desktop */}
            <div className="hidden items-center gap-0.5 lg:flex">
              <a
                href="#beranda"
                onClick={(e) => scrollToHash(e, "#beranda")}
                className={navLink}
              >
                <span className={navGlow} />
                Beranda
              </a>

              <a
                href="#edukasi"
                onClick={(e) => scrollToHash(e, "#edukasi")}
                className={navLink}
              >
                <span className={navGlow} />
                Edukasi
              </a>

              <div data-menu className="relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setServiceOpen((o) => !o);
                    setProfileOpen(false);
                  }}
                  className={`group relative flex cursor-pointer items-center gap-[5px] rounded-full border-none bg-transparent px-3.5 py-[9px] text-[15px] font-semibold transition-colors duration-300 ${navHover} ${
                    serviceOpen
                      ? scrolled
                        ? "text-primary"
                        : "text-white"
                      : navText
                  }`}
                >
                  <span
                    className={`pointer-events-none absolute inset-0 -z-10 rounded-full bg-current transition-all duration-300 ease-out ${
                      serviceOpen
                        ? `scale-100 ${scrolled ? "opacity-[.09]" : "opacity-[.22]"}`
                        : `scale-[.85] opacity-0 group-hover:scale-100 ${navHoverPill}`
                    }`}
                  />
                  Layanan{" "}
                  <Icon
                    n="chevron-down"
                    className={`text-[15px] transition-transform duration-300 ${serviceOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {serviceOpen && (
                  <div className="absolute left-0 top-[calc(100%+12px)] w-[min(660px,86vw)] animate-fade rounded-[24px] border border-white/60 bg-white/90 p-4 shadow-[0_28px_70px_rgba(39,51,56,.2)] backdrop-blur-2xl backdrop-saturate-150">
                    <div className="mb-2 flex items-center gap-2 px-2 pb-2 pt-0.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                      <span className="text-[11px] font-bold uppercase tracking-[.1em] text-muted">
                        Layanan LULUKU
                      </span>
                    </div>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-1">
                      {services.map((s) => (
                        <Link
                          key={s.name}
                          href={s.href}
                          onClick={() => setServiceOpen(false)}
                          className="group/item flex items-start gap-3 rounded-[15px] p-[11px] text-ink transition-colors hover:bg-leaf"
                        >
                          <span className="grid h-[38px] w-[38px] flex-none place-items-center rounded-[12px] bg-leaf text-[19px] text-primary transition-transform duration-300 group-hover/item:scale-110">
                            <Icon n={s.icon} />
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

              <Link href="/marketplace" className={navLink}>
                <span className={navGlow} />
                Toko
              </Link>
            </div>
          </div>

          {/* RIGHT — secondary actions & CTA */}
          <div className="flex items-center gap-2.5 lg:gap-3">
            {/* Luku Coin — fully-rounded pill */}
            <span className="hidden items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-[8px] text-[13px] font-bold text-[#7A5400] shadow-[0_4px_14px_rgba(9,26,18,.18)] ring-1 ring-black/5 backdrop-blur-md sm:flex">
              <Icon n="coin" className="text-[16px] text-secondary" /> 1.240
            </span>

            <div data-menu className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setProfileOpen((o) => !o);
                  setServiceOpen(false);
                }}
                className="flex cursor-pointer items-center gap-[9px] rounded-full border border-black/5 bg-white/90 p-[5px_10px_5px_5px] shadow-[0_4px_14px_rgba(9,26,18,.18)] backdrop-blur-md transition-colors hover:border-secondary/70 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <span className="relative grid h-8 w-8 place-items-center rounded-full ring-2 ring-white/70">
                  <span className="absolute inset-0 overflow-hidden rounded-full">
                    <Photo
                      src="/images/leaders/DanielAbou.jpeg"
                      alt="Daniel Abou"
                      sizes="32px"
                      fallback={
                        <span className="grid h-full w-full place-items-center bg-gradient-to-br from-primary to-deep text-[13px] font-bold text-white">
                          DA
                        </span>
                      }
                    />
                  </span>
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#4CAF6D]" />
                </span>
                <span className="hidden text-[13.5px] font-bold text-ink lg:block">
                  Daniel Abou
                </span>
                <Icon n="chevron-down" className="text-[14px] text-muted" />
              </button>
              {profileOpen && !menuOpen && (
                <div className="absolute right-0 top-[calc(100%+12px)] w-[240px] animate-fade rounded-[20px] border border-white/60 bg-white/85 p-2 shadow-[0_28px_70px_rgba(39,51,56,.2)] backdrop-blur-2xl backdrop-saturate-150">
                  <div className="mb-1.5 border-b border-divide px-3 pb-3 pt-2.5">
                    <div className="text-[14px] font-bold text-deep">
                      Daniel Abou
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
                      className="flex items-center gap-2.5 rounded-[13px] px-3 py-[9px] text-[13.5px] font-semibold text-ink transition-colors hover:bg-leaf"
                    >
                      <Icon
                        n={m.icon}
                        className={`text-[17px] text-secondary`}
                      />
                      {m.label}
                    </Link>
                  ))}

                  <a
                    href="#beranda"
                    onClick={(e) => scrollToHash(e, "#beranda")}
                    className="mt-1 flex items-center gap-2.5 border-t border-divide px-3 py-[9px] text-[13.5px] font-semibold text-danger transition-colors hover:bg-[#FBE9E7]"
                  >
                    <Icon n="logout" className="text-[17px]" /> Keluar
                  </a>
                </div>
              )}
            </div>

            {/* Dashboard — primary CTA pill (fully rounded, contrast) */}

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={menuOpen}
              className={`grid h-10 w-10 place-items-center rounded-full text-[22px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 lg:hidden ${navText} ${navHover}`}
            >
              <Icon n="menu-2" />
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
          className={`absolute right-0 top-0 flex h-full w-[min(86vw,340px)] flex-col bg-page shadow-[0_0_60px_rgba(17,23,25,.35)] transition-transform duration-300 ease-out ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          {/* header */}
          <div className="flex flex-none items-center justify-between border-b border-line px-5 py-4">
            <a
              href="#beranda"
              onClick={(e) => scrollToHash(e, "#beranda")}
              className="flex items-center gap-[9px]"
            >
              <Image
                src="/images/logo/logoluluku.svg"
                alt="Logo LULUKU"
                width={34}
                height={34}
                className="h-[34px] w-[34px] flex-none rounded-[10px] object-cover"
              />
              <span className="text-[18px] font-extrabold tracking-[-.03em] text-deep">
                LULUKU
              </span>
            </a>
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Tutup menu"
              className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-[20px] text-deep transition hover:bg-danger hover:text-white"
            >
              <Icon n="x" />
            </button>
          </div>

          {/* scrollable body */}
          <div className="flex-1 overflow-y-auto px-4 py-5">
            <span className="mb-2.5 flex w-fit items-center gap-1.5 rounded-full border border-line2 bg-accent-soft px-3 py-[7px] text-[13px] font-bold text-primary">
              <Icon n="coin" className="text-[16px] text-secondary" /> 1.240
              koin
            </span>

            <div className="mb-1.5 mt-4 px-1.5 text-[11px] font-bold uppercase tracking-[.08em] text-muted">
              Navigasi
            </div>
            <nav className="flex flex-col gap-0.5">
              {mobileLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => scrollToHash(e, l.href)}
                  className="flex items-center gap-3 rounded-[12px] px-3 py-[11px] text-[15px] font-bold text-ink transition hover:bg-leaf hover:text-primary"
                >
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-[9px] bg-leaf text-[18px] text-primary">
                    <Icon n={l.icon} />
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
                    <Icon n={s.icon} />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[14px] font-bold text-deep">
                    {s.name}
                  </span>
                  {s.hot && (
                    <span className="flex-none rounded-full bg-accent-soft px-2 py-[3px] text-[10px] font-extrabold text-primary">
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
              className="group inline-flex items-center justify-center gap-[9px] rounded-2xl bg-[#E4B028] px-[26px] py-[15px] text-[16px] font-bold text-[#F4F1E9] shadow-[0_10px_28px_rgba(228,176,40,.4)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(228,176,40,.5)] active:scale-[.97]"
            >
              Buka aplikasi
              <Icon
                n="arrow-right"
                className="text-[#F4F1E9] transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/marketplace"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-2xl border border-line2 bg-white px-5 py-[13px] text-[15px] font-bold text-primary transition hover:bg-leaf"
            >
              <Icon n="building-store" /> Toko
            </Link>
            <div className="pt-1.5 text-center text-[11.5px] leading-[1.5] text-soft">
              © 2026 LULUKU · Going Green Through Smart Digital Solutions
            </div>
          </div>
        </aside>
      </div>

      {/* Scrollable page content — transformed by ScrollSmoother, so nothing
          position:fixed may live inside these two wrappers. */}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          {/* ============ HERO ============ */}
          <section
            ref={heroRef}
            className="relative overflow-hidden bg-deep text-[#ECF0EA]"
          >
            {/* foto latar hero — jatuh balik ke bg-deep bila file hilang */}
            <div aria-hidden className="absolute inset-0">
              <Photo
                src="/images/hero.jpg"
                alt=""
                sizes="100vw"
                priority
                fallback={null}
              />
              {/* lapis gelap supaya headline & CTA tetap terbaca di atas foto */}
              <div className="absolute inset-0 bg-deep/30" />
              <div className="absolute inset-0 bg-gradient-to-r from-deep/70 via-deep/20 to-transparent" />
            </div>

            {/* one soft glow keeps the dark hero airy and minimal */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-[-160px] h-[560px] w-[900px] max-w-[130vw] -translate-x-1/2 rounded-full bg-primary/25 blur-[150px]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 top-56 h-72 w-72 animate-blob bg-accent/12 blur-[120px]"
            />

            {/* Left-aligned single-column: headline → sub-headline → CTA → visual media */}
            <div className="relative mx-auto flex max-w-[1320px] flex-col items-start px-6 pb-24 pt-[152px] text-left md:pt-[184px]">
              <h1 className="text-[clamp(26px,3.8vw,42px)] font-extrabold leading-[1.14] tracking-[-.02em] text-white [text-shadow:0_2px_24px_rgba(0,0,0,.3)]">
                Bumi Tidak Pernah
                <br />
                Membuang,
                <br />
                <span className="text-accent">
                  Kita Yang Terlalu Banyak
                  <br />
                  Meninggalkan
                </span>
              </h1>

              <p className="mt-5 max-w-[500px] text-[clamp(13px,1.4vw,15px)] leading-[1.7] text-[#C6D0C4]">
                Bersama LULUKU, mari tinggalkan jejak yang lebih baik, bukan
                lebih banyak sampah. Jadwalkan pickup, kumpulkan reward, dan
                jadikan setiap aksi itu berarti.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-start gap-3">
                {/* Tombol utama */}
                <Link
                  href="/dashboard"
                  className="group inline-flex items-center gap-[9px] rounded-full bg-[#E4B028] px-[26px] py-[15px] text-[16px] font-bold text-white shadow-[0_10px_28px_rgba(228,176,40,.4)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(228,176,40,.5)] active:scale-[.97]"
                >
                  <span className="text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]">
                    Mulai Sekarang
                  </span>
                  <Icon
                    n="arrow-right"
                    className="text-white transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>

            {/* soft wave into the light sections */}
            <Wave fill="text-page" />
          </section>

          {/* ============ ABOUT US ============ */}
          <section
            id="tentang"
            className="mx-auto max-w-[1320px] scroll-mt-20 px-6 pb-[60px] pt-[78px]"
          >
            <div className="grid items-center gap-[clamp(44px,5vw,72px)] lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
              {/* — photo: drop the real file into /public/img — */}
              <Reveal>
                {/* Leaf-shaped photo (two opposite corners rounded), with a hairline
                echo of the same shape offset behind it. */}
                <div className="relative">
                  <div
                    aria-hidden
                    className="absolute inset-0 -translate-x-4 translate-y-4 rounded-[96px_20px_96px_20px] border border-line2 md:rounded-[120px_24px_120px_24px]"
                  />
                  <div className="group relative aspect-[4/5] overflow-hidden rounded-[96px_20px_96px_20px] bg-leaf md:rounded-[120px_24px_120px_24px]">
                    <Photo
                      src="/images/about-warga.jpg"
                      alt="Warga Denpasar memilah sampah rumah tangga"
                      sizes="(max-width:1024px) 100vw, 460px"
                      imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                      fallback={<PhotoSlot label="about-warga.jpg" />}
                    />
                  </div>
                </div>
                <div className="mt-9 flex flex-wrap items-baseline gap-x-7 gap-y-2 text-[13px] text-muted"></div>
              </Reveal>

              {/* — story — */}
              <Reveal>
                <Kicker>Tentang LULUKU</Kicker>
                <h2 className={H2}>
                  Bumi tidak pernah meminta banyak. Hanya sedikit lebih banyak
                  kepedulian.
                </h2>
                <p className="mt-5 text-[16.5px] leading-[1.7] text-muted">
                  LULUKU hadir karena kami percaya bahwa perubahan besar dimulai
                  dari kebiasaan kecil dan setiap orang ingin berkontribusi
                  menjaga lingkungan, hanya saja tidak selalu tahu harus memulai
                  dari mana. Sampah yang menumpuk bukan hanya tentang limbah,
                  tetapi juga tentang kesempatan yang terlewat untuk menciptakan
                  perubahan.
                </p>
                <p className="mt-5 text-[16.5px] leading-[1.7] text-muted">
                  Melalui teknologi, kami ingin menjadikan pengelolaan sampah
                  lebih mudah, lebih transparan, dan lebih bermanfaat bagi
                  masyarakat. Karena setiap langkah kecil yang dilakukan bersama
                  akan membawa dampak besar bagi masyarakat sekaligus demi
                  lingkungan yang lebih berkelanjutan.
                </p>
              </Reveal>
            </div>
          </section>

          {/* ============ VISI & MISI ============ */}
          <section
            id="visi-misi"
            className="mx-auto max-w-[1320px] scroll-mt-20 px-6 pb-[76px] pt-[26px]"
          >
            <div className="flex flex-wrap items-end justify-between gap-5">
              <Reveal className="max-w-[620px]">
                <Kicker>Tujuan LULUKU</Kicker>
                <h2 className={H2}>Visi yang jelas, misi yang Berdampak.</h2>
              </Reveal>
            </div>

            {/* — VISI: pernyataan bersanding dengan foto, tanpa background — */}
            <div className="mt-[38px] grid items-center gap-[clamp(30px,4vw,60px)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)]">
              <Reveal>
                <Kicker>Visi</Kicker>
                <p className="mt-6 text-[clamp(21px,2.3vw,28px)] font-extrabold leading-[1.4] tracking-[-.02em] text-deep">
                  Menjadi platform pengelolaan sampah yang menghubungkan
                  masyarakat, teknologi, dan keberlanjutan untuk menciptakan
                  lingkungan yang lebih bersih serta ekonomi sirkular yang
                  memberi manfaat bagi semua.
                </p>
              </Reveal>
              <Reveal>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-[24px] bg-leaf">
                  <Photo
                    src="/images/visi.jpg"
                    alt="Lingkungan Denpasar yang bersih dan hijau"
                    sizes="(max-width:1024px) 100vw, 560px"
                    imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                    fallback={<PhotoSlot label="visi.jpg" />}
                  />
                </div>
              </Reveal>
            </div>

            {/* — MISI — */}
            <div className="mt-[56px]">
              <Reveal className="flex items-center gap-3.5 pb-4">
                <Kicker>Misi</Kicker>
                <span aria-hidden className="h-px flex-1 bg-line" />
              </Reveal>
              <div className="grid gap-x-12 gap-y-7 pt-2 sm:grid-cols-2">
                {misi.map((m, i) => (
                  <Reveal key={m.no} delay={(i % 4) * 80}>
                    {/* -m-4/p-4 menjaga posisi saat diam tetap sama; kartu baru
                        "muncul" (lift + bayangan + bar aksen) ketika di-hover. */}
                    {/* h-[calc(100%+2rem)] = tinggi baris grid + kompensasi -m-4,
                        supaya keempat frame sama tinggi mengikuti teks terpanjang. */}
                    <div className="group relative -m-4 flex h-[calc(100%+2rem)] items-start gap-5 rounded-[18px] p-4 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_20px_50px_rgba(14,61,36,.12)]">
                      <span
                        aria-hidden
                        className="absolute inset-y-5 left-0 w-[3px] origin-top scale-y-0 rounded-full bg-primary transition-transform duration-300 ease-out group-hover:scale-y-100"
                      />
                      <span className="mt-[3px] inline-block origin-top-left text-[12.5px] font-extrabold tracking-[.08em] text-soft transition-all duration-300 group-hover:scale-125 group-hover:text-primary">
                        {m.no}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[16.5px] font-bold tracking-[-.01em] text-deep transition-colors duration-300 group-hover:text-primary">
                          {m.title}
                        </div>
                        <p className="mt-1.5 text-[13.5px] leading-[1.55] text-muted transition-colors duration-300 group-hover:text-[#3E4B54]">
                          {m.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* ============ CLOSED LOOP ============ */}
          <section
            id="cara-kerja"
            className="relative scroll-mt-20 overflow-hidden bg-leaf"
          >
            {/* soft wave: light page dips down into the mint band */}
            <Wave fill="text-page" edge="top" />
            <div className="relative mx-auto max-w-[1320px] px-6 py-[80px]">
              <div className="flex flex-wrap items-end justify-between gap-5">
                <Reveal className="max-w-[620px]">
                  <Kicker>Cara kerja LULUKU</Kicker>
                  <h2 className={H2}>Begini alur setor sampah di LULUKU</h2>
                </Reveal>
              </div>

              {/* Steps sit on one continuous hairline: cells carry their own top
              border and butt together (no gap), so the rule reads unbroken.
              The green fill travels that rule as the active step advances. */}
              <div
                className="mt-12 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5"
                onMouseLeave={() => setStepPaused(false)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null))
                    setStepPaused(false);
                }}
              >
                {loopSteps.map((l, i) => {
                  const reached = i <= step;
                  const current = i === step;
                  return (
                    <Reveal
                      key={l.no}
                      delay={(i % 5) * 80}
                      className="relative border-t border-line2 md:pr-7"
                    >
                      <span
                        aria-hidden
                        className={`absolute -top-px left-0 h-px w-full origin-left bg-primary transition-transform duration-500 ease-out ${reached ? "scale-x-100" : "scale-x-0"}`}
                      />
                      <span
                        aria-hidden
                        className={`absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full border-2 border-leaf transition-all duration-300 ${reached ? "bg-primary" : "bg-line2"} ${current ? "ring-4 ring-primary/15" : ""}`}
                      />
                      <Link
                        href={l.href}
                        aria-current={current ? "step" : undefined}
                        onMouseEnter={() => {
                          setStepPaused(true);
                          setStep(i);
                        }}
                        onFocus={() => {
                          setStepPaused(true);
                          setStep(i);
                        }}
                        className="group block pb-7 pt-6"
                      >
                        <div
                          className={`text-[12.5px] font-extrabold tracking-[.08em] transition-colors duration-300 ${current ? "text-primary" : "text-soft"}`}
                        >
                          {l.no}
                        </div>
                        <div className="mt-2.5 text-[19px] font-extrabold tracking-[-.01em] text-deep transition-colors group-hover:text-primary">
                          {l.title}
                        </div>
                        <p className="mt-1.5 text-[13.5px] leading-[1.55] text-muted">
                          {l.desc}
                        </p>
                        {/* fixed height keeps the row from shifting as it reveals */}
                        <span
                          className={`mt-3 flex h-[22px] items-center gap-1.5 text-[13px] font-bold text-primary transition-opacity duration-300 ${current ? "opacity-100" : "opacity-0"}`}
                        >
                          {l.cta}
                          <Icon
                            n="arrow-narrow-right"
                            className="transition-transform group-hover:translate-x-1"
                          />
                        </span>
                      </Link>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ============ IMPACT / LUKU COIN ============ */}
          <section
            id="dampak"
            className="relative scroll-mt-20 overflow-hidden bg-deep text-[#ECF0EA]"
          >
            {/* soft wave: mint band dips down into the deep section */}
            <Wave fill="text-leaf" edge="top" />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-10 h-72 w-72 animate-blob bg-accent/15 blur-[80px]"
            />
            <div className="relative mx-auto grid max-w-[1320px] grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-center gap-[52px] px-6 py-[84px]">
              <Reveal>
                <Kicker tone="dark">Dampak LULUKU</Kicker>
                <h2 className={`${H2} !text-white`}>
                  Setiap setoranmu memberikan dampak yang nyata.
                </h2>
                <p className="mt-3.5 max-w-[480px] text-[18px] text-[#C2CCBD]">
                  Setiap sampah yang berhasil dikelola melalui LULUKU akan
                  tercatat dalam sistem, menghasilkan poin reward, mengukur
                  kontribusi terhadap lingkungan. Kontribusimu tidak hanya
                  membantu mengurangi limbah, tetapi juga mendukung terciptanya
                  ekonomi sirkular yang berkelanjutan.
                </p>
              </Reveal>

              <Reveal>
                {/* Leaf-shaped photo (two opposite corners rounded), echoing the
                About portrait: a mint hairline of the same shape sits offset
                behind it, and a small caption chip floats on the photo. */}
                <div className="relative">
                  <div
                    aria-hidden
                    className="absolute inset-0 translate-x-4 translate-y-4 rounded-[24px_88px_24px_88px] border border-mint/25"
                  />
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-[24px_88px_24px_88px] border border-mint/20 bg-white/[.06] shadow-[0_30px_70px_rgba(0,0,0,.35)]">
                    <Photo
                      src="/images/dampak.jpg"
                      alt="Warga menyetor sampah dan mengumpulkan Luku Coin"
                      sizes="(max-width:1024px) 100vw, 620px"
                      imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                      fallback={<PhotoSlot label="dampak.jpg" />}
                    />
                  </div>
                </div>
              </Reveal>
            </div>
            {/* soft wave: deep section flows back into the light testimonials */}
            <Wave fill="text-page" />
          </section>

          {/* ============ TESTIMONIALS ============ */}
          <section className="scroll-mt-20 py-[78px]">
            <div className="mx-auto max-w-[1320px] px-6">
              <Reveal className="mx-auto max-w-[640px] text-center">
                <div className="flex justify-center">
                  <Kicker>Kata warga</Kicker>
                </div>
                <h2 className={H2}>
                  Sudah jadi kebiasaan baik keluarga di Bali.
                </h2>
                <p className="mt-3.5 text-[16px] text-muted">
                  Banyak yang sudah membuktikan bagaimana pengaruh LULUKU dalam
                  pengelolan sampah mereka.
                </p>
              </Reveal>
            </div>

            {/* Full-bleed marquee: cards slide off both edges instead of stopping
            at the container. The mask feathers those edges; hover/focus pauses
            it so a quote can actually be read. */}
            <Reveal className="group relative mt-11 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
              <div className="flex w-max animate-marquee group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
                {[0, 1, 2, 3].map((copy) =>
                  testimonials.map((t) => (
                    <div
                      key={`${t.name}-${copy}`}
                      aria-hidden={copy > 0}
                      className="w-[min(86vw,380px)] flex-none pr-[18px]"
                    >
                      <figure className="flex h-full flex-col rounded-[20px] border border-line bg-white p-7">
                        <div
                          role="img"
                          aria-label="Lima dari lima bintang"
                          className="flex items-center gap-1 text-gold"
                        >
                          {[0, 1, 2, 3, 4].map((s) => (
                            <i
                              key={s}
                              aria-hidden
                              className="ti ti-star-filled text-[14px]"
                            />
                          ))}
                        </div>
                        <blockquote className="mt-4 text-[15.5px] leading-[1.65] text-ink">
                          “{t.quote}”
                        </blockquote>
                        <figcaption className="mt-auto flex items-center gap-3 border-t border-divide pt-5">
                          <span className="relative grid h-11 w-11 flex-none place-items-center overflow-hidden rounded-full bg-primary text-[14px] font-extrabold text-white">
                            <Photo
                              src={t.photo}
                              alt={`Foto ${t.name}`}
                              sizes="44px"
                              fallback={t.init}
                            />
                          </span>
                          <div className="min-w-0">
                            <div className="text-[14.5px] font-bold text-deep">
                              {t.name}
                            </div>
                            <div className="text-[12.5px] text-muted">
                              {t.area}
                            </div>
                          </div>
                        </figcaption>
                      </figure>
                    </div>
                  )),
                )}
              </div>
            </Reveal>
          </section>

          {/* ============ GALERI KEGIATAN ============ */}
          <section
            id="galeri"
            className="mx-auto max-w-[1320px] scroll-mt-20 px-6 pb-[78px] pt-2"
          >
            <div className="flex flex-wrap items-end justify-between gap-5">
              <Reveal className="max-w-[620px]">
                <Kicker>Galeri Kegiatan</Kicker>
                <h2 className={H2}>Rutinitas kegiatan tim LULUKU</h2>
              </Reveal>
            </div>

            {/* Photos carry the section: no chrome, and hovering one warms its
            colour, pushes in slightly, and draws the amber rule. */}
            <div className="mt-[38px] grid grid-cols-2 items-start gap-4 lg:grid-cols-4 lg:gap-5">
              {gallery.map((g, i) => (
                <Reveal
                  key={g.title}
                  delay={(i % 4) * 80}
                  className={i % 2 === 1 ? "lg:mt-12" : ""}
                >
                  <figure className="group relative aspect-[4/5] overflow-hidden rounded-[18px] bg-leaf">
                    <Photo
                      src={g.img}
                      alt={g.alt}
                      sizes="(max-width:1024px) 50vw, 300px"
                      imgClassName="saturate-[.82] transition-all duration-700 ease-out group-hover:scale-[1.07] group-hover:saturate-100"
                      fallback={
                        <PhotoSlot
                          label={g.img.slice(g.img.lastIndexOf("/") + 1)}
                        />
                      }
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-[linear-gradient(180deg,transparent_42%,rgba(26,33,36,.82))]"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 p-4 lg:p-5">
                      <span
                        aria-hidden
                        className="block h-[2px] w-0 rounded-full bg-accent transition-all duration-500 ease-out group-hover:w-9"
                      />
                      <div className="mt-2.5 text-[14.5px] font-bold text-white">
                        {g.title}
                      </div>
                      <div className="mt-0.5 text-[12px] text-[#C2CCBD]">
                        {g.meta}
                      </div>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </section>

          {/* ============ MARKETPLACE PROMO ============ */}
          <section
            id="marketplace"
            className="mx-auto max-w-[1320px] scroll-mt-20 px-6 py-[70px]"
          >
            <Reveal className="group relative overflow-hidden rounded-[28px] border border-[#D8DFCE] bg-[#EDF1E4] p-[clamp(28px,4vw,52px)]">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-secondary/10 blur-[60px] transition-opacity duration-500 group-hover:opacity-70"
              />
              <div className="relative grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
                <div>
                  <Kicker>Toko LULUKU</Kicker>
                  <h2 className={H2}>
                    Tukar LUKU koin kamu menjadi barang yang kamu butuhkan.
                  </h2>
                  <p className="mt-3.5 max-w-[520px] text-[16px] leading-[1.6] text-muted">
                    Hiasan dekorasi hingga barang barang yang menunjang
                    kehidupan kamu sehari hari ada di toko LULUKU dan pastinya
                    dari sampah yang sudah di daur ulang!
                  </p>
                  <Link
                    href="/marketplace"
                    className="group/btn relative mt-7 inline-flex items-center gap-2.5 overflow-hidden rounded-2xl bg-primary px-7 py-[15px] text-[16px] font-bold text-[#F4F1E9] shadow-[0_12px_30px_rgba(43,87,72,.28)] transition-transform duration-300 hover:-translate-y-0.5 active:scale-[.97]"
                  >
                    <span className="relative z-10 flex items-center gap-2.5 text-[#F4F1E9] drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                      <Icon
                        n="building-store"
                        className="text-[19px] text-[#F4F1E9]"
                      />
                      Jelajahi Toko
                      <Icon
                        n="arrow-right"
                        className="text-[#F4F1E9] transition-transform group-hover/btn:translate-x-1"
                      />
                    </span>
                  </Link>
                </div>
                {/* Promo card: real products fade in turn; the whole card opens
                the marketplace. Rotation pauses while it is hovered/focused. */}
                <Link
                  href="/marketplace"
                  aria-label="Jelajahi Toko LULUKU"
                  onMouseEnter={() => setPromoPaused(true)}
                  onMouseLeave={() => setPromoPaused(false)}
                  onFocus={() => setPromoPaused(true)}
                  onBlur={() => setPromoPaused(false)}
                  className="group block overflow-hidden rounded-[22px] border border-[#D8DFCE] bg-white shadow-[0_18px_44px_rgba(39,51,56,.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_56px_rgba(39,51,56,.18)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-leaf">
                    {promoProducts.map((p, i) => (
                      <div
                        key={p.name}
                        aria-hidden={i !== promo}
                        className={`absolute inset-0 transition-opacity duration-700 ease-out ${i === promo ? "opacity-100" : "opacity-0"}`}
                      >
                        <Photo
                          src={p.img}
                          alt={p.name}
                          sizes="(max-width:768px) 100vw, 460px"
                          imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                          fallback={<PhotoSlot label={p.name} />}
                        />
                      </div>
                    ))}
                    {/* scrim keeps the caption readable over any photo */}
                    <div
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(180deg,transparent,rgba(26,33,36,.8))]"
                    />
                    <div
                      key={promoProducts[promo].name}
                      className="absolute inset-x-0 bottom-0 flex animate-fade items-end justify-between gap-3 p-5"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-[16px] font-bold text-white">
                          {promoProducts[promo].name}
                        </div>
                        <div className="mt-0.5 truncate text-[12.5px] text-[#C2CCBD]">
                          {promoProducts[promo].partner}
                        </div>
                      </div>
                      <span className="flex-none rounded-full bg-accent-soft px-3 py-1.5 text-[13px] font-extrabold text-deep">
                        {promoProducts[promo].coin} koin
                      </span>
                    </div>
                  </div>
                  {/* which product is showing, and that they rotate */}
                  <div
                    aria-hidden
                    className="flex items-center justify-center gap-1.5 py-3.5"
                  >
                    {promoProducts.map((p, i) => (
                      <span
                        key={p.name}
                        className={`h-1.5 rounded-full transition-all duration-300 ${i === promo ? "w-5 bg-primary" : "w-1.5 bg-line2"}`}
                      />
                    ))}
                  </div>
                </Link>
              </div>
            </Reveal>
          </section>

          {/* ============ EDUKASI ============ */}
          <section
            id="edukasi"
            className="mx-auto max-w-[1320px] scroll-mt-20 px-6 py-[80px]"
          >
            <div className="flex flex-wrap items-end justify-between gap-5">
              <Reveal className="max-w-[620px]">
                <Kicker>LULUKU mengedukasi</Kicker>
                <h2 className={H2}>
                  Ayo mulai memahami sampah kamu dan cara mengolahnya!
                </h2>
              </Reveal>
            </div>

            {/* Pick a lesson on the left, read it on the right. */}
            <div className="mt-[38px] grid items-start gap-[clamp(28px,4vw,56px)] lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
              <div className="flex flex-col">
                {lessons.map((l, i) => {
                  const current = i === lesson;
                  return (
                    <Reveal
                      key={l.title}
                      delay={(i % 3) * 80}
                      className="relative border-b border-line last:border-b-0"
                    >
                      <span
                        aria-hidden
                        className={`absolute inset-y-4 left-0 w-[2px] rounded-full bg-primary transition-opacity duration-300 ${current ? "opacity-100" : "opacity-0"}`}
                      />
                      <button
                        type="button"
                        onClick={() => setLesson(i)}
                        aria-current={current}
                        className="group flex w-full cursor-pointer items-baseline gap-4 py-5 pl-4 text-left"
                      >
                        <span
                          className={`text-[12.5px] font-extrabold tracking-[.08em] transition-colors duration-300 ${current ? "text-primary" : "text-soft"}`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className={`block text-[16.5px] font-bold tracking-[-.01em] transition-colors duration-300 ${current ? "text-primary" : "text-deep group-hover:text-primary"}`}
                          >
                            {l.title}
                          </span>
                          <span className="mt-1 block text-[13.5px] leading-[1.55] text-muted">
                            {l.desc}
                          </span>
                        </span>
                      </button>
                    </Reveal>
                  );
                })}
              </div>

              {/* Detail of the selected lesson, fading in as the pick changes. */}
              <Reveal>
                <div
                  key={lessons[lesson].title}
                  className="animate-fade rounded-[24px] border border-line bg-white p-[clamp(24px,3vw,38px)]"
                >
                  <span className="text-[12px] font-bold uppercase tracking-[.08em] text-soft">
                    {lessons[lesson].tag}
                  </span>
                  <h3 className="mt-2.5 text-[clamp(20px,2vw,24px)] font-extrabold leading-[1.2] tracking-[-.02em] text-deep">
                    {lessons[lesson].title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.7] text-muted">
                    {lessons[lesson].intro}
                  </p>

                  <div className="mt-6 flex flex-col">
                    {lessons[lesson].points.map((p) => (
                      <div key={p.t} className="border-t border-line py-3.5">
                        <div className="text-[14px] font-bold text-deep">
                          {p.t}
                        </div>
                        <div className="mt-0.5 text-[13px] leading-[1.55] text-muted">
                          {p.d}
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="mt-5 border-l-2 border-accent pl-4 text-[13.5px] leading-[1.6] text-muted">
                    <strong className="font-extrabold text-deep">Tips:</strong>{" "}
                    {lessons[lesson].tip}
                  </p>

                  <Link
                    href="/bot"
                    className="group mt-7 inline-flex items-center gap-2.5 rounded-2xl bg-primary px-6 py-[13px] text-[15px] font-bold text-[#F4F1E9] shadow-[0_10px_24px_rgba(43,87,72,.24)] transition duration-300 hover:-translate-y-0.5 hover:bg-deep active:scale-[.97]"
                  >
                    <span className="text-[#F4F1E9] drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                      Tanya Luku Bot
                    </span>
                    <Icon
                      n="arrow-right"
                      className="text-[#F4F1E9] transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ============ CTA ============ */}
          <section className="mx-auto max-w-[1320px] scroll-mt-20 px-6 pb-[82px] pt-2">
            <Reveal className="relative overflow-hidden rounded-[28px] bg-deep p-[clamp(34px,5vw,64px)] text-center">
              {/* foto latar — dipangkas oleh rounded/overflow panel ini */}
              <div aria-hidden className="absolute inset-0">
                <Photo
                  src="/images/cta.jpg"
                  alt=""
                  sizes="(max-width:1320px) 100vw, 1320px"
                  fallback={null}
                />
                {/* headline & paragraf di sini putih semua, jadi foto perlu
                    diredam supaya teksnya tetap terbaca */}
                <div className="absolute inset-0 bg-deep/60" />
              </div>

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
                <h2 className="mx-auto mt-5 max-w-[720px] text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.12] tracking-[-.02em] text-white">
                  Mulai hari ini dari langkah kecil. Karena setiap langkah kecil
                  membawa perubahan besar.
                </h2>
                <p className="mx-auto mt-[18px] max-w-[560px] text-[17px] text-[#C2CCBD]">
                  Bersama LULUKU, pengelolaan sampah kamu menjadi lebih mudah,
                  transparan, dan berguna. Mulailah hari ini dan jadilah bagian
                  dari perubahan menuju lingkungan yang lebih berkelanjutan.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/setor"
                    className="group inline-flex items-center gap-[9px] rounded-2xl bg-accent px-7 py-[15px] text-[16px] font-bold text-accent-ink shadow-[0_10px_28px_rgba(156,176,128,.4)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(156,176,128,.5)] active:scale-[.97]"
                  >
                    <Icon
                      n="scan"
                      className="transition-transform group-hover:rotate-6"
                    />
                    Daftarkan penjemputan
                  </Link>

                  <Link
                    href="/dashboard"
                    className="group inline-flex items-center gap-[9px] rounded-2xl border border-white/20 bg-white/[.08] px-[26px] py-[15px] text-[16px] font-bold text-[#F4F1E9] transition duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/[.16] active:scale-[.97]"
                  >
                    <span className="text-[#F4F1E9] drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                      Coba tanpa akun
                    </span>
                    <Icon
                      n="arrow-right"
                      className="text-[#F4F1E9] transition-transform group-hover:translate-x-1"
                    />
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
            <Reveal className="text-center">
              <div className="flex justify-center">
                <Kicker>Kenal Lebih LULUKU</Kicker>
              </div>
              <h2 className={H2}>
                Masih ada yang Membuat kamu bingung? Ini jawabannya.
              </h2>
            </Reveal>
            <div className="mt-9 flex flex-col gap-3">
              {faqData.map((f, i) => {
                const open = faqOpen === i;
                return (
                  <div
                    key={f.q}
                    className={`overflow-hidden rounded-[18px] border bg-white transition-colors ${open ? "border-secondary shadow-[0_12px_32px_rgba(39,51,56,.08)]" : "border-line"}`}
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
                        <Icon n="plus" />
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
                Tanya Luku Bot AI{" "}
                <Icon n="arrow-right" className="text-[13px]" />
              </Link>
            </div>
          </section>

          {/* ============ FOOTER ============ */}
          <footer className="bg-[#1C2529] text-[#C2CCBD]">
            {/* soft wave: light page dips down into the footer */}
            <Wave fill="text-page" edge="top" />
            <div className="mx-auto grid max-w-[1320px] grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-10 px-6 pb-10 pt-14">
              <div className="max-w-[280px]">
                <div className="flex items-center gap-[9px]">
                  <Image
                    src="/images/logo/logoluluku.svg"
                    alt="Logo LULUKU"
                    width={32}
                    height={32}
                    className="h-8 w-8 flex-none rounded-[10px] object-cover"
                  />
                  <span className="text-[19px] font-extrabold tracking-[-.02em] text-white">
                    LULUKU
                  </span>
                </div>
                <p className="mt-4 text-[13.5px] leading-[1.6] text-[#99A496]">
                  Solusi digital pengangkutan sampah &amp; pusat informasi
                  mengenai sampah rumah kamu.
                </p>
              </div>
              {footerCols.map((c) => (
                <div key={c.title}>
                  <div className="text-[13px] font-bold uppercase tracking-[.06em] text-[#ECF0EA]">
                    {c.title}
                  </div>
                  <div className="mt-4 flex flex-col gap-2.5">
                    {c.items.map((it) => (
                      <a
                        key={it}
                        href="#beranda"
                        onClick={(e) => scrollToHash(e, "#beranda")}
                        className="text-[14px] text-[#99A496] hover:text-mint"
                      >
                        {it}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
              <div>
                <div className="text-[13px] font-bold uppercase tracking-[.06em] text-[#ECF0EA]">
                  Kontak
                </div>
                <div className="mt-4 flex flex-col gap-2.5">
                  <a
                    href={`mailto:${footerContact.email}`}
                    className="flex items-center gap-2.5 text-[14px] text-[#99A496] hover:text-mint"
                  >
                    <Icon n="mail" className="text-[17px] text-secondary" />
                    {footerContact.email}
                  </a>
                  <a
                    href={footerContact.phoneHref}
                    className="flex items-center gap-2.5 text-[14px] text-[#99A496] hover:text-mint"
                  >
                    <Icon n="phone" className="text-[17px] text-secondary" />
                    {footerContact.phone}
                  </a>
                  <span className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#99A496]">
                    <Icon
                      n="map-pin"
                      className="mt-[2px] text-[17px] text-secondary"
                    />
                    {footerContact.address}
                  </span>
                </div>
                <div className="mt-5 flex gap-2.5">
                  {footerContact.socials.map((s) => (
                    <a
                      key={s.label}
                      href="#beranda"
                      onClick={(e) => scrollToHash(e, "#beranda")}
                      aria-label={s.label}
                      title={s.label}
                      className="grid h-9 w-9 place-items-center rounded-[10px] bg-white/[.06] text-[18px] text-[#C2CCBD] transition hover:-translate-y-0.5 hover:bg-secondary hover:text-[#1C2529]"
                    >
                      <Icon n={s.icon} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="border-t border-white/10">
              <div className="mx-auto flex max-w-[1320px] flex-wrap justify-between justify-center gap-3 px-6 py-5 text-[12.5px] text-white">
                <span>© 2026 LULUKU</span>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
