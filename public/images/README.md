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

## Direktori — lokasi (app)

Path: `public/images/lokasi/…` — rasio 16:9, 1200×675, < 300 KB. Dipakai sebagai
banner kartu **dan** header modal detail di `/direktori`; sumbernya field `img`
pada `LOCS` di `src/lib/data.ts`. Nama file = slug nama lokasi.

| File                                 | Lokasi                              |
| ------------------------------------ | ----------------------------------- |
| `lokasi/bsi-bali-bersih.jpg`         | Bank Sampah Induk (BSI) Bali Bersih |
| `lokasi/bank-sampah-sedhana-arsa.jpg`| Bank Sampah Sedhana Arsa            |
| `lokasi/bank-sampah-prema-bali-lestari.jpg` | Bank Sampah Prema Bali Lestari |
| `lokasi/bank-sampah-vijasukma.jpg`   | Bank Sampah Vijasukma               |
| `lokasi/bank-sampah-abukasa.jpg`     | Bank Sampah Abukasa                 |
| `lokasi/bank-sampah-tegeh-sari-lestari.jpg` | Bank Sampah Tegeh Sari Lestari |
| `lokasi/tpst-kesiman-kertalangu.jpg` | TPST Kesiman Kertalangu             |
| `lokasi/tps3r-ubung-kaja.jpg`        | TPS3R Ubung Kaja                    |
| `lokasi/tps3r-sanur-kauh.jpg`        | TPS3R Sanur Kauh                    |
| `lokasi/tps3r-pemogan.jpg`           | TPS3R Pemogan                       |
| `lokasi/tpst-padangsambian-kaja.jpg` | TPST Padangsambian Kaja             |
| `lokasi/tps3r-pemecutan-kaja.jpg`    | TPS3R Pemecutan Kaja                |
| `lokasi/tps-pedungan.jpg`            | TPS Pedungan                        |
| `lokasi/tps-sanur.jpg`               | TPS Sanur                           |
| `lokasi/tps-ubung.jpg`               | TPS Ubung                           |
| `lokasi/jasa-angkut-sampah-denpasar.jpg` | Jasa Angkut Sampah Denpasar     |
| `lokasi/ud-prasistha.jpg`            | UD Prasistha                        |
| `lokasi/reresik-bali.jpg`            | Reresik Bali                        |
| `lokasi/jasa-buang-puing-bali.jpg`   | Jasa Buang Puing Bali               |

> Foto-foto ini **fotografi asli berlisensi terbuka** (Wikimedia Commons &
> Flickr — CC BY / CC BY-SA / PDM), **bukan** foto dari alamat persis tiap
> mitra: foto Google Maps/pemberitaan fasilitas tersebut berhak cipta. Yang
> dipilih menggambarkan jenis fasilitas yang sama (mayoritas dari Indonesia).
> **Atribusi wajib ada di `lokasi/CREDITS.md` — jangan dihapus.** Kalau nanti
> dapat foto resmi dari mitra, timpa file dengan nama sama; UI langsung ikut.
>
> Kartu memotong banner ke ±2,9:1 lewat `object-cover`, jadi taruh subjek di
> tengah frame.

## Dashboard (app)

| File                          | Dipakai di                 | Rasio / ukuran ideal   |
| ----------------------------- | -------------------------- | ---------------------- |
| `dashboard-level.jpg`         | Latar kartu level/koin     | ~3:1 lebar, ~1200×420  |

> Untuk mengganti produk/menambah slot, edit `src/lib/data.ts` (field `img`).
> Slot foto landing/dashboard ada di `src/app/landing.tsx` &
> `src/app/(app)/dashboard/dashboard.tsx` lewat komponen `<Photo>`.
