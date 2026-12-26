<div align="center">

<img src="docs/logo.png" alt="Logo Studia" width="88" />

# Studia

**Ringkas materinya, tajam ujinya.**

Tempat belajar mata kuliah: baca satu bab, lalu uji dirimu dengan soalnya.<br />
Proyek [SCRIPTA Team](https://scripta.web.id).

[**Buka Studia → studia.scripta.web.id**](https://studia.scripta.web.id)

![React](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06b6d4?logo=tailwindcss&logoColor=white)
![Tests](https://img.shields.io/badge/tests-57%20passing-2c9a55)

</div>

![Studia di web dan di ponsel](docs/readme/hero.jpg)

| | |
|---|---|
| **Masalah** | Bahan ujian tersebar di slide, PDF, dan grup chat; latihan soal tidak berjenjang dan tidak ada cara menguji diri seperti ujian sungguhan. |
| **Untuk siapa** | Mahasiswa yang menyiapkan ujian mata kuliah, mulai dari Clean Code, SQA, dan DevOps. |
| **Yang kami bawakan** | Satu perpustakaan per mata kuliah: baca, latih, uji, lalu lihat rapornya. Tanpa akun. |
| **Teknologi** | React 19, TypeScript, Vite, Tailwind CSS 4, zod, Vitest, situs statis. |

## Masalah yang dihadapi

1. **Materi tersebar.** Slide, catatan, dan contoh kode ada di banyak tempat, jadi waktu belajar habis untuk mencari, bukan memahami.
2. **Latihan tidak berjenjang.** Kumpulan soal biasanya acak: tidak bisa dipilih per topik atau tingkat kesulitan, dan tidak tahu mana yang sudah dikuasai.
3. **Soal esai tidak punya patokan.** Mahasiswa menulis jawaban tanpa tahu jawaban yang baik itu seperti apa.
4. **Tidak ada gladi ujian.** Latihan jarang memakai batas waktu dan komposisi soal seperti ujian sungguhan.
5. **Aplikasi belajar minta akun.** Banyak alat kuis mengharuskan daftar dan menyimpan data di server, padahal yang dibutuhkan hanya belajar seminggu sebelum ujian.

## Untuk siapa

Mahasiswa yang sedang menyiapkan ujian dan butuh satu tempat yang rapi: membaca, berlatih, menguji diri, dan melihat kemajuan. Dipakai di laptop saat belajar serius dan di ponsel untuk kartu kilat di perjalanan.

## Yang kami bawakan

| Masalah | Jawaban di Studia |
|---|---|
| Materi tersebar | **Materi per bab** dalam Markdown, dengan contoh kode dan diagram Mermaid |
| Latihan tidak berjenjang | **Pilihan ganda bertingkat** dengan filter topik dan tingkat kesulitan, plus isian, ngoding, refactoring, dan class diagram |
| Esai tanpa patokan | **Esai dengan kunci tersembunyi dan rubrik** untuk penilaian diri |
| Tidak ada gladi ujian | **Simulasi ujian bertimer** dengan riwayat nilai |
| Istilah sulit diingat | **Kamus, kartu kilat, dan kuis tebak** yang dibuat otomatis dari daftar istilah |
| Harus punya akun | **Statis dan privat**: progres di perangkat sendiri, ekspor dan impor JSON untuk pindah perangkat |

## Isi perpustakaan

| Mata kuliah | Materi | Latihan |
|---|---|---|
| **Clean Code** | 9 bab, 5 kasus, kamus 22 istilah | 272 soal: pilihan ganda, isian, ngoding, refactoring, class diagram, plus simulasi ujian |
| **SQA** (Software Quality Assurance) | 6 bab, kamus 43 istilah | 307 soal: 200 pilihan ganda bertingkat, 57 isian, 50 esai dengan rubrik |
| **DevOps** (DevSecOps berbasis Docker) | 17 bab, kamus 55 istilah | 240 soal: 170 pilihan ganda bertingkat, 51 isian, 19 esai dengan rubrik |

Total 819 soal dan 32 bab.

Halaman utama juga memuat silabus untuk 111 pelajaran lain: Informatika semester 1 sampai 8, peminatan IT, desain grafis, UI/UX, agile dan proyek, analitik data, pemasaran digital, dan soft skill. Pelajaran itu belum punya materi dan soal, dan halamannya menyebutkan itu. Daftar lengkapnya ada di [`docs/08_RENCANA_KURIKULUM.md`](docs/08_RENCANA_KURIKULUM.md).

## Tampilan

### Web

<table>
  <tr>
    <td width="50%"><img src="docs/readme/web-mata-kuliah.jpg" alt="Halaman mata kuliah SQA" /></td>
    <td width="50%"><img src="docs/readme/web-pilihan-ganda.jpg" alt="Latihan pilihan ganda" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Halaman mata kuliah: daftar bab yang urut dan semua latihannya</sub></td>
    <td align="center"><sub>Pilihan ganda: satu soal per layar, pembahasannya langsung muncul</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/readme/web-esai.jpg" alt="Latihan esai dengan rubrik" /></td>
    <td width="50%"><img src="docs/readme/web-kamus.jpg" alt="Kamus istilah Clean Code" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Esai dengan kunci tersembunyi dan rubrik</sub></td>
    <td align="center"><sub>Kamus istilah dengan kategori</sub></td>
  </tr>
</table>

### Ponsel

<table>
  <tr>
    <td width="25%"><img src="docs/readme/mobile-mata-kuliah.png" alt="Halaman mata kuliah di ponsel" /></td>
    <td width="25%"><img src="docs/readme/mobile-pilihan-ganda.png" alt="Pilihan ganda di ponsel" /></td>
    <td width="25%"><img src="docs/readme/mobile-esai.png" alt="Esai di ponsel" /></td>
    <td width="25%"><img src="docs/readme/mobile-kamus.png" alt="Kamus di ponsel" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Mata kuliah</sub></td>
    <td align="center"><sub>Pilihan ganda</sub></td>
    <td align="center"><sub>Esai</sub></td>
    <td align="center"><sub>Kamus</sub></td>
  </tr>
</table>

## Teknologi

| Lapisan | Pilihan | Alasan |
|---|---|---|
| Aplikasi | React 19, TypeScript strict, React Router | Rute path asli yang bisa dibagikan, seperti `/sqa/latihan/esai` |
| Build | Vite | Situs statis yang cepat, cukup disajikan Caddy |
| Gaya | Tailwind CSS 4, Atkinson Hyperlegible Next dan Mono | Huruf yang karakternya mudah dibedakan, dipaketkan lewat `@fontsource` |
| Konten | Markdown dan JSON per mata kuliah, divalidasi zod saat build | Soal rusak (kunci salah, id ganda) gagal di build, bukan di depan mahasiswa |
| Render | marked, DOMPurify, Mermaid (dimuat saat dibutuhkan) | Halaman pertama ringan |
| Penyimpanan | localStorage, ekspor dan impor JSON | Tanpa akun dan tanpa server |
| Uji | Vitest, Testing Library | 57 uji |

## Menjalankan

```bash
npm ci
npm run dev        # http://localhost:5173
npm test           # Vitest
npm run build      # hasil di dist/
```

`dev`, `build`, dan `test` menjalankan `npm run content` lebih dulu. Skrip itu memvalidasi `content/` dengan zod dan menulis `src/content/generated/` (tidak masuk git). Build gagal dengan pesan jelas bila ada id ganda, indeks jawaban di luar jangkauan, berkas rujukan hilang, atau kode kosong.

Isi mata kuliah (`content/clean-code`, `content/devops`, `content/sqa`) disusun dari bahan kuliah dan tidak disertakan di repo publik ini. Repo ini memuat kode, silabus, desain, dan dokumen. Untuk mencoba, buat isi sendiri dengan `npm run pelajaran -- <slug>`.

## Struktur

| Lokasi | Isi |
|---|---|
| `content/<slug>/` | Sumber konten satu mata kuliah: `materi/*.md`, `bab.json`, `pg.json`, `isian.json`, `esai.json`, `kamus.json`, `kasus/`, `rencana.json`, `ujian.json`, dan seterusnya |
| `scripts/` | Pemuat dan validator konten, penghitung statistik |
| `src/content/` | Skema zod, registry mata kuliah (`subjects.ts`), silabus (`kurikulum/`), pemuat lazy |
| `src/components/home/` | Bagian halaman utama: pilihan pelajaran, peta semester, soal coba, rencana minggu ujian |
| `src/progress/` | Penyimpanan progres, migrasi dari situs lama, ekspor dan impor |
| `src/components/gambar/` | Gambar tiap bab dan tiap jenis latihan, SVG dari satu set bahan yang sama |
| `src/features/` | Latihan, kartu, kuis, ujian, playground diagram |
| `src/pages/`, `src/subject/` | Landing, rapor, tentang, dan kerangka mata kuliah |
| `docs/` | Konsep, [rencana desain](docs/07_DESAIN_LANDING.md), [logo](docs/brand/README.md), dan panduan deploy |

## Menambah mata kuliah

1. `npm run pelajaran -- <slug>` membuat kerangka `content/<slug>/` dari silabusnya. Berkas yang sudah ada tidak ditimpa.
2. Tambahkan satu entri di `src/content/subjects.ts` (slug, judul, singkatan, tagline, `color`, `status`, dan daftar `features`).
3. Beri `siap: "<slug>"` pada pelajaran itu di `src/content/kurikulum/`.
4. Jalankan `npm test`. Pelajarannya muncul di halaman utama, dan jumlah soal dihitung otomatis dari folder.

Inti aplikasi tidak menyebut nama mata kuliah mana pun; hanya `subjects.ts`, `kurikulum/`, dan `content/` yang tahu.

## Penyimpanan di browser

- `studia:progress:v1` (localStorage): progres semua mata kuliah, dipecah per slug.
- `cc_belajar_v1`: kunci situs lama, dibaca sekali untuk migrasi.

## Deploy

Lihat [`docs/05_DEPLOY_VPS.md`](docs/05_DEPLOY_VPS.md). Hasil `dist/` berupa berkas statis; server perlu fallback ke `index.html` karena rute memakai path asli.

## Dibuat oleh

<a href="https://scripta.web.id"><img src="docs/readme/scripta-logo.png" alt="SCRIPTA Team" width="44" align="left" /></a>

Studia adalah proyek **SCRIPTA Team**. Punya mata kuliah yang mau dimasukkan, atau butuh website dan tools untuk kampus, organisasi, atau bisnis?<br />
[scripta.web.id](https://scripta.web.id) · works.scripta@gmail.com

## Lisensi

[MIT](LICENSE).
