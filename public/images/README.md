# Gambar LULUKU

Taruh file foto di sini sesuai nama & path di bawah. Selama file belum ada,
UI otomatis menampilkan **placeholder ber-brand** (bukan gambar rusak) — begitu
file dimasukkan dengan nama yang sama, foto langsung tampil tanpa ubah kode.

Semua gambar di-host lokal (offline-safe). Format disarankan: **JPG/WebP**,
terkompres < 300 KB. Foto lanskap penuh sebaiknya < 500 KB.

## Landing page

| File                   | Dipakai di                        | Rasio / ukuran ideal    |
| ---------------------- | --------------------------------- | ----------------------- |
| `hero.jpg` ¹           | Latar hero (atas)                 | 16:9, ~1920×1080, gelap |
| `about-warga.jpg`      | Foto utama section "Tentang Kami" | 4:5 potret, ~800×1000   |
| `visi.jpg`             | Latar panel "Visi" (di balik scrim gelap) | lanskap, ~1200×800 |
| `kegiatan-pilah.jpg`   | Galeri "Dari lapangan" — foto 1   | 4:5 potret, ~700×875    |
| `kegiatan-angkut.jpg`  | Galeri "Dari lapangan" — foto 2   | 4:5 potret, ~700×875    |
| `kegiatan-timbang.jpg` | Galeri "Dari lapangan" — foto 3   | 4:5 potret, ~700×875    |
| `kegiatan-olah.jpg`    | Galeri "Dari lapangan" — foto 4   | 4:5 potret, ~700×875    |

¹ `hero.jpg` dibaca dari **`public/img/hero.jpg`** (folder `img`, bukan
`images`) — file lamanya memang ada di sana. Sisanya dari `public/images/`.

> **`about-warga.jpg`** dipotong dengan mask berbentuk daun (dua sudut
> membulat besar), jadi pilih foto dengan subjek di tengah dan beri ruang di
> keempat sudut. **`visi.jpg`** tampil 25% di balik scrim hijau gelap — pilih
> foto berbentuk jelas, bukan yang penuh detail halus.
>
> Foto **galeri kegiatan** punya scrim gelap di bagian bawah untuk judul —
> hindari foto yang bagian bawahnya justru jadi subjek utama. Judul & lokasi
> tiap foto diatur di array `gallery` dalam `src/app/landing.tsx`.
>
> Section **Marketplace** di landing tidak lagi punya slot foto sendiri: kartunya
> memutar foto produk dari tabel di bawah (lima produk pertama).

## Marketplace (kartu + detail)

Path: `public/images/produk/…` — rasio ~1:1 atau 4:3, ~600×600.

| File                          | Produk                  |
| ----------------------------- | ----------------------- |
| `produk/tas-anyaman.jpg`      | Tas Anyaman Plastik     |
| `produk/pupuk-kompos.jpg`     | Pupuk Kompos 5 kg       |
| `produk/ecobrick-pot.jpg`     | Ecobrick Pot Set        |
| `produk/dompet-kanvas.jpg`    | Dompet Kanvas Daur      |
| `produk/tumbler-kaca.jpg`     | Tumbler Kaca Reuse      |
| `produk/paving-blok.jpg`      | Paving Blok Ecoblock    |
| `produk/tote-bag.jpg`         | Tote Bag Spanduk Bekas  |
| `produk/sabun-jelantah.jpg`   | Sabun Minyak Jelantah   |
| `produk/kursi-palet.jpg`      | Kursi Palet Daur        |

## Dashboard (app)

| File                          | Dipakai di                 | Rasio / ukuran ideal   |
| ----------------------------- | -------------------------- | ---------------------- |
| `dashboard-level.jpg`         | Latar kartu level/koin     | ~3:1 lebar, ~1200×420  |

> Untuk mengganti produk/menambah slot, edit `src/lib/data.ts` (field `img`).
> Slot foto landing/dashboard ada di `src/app/landing.tsx` &
> `src/app/(app)/dashboard/dashboard.tsx` lewat komponen `<Photo>`.
