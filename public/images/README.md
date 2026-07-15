# Gambar LULUKU

Taruh file foto di sini sesuai nama & path di bawah. Selama file belum ada,
UI otomatis menampilkan **placeholder ber-brand** (bukan gambar rusak) — begitu
file dimasukkan dengan nama yang sama, foto langsung tampil tanpa ubah kode.

Semua gambar di-host lokal (offline-safe). Format disarankan: **JPG/WebP**,
terkompres < 300 KB. Foto lanskap penuh sebaiknya < 500 KB.

## Landing page

| File                              | Dipakai di            | Rasio / ukuran ideal      |
| --------------------------------- | --------------------- | ------------------------- |
| `hero.jpg`                        | Latar hero (atas)     | 16:9, ~1920×1080, gelap   |
| `marketplace-promo.jpg`           | Section marketplace   | 4:3, ~920×690             |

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
