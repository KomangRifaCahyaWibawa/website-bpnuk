# Foto History — Panduan Panitia

Folder ini menyimpan foto asli untuk carousel **Sejarah (History)** di halaman utama.
Selama foto belum tersedia, slide memakai ilustrasi SVG bawaan sebagai placeholder.

## 1. Menyiapkan file foto

- Format: `.jpg`, `.webp`, atau `.png` (`.webp` paling ringan).
- Rasio: **4:3** (contoh 1600 × 1200 px). Carousel memakai `aspect-[4/3]`, jadi foto
  dengan rasio lain akan terpotong di sisi tepi (`object-cover`).
- Ukuran disarankan: lebar 1200–1600 px, di bawah 400 KB per foto.
- Nama file: huruf kecil, tanpa spasi. Contoh:
  - `2001-festival-1.jpg`
  - `2001-festival-2.jpg`
  - `2001-festival-3.jpg`

Simpan file langsung di folder ini (`public/images/history/`). Setelah build,
folder ini disajikan di `/images/history/...`.

## 2. Mengganti slide di data

Buka `src/data/history.js`. Setiap chapter punya array `slides` berisi 3 item.
Ubah satu item dari `type: 'svg'` menjadi `type: 'image'`:

```js
{
  type: 'image',
  src: '/images/history/2001-festival-1.jpg',
  alt: 'Suasana Festival Rantau pertama tahun 2001',
  caption: '300 peserta berkumpul di London Utara', // opsional
}
```

Keterangan:

| Properti  | Wajib | Fungsi                                                        |
| --------- | ----- | ------------------------------------------------------------- |
| `type`    | ya    | `'image'` untuk foto, `'svg'` untuk ilustrasi bawaan.         |
| `src`     | ya    | Path dari folder `public`, diawali `/images/history/`.         |
| `alt`     | ya    | Deskripsi singkat foto untuk pembaca layar.                   |
| `caption` | tidak | Teks kecil di bawah carousel. Default: catatan chapter.       |

Slide SVG tidak perlu diubah. Properti `focus` (`'full'`, `'left'`, `'center'`,
`'right'`) hanya mengatur potongan ilustrasi placeholder.

## 3. Hal yang perlu dijaga

- Tetap **3 slide per chapter** agar ritme carousel konsisten.
- Jangan mengubah `year`, `title`, `description`, atau `note` kecuali memang
  ada pembaruan konten dari panitia.
- Setelah mengganti foto, jalankan `npm run build` untuk memastikan tidak ada
  error, lalu cek tampilan di layar HP (foto tidak terpotong aneh).
- Jangan hapus ilustrasi SVG; ilustrasi itu menjadi cadangan jika foto belum siap.
