# Rencana desain Studia: stabilo di atas kertas

26 Des 2026. Berlaku untuk seluruh aplikasi: halaman utama, pelajaran, latihan, rapor, dan logo. Menggantikan rancangan gedung malam dan lembar jawaban, yang ditolak karena terasa aneh dan tidak nyaman dipakai belajar.

## Pemetaan website belajar

Dilihat langsung di browser pada 26 Des 2026.

| Situs | Yang diambil |
|---|---|
| Brilliant | Satu gambar bagus untuk tiap topik, antarmuka lain tenang |
| Exercism | Pencarian di atas, pelajaran dalam baris besar dua kolom |
| Coursera | Pencarian di kepala halaman, tombol lanjut belajar |
| Codecademy | Kartu katalog berisi keterangan nyata |
| freeCodeCamp | Baris besar yang polos dan mudah dipindai |
| MDN | Daftar bab di kiri, bacaan di tengah, isi bab di kanan |
| The Odin Project | Satu pelajaran adalah satu daftar bab yang rapi |
| roadmap.sh | Banyak topik muat karena ditulis sebagai kisi teks pendek |
| Seneca | Tugas berikutnya tampil lebih dulu, lalu daftar pelajaran |
| Duolingo | Satu pesan, satu aksi |

Dicoding dan Ruangguru jadi contoh yang dihindari: halaman pemasaran yang padat, serta pop-up dan promosi sebelum orang bisa belajar.

Khan Academy dan Quizlet tidak bisa dibuka saat pemetaan, jadi tidak dinilai.

Yang selalu ada di situs belajar yang nyaman:

1. Langkah berikutnya langsung terlihat.
2. Jalurnya berurutan, dengan tanda sudah atau belum dan perkiraan waktu.
3. Permukaan baca tenang: huruf sekitar 18 px, 65 sampai 70 karakter per baris.
4. Satu soal per layar, pilihan besar, penjelasan muncul saat itu juga.
5. Daftar pelajaran bisa dipindai dan dicari.
6. Tidak ada yang menghalangi sebelum mulai belajar.

## Masalah tampilan sebelumnya

- Halaman utama gelap dan padat, dengan 111 gambar garis kecil yang bersaing.
- Isi dipotong menjadi banyak kotak bergaris.
- Latihan esai menumpuk semua soal di satu halaman setinggi 16.443 px, isian 10.304 px.
- Tidak ada tombol untuk melanjutkan belajar yang kemarin.

## Gagasan

Bahannya **stabilo di atas kertas putih**. Stabilo dipakai semua mahasiswa, dari jurusan mana pun, dan gerakannya punya arti: bagian ini sudah kupahami.

| Tempat | Arti sapuan |
|---|---|
| Daftar bab | Bab yang sudah selesai |
| Soal | Jawaban yang benar |
| Contoh di sampul pelajaran | Bagian yang harus diperhatikan |
| Nama pelajaran di sisi kiri | Warna pelajaran yang sedang dibuka |
| Logo | Huruf pertama dari nama |

Sapuan tidak dipakai untuk menghias judul atau tombol. Kalau semuanya distabilo, tidak ada yang penting.

Tiap pelajaran punya warna sendiri, dan sampulnya potongan isi yang nyata: kode dengan Data Clumps, tabel uji nilai batas, pipeline yang berhenti di tahap pemindaian.

## Token

| Nama | Hex | Peran |
|---|---|---|
| Tinta | `#17223B` | Teks, tombol di atas warna pelajaran, footer |
| Pena biru | `#2347C5` | Tombol utama dan tautan |
| Stabilo | `#FFE04A` | Clean Code, jawaban benar, logo |
| Stabilo hijau | `#9BE8AE` | SQA |
| Stabilo biru | `#93D2FF` | DevOps |
| Kertas | `#F2F5FA` | Pita latar, daftar isi |
| Bata | `#B3263F` | Jawaban yang keliru, hapus |

Huruf: **Atkinson Hyperlegible Next** untuk semua teks, **Atkinson Hyperlegible Mono** hanya untuk kode. Huruf ini dirancang agar karakter yang mirip mudah dibedakan, cocok untuk bacaan panjang dan soal kode.

## Susunan

```
[ putih ]    Mau belajar apa hari ini?
             pelajaran terakhir (besar)   | pelajaran kedua
             Lanjut bab n, Latihan 10     | pelajaran ketiga
[ kertas ]   Semua pelajaran: bidang, lalu kolom semester 1 sampai 8
[ putih ]    Satu soal sungguhan yang bisa dijawab
[ kertas ]   Rencana tujuh hari sebelum ujian
[ putih ]    Kenapa setiap bab punya soal, dari penelitian
[ tinta ]    Ajakan, kolom tautan, SCRIPTA
```

Di dalam pelajaran: daftar bab dan latihan di kiri, isi di tengah, isi bab di kanan. Di ponsel keduanya dilipat. Akhir bab punya satu tombol, "Selesai, lanjut ke bab n".

## Kritik sebelum dan saat membangun

1. **Kartu berwarna bisa jadi tiga kotak kembar.** Pelajaran yang terakhir dibuka dibuat dua kali lebih tinggi, dan tiap sampul memuat contoh yang berbeda bentuk.
2. **Warna penuh melelahkan saat membaca.** Halaman bab putih, warnanya hanya di nama pelajaran, garis kemajuan, dan kotak akhir bab.
3. **Seratus lebih pelajaran bisa jadi dinding teks.** Dibagi per bidang dan semester, satu warna untuk satu kelompok. Di ponsel hanya satu semester yang tampil.
4. **Penanda kemajuan berupa kotak kosong terlihat seperti huruf yang gagal dimuat.** Diganti batang beruas, satu ruas satu bab.
5. **Stabilo hijau di tabel hijau tidak menunjukkan apa pun.** Kesalahan di sampul memakai stabilo merah muda.

## Aturan layar pertama

Pada 1440 x 900 dan 390 x 844, bab pertama atau bab lanjutan bisa dibuka tanpa menggulir, dan tidak ada pop-up otomatis. Daftar lengkap pelajaran ada di [08_RENCANA_KURIKULUM.md](08_RENCANA_KURIKULUM.md).

## Gambar bab dan halaman dalam

Halaman dalam dulu hanya berisi daftar judul. Sekarang tiap bab dan tiap jenis latihan punya gambar yang menjelaskan idenya:

- Bloaters: satu method yang jauh lebih panjang dari tetangganya. Couplers: dua class dengan kabel yang saling silang. White, grey, dan black box: tiga lembar yang makin tertutup.
- Bahannya sama di semua gambar (`src/components/gambar/dasar.tsx`): kertas putih, garis tinta, satu warna pelajaran untuk bagian penting, merah muda untuk bagian bermasalah.
- Gambar yang sama dipakai lagi di kepala bab dan di rencana tujuh hari, supaya bab mudah dikenali.
- Bab yang dibaca berikutnya tampil besar beserta isinya. Bab yang selesai berlatar warna penuh.
- Penguasaan ditulis sebagai kotak: satu kotak satu soal, terisi bila benar dan merah muda bila masih salah.
- Setiap bab yang punya topik di bank soal ditutup dengan tiga soal cek paham.

Bab baru: tambahkan `ringkas` dan `topik` di `content/<slug>/bab.json`, lalu gambarnya di `gambar/bab.tsx`. Tanpa gambar, bab memakai lembar catatan.
