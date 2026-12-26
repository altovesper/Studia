import { pelajaran as p, type Bidang } from "./types.ts";

export const bidangLain: Bidang[] = [
  {
    slug: "desain-grafis", judul: "Desain Grafis", ringkas: "Dari garis dan huruf sampai identitas merek.", jenjang: "Tahap",
    rumpun: { desain: { judul: "Desain grafis", warna: "#ffccd8" } },
    tahap: [
      { judul: "Dasar", pelajaran: [
        p("nirmana", "Nirmana dan Bentuk", 3, "desain", "Menyusun titik, garis, dan bidang sampai terasa seimbang.", "Titik, garis, bidang; Irama dan keseimbangan; Kontras; Gestalt; Bentuk dua dan tiga dimensi"),
        p("teori-warna", "Teori Warna", 3, "desain", "Memilih warna dengan alasan, bukan perasaan saja.", "Roda warna; Rona, terang, dan kejenuhan; Harmoni; Kontras dan keterbacaan; Warna cetak dan layar"),
        p("tipografi", "Tipografi", 3, "desain", "Memilih dan menyusun huruf supaya enak dibaca.", "Anatomi huruf; Klasifikasi huruf; Jarak huruf dan baris; Hierarki; Memasangkan huruf; Keterbacaan"),
        p("gambar-dasar", "Gambar Dasar", 3, "desain", "Melatih mata dan tangan sebelum membuka aplikasi.", "Sketsa; Proporsi; Perspektif; Gelap terang; Menggambar benda dan tubuh"),
      ] },
      { judul: "Menengah", pelajaran: [
        p("tata-letak", "Tata Letak dan Grid", 3, "desain", "Menyusun halaman yang mengarahkan mata pembaca.", "Grid; Ruang kosong; Hierarki visual; Poster; Halaman majalah dan buku", { dasar: "tipografi" }),
        p("ilustrasi-digital", "Ilustrasi Digital", 3, "desain", "Menggambar dengan vektor dan piksel.", "Vektor dan bitmap; Sketsa ke digital; Kurva; Pewarnaan; Gaya ilustrasi", { dasar: "gambar-dasar" }),
        p("fotografi", "Fotografi", 3, "desain", "Mengatur cahaya dan bingkai untuk bahan desain.", "Segitiga eksposur; Komposisi; Cahaya; Foto produk; Penyuntingan foto"),
        p("copywriting", "Copywriting Kreatif", 3, "desain", "Kata yang bekerja bersama gambar.", "Mengenal pembaca; Judul; Naskah iklan; Nada bicara; Ajakan bertindak"),
      ] },
      { judul: "Lanjut", pelajaran: [
        p("identitas-merek", "Identitas Merek", 3, "desain", "Logo beserta aturan yang membuatnya konsisten.", "Riset merek; Logo; Sistem warna dan huruf; Panduan merek; Penerapan di media", { dasar: "tipografi; teori-warna" }),
        p("kemasan", "Desain Kemasan", 3, "desain", "Bungkus yang melindungi isi dan menarik di rak.", "Struktur kemasan; Pola potong; Informasi wajib; Bahan; Purwarupa", { dasar: "tata-letak" }),
        p("motion-graphic", "Motion Graphic", 3, "desain", "Memberi waktu dan gerak pada desain.", "Prinsip animasi; Storyboard; Keyframe dan easing; Teks bergerak; Suara; Ekspor", { dasar: "ilustrasi-digital" }),
        p("portofolio-desain", "Portofolio Desain", 3, "desain", "Menceritakan proses, bukan hanya hasil akhir.", "Memilih karya; Studi kasus; Menyusun urutan; Presentasi; Hak cipta karya"),
      ] },
    ],
    sumber: [{ judul: "Kurikulum Desain Komunikasi Visual ITS 2023-2028", url: "https://www.its.ac.id/dkv/akademik/program-studi/kurikulum/" }],
  },
  {
    slug: "ui-ux", judul: "UI/UX", ringkas: "Memahami orang dulu, baru menggambar layarnya.", jenjang: "Tahap",
    rumpun: { ux: { judul: "UI/UX", warna: "#ffdcae" } },
    tahap: [
      { judul: "Kenali", pelajaran: [
        p("dasar-ux", "Dasar UX", 3, "ux", "Apa yang membuat produk mudah dan menyenangkan dipakai.", "Pengguna dan kebutuhannya; Desain berpusat pada pengguna; Proses desain; Kesetaraan dan aksesibilitas; Peran dalam tim"),
        p("riset-pengguna", "Riset Pengguna", 3, "ux", "Bertanya dan mengamati tanpa menggiring jawaban.", "Wawancara; Persona; Peta perjalanan pengguna; Rumusan masalah; Bias riset", { dasar: "dasar-ux" }),
      ] },
      { judul: "Rancang", pelajaran: [
        p("wireframe", "Wireframe dan Purwarupa", 3, "ux", "Mencoba ide dengan murah sebelum dibuat rapi.", "Arsitektur informasi; Alur pengguna; Storyboard; Wireframe kertas; Purwarupa sederhana", { dasar: "riset-pengguna" }),
        p("desain-antarmuka", "Desain Antarmuka", 3, "ux", "Layar yang jelas, konsisten, dan siap dibangun.", "Hierarki visual; Grid; Komponen dan status; Sistem desain; Purwarupa rinci; Serah terima ke pengembang", { dasar: "wireframe" }),
        p("desain-responsif", "Desain Web Responsif", 3, "ux", "Satu halaman yang nyaman di ponsel dan layar lebar.", "Titik henti; Peta situs; Pola navigasi; Gambar lentur; Performa", { dasar: "desain-antarmuka" }),
      ] },
      { judul: "Uji", pelajaran: [
        p("uji-kegunaan", "Uji Kegunaan", 3, "ux", "Melihat orang memakai rancanganmu, lalu memperbaikinya.", "Rencana studi; Skenario tugas; Memandu sesi; Mengolah temuan; Evaluasi heuristik", { dasar: "wireframe" }),
        p("portofolio-ux", "Portofolio UX", 3, "ux", "Studi kasus yang menunjukkan cara berpikirmu.", "Memilih proyek; Menulis studi kasus; Bukti dan dampak; Presentasi; Wawancara desain"),
      ] },
    ],
    sumber: [
      { judul: "Google UX Design Certificate, daftar kursus", url: "https://www.coursera.org/professional-certificates/google-ux-design" },
      { judul: "Module Handbook S1 Informatika ITS, mata kuliah User Experience Design", url: "https://www.its.ac.id/informatika/wp-content/uploads/sites/44/2023/11/Module-Handbook-Bachelor-of-Informatics-Program-ITS.pdf" },
    ],
  },
  {
    slug: "agile-proyek", judul: "Agile dan Proyek", ringkas: "Cara tim bekerja supaya selesai dan tetap waras.", jenjang: "Tahap",
    rumpun: { agile: { judul: "Agile dan proyek", warna: "#fff1a6" } },
    tahap: [
      { judul: "Dasar", pelajaran: [
        p("dasar-agile", "Dasar Agile", 3, "agile", "Bekerja dalam putaran pendek dan belajar dari hasilnya.", "Manifesto Agile; Nilai dan prinsip; Agile dan waterfall; Umpan balik; Kapan Agile kurang cocok"),
        p("dasar-manajemen-proyek", "Dasar Manajemen Proyek", 3, "agile", "Memulai proyek dengan tujuan yang disepakati semua orang.", "Peran manajer proyek; Siklus hidup proyek; Tujuan dan ruang lingkup; Pemangku kepentingan; Piagam proyek"),
      ] },
      { judul: "Praktik", pelajaran: [
        p("scrum", "Scrum", 3, "agile", "Satu tim, satu sprint, satu tujuan.", "Transparansi, inspeksi, adaptasi; Nilai Scrum; Product Owner, Scrum Master, Developers; Sprint dan Sprint Planning; Daily Scrum; Sprint Review dan Retrospective; Product Backlog, Sprint Backlog, Increment", { dasar: "dasar-agile" }),
        p("kanban", "Kanban", 3, "agile", "Membuat pekerjaan terlihat, lalu membatasi yang berjalan.", "Papan Kanban; Batas pekerjaan berjalan; Alur dan hambatan; Lead time dan cycle time; Perbaikan berkala", { dasar: "dasar-agile" }),
        p("user-story", "User Story dan Estimasi", 3, "agile", "Menulis kebutuhan yang bisa dikerjakan dan diuji.", "Menulis user story; Kriteria penerimaan; Memecah pekerjaan; Story point; Prioritas backlog", { dasar: "scrum" }),
        p("perencanaan-proyek", "Perencanaan dan Risiko", 3, "agile", "Jadwal, anggaran, dan rencana cadangan.", "Rincian pekerjaan; Jadwal dan jalur kritis; Anggaran; Daftar risiko; Rencana komunikasi", { dasar: "dasar-manajemen-proyek" }),
      ] },
      { judul: "Lanjut", pelajaran: [
        p("menjalankan-proyek", "Menjalankan Proyek", 3, "agile", "Memantau kemajuan dan menyampaikan kabar buruk lebih awal.", "Melacak kemajuan; Perubahan ruang lingkup; Mutu; Rapat yang berguna; Menutup proyek", { dasar: "perencanaan-proyek" }),
        p("manajemen-produk", "Manajemen Produk", 3, "agile", "Memutuskan apa yang dibuat dan apa yang tidak.", "Visi produk; Riset masalah; Peta jalan; Metrik; Prioritas; Peluncuran", { dasar: "user-story" }),
      ] },
    ],
    sumber: [
      { judul: "The Scrum Guide 2020", url: "https://scrumguides.org/scrum-guide.html" },
      { judul: "Google Project Management Certificate, daftar kursus", url: "https://www.coursera.org/professional-certificates/google-project-management" },
    ],
  },
  {
    slug: "analitik-data", judul: "Analitik Data", ringkas: "Bertanya, membersihkan, lalu bercerita dengan angka.", jenjang: "Tahap",
    rumpun: { an: { judul: "Analitik data", warna: "#c9f0d3" } },
    tahap: [
      { judul: "Siapkan", pelajaran: [
        p("bertanya-dengan-data", "Bertanya dengan Data", 3, "an", "Mengubah rasa penasaran jadi pertanyaan yang bisa dijawab.", "Jenis pertanyaan; Tujuan bisnis; Metrik; Bekerja dengan pemangku kepentingan; Batas data"),
        p("spreadsheet", "Spreadsheet untuk Analisis", 3, "an", "Rumus dan tabel pivot untuk pekerjaan sehari-hari.", "Rumus dasar; Pencarian data; Tabel pivot; Validasi; Grafik"),
        p("membersihkan-data", "Membersihkan Data", 3, "an", "Dari data kotor ke data yang bisa dipercaya.", "Jenis dan sumber data; Data hilang; Duplikat; Format; Mencatat perubahan", { dasar: "spreadsheet" }),
      ] },
      { judul: "Analisis", pelajaran: [
        p("sql-analisis", "SQL untuk Analisis", 3, "an", "Mengambil jawaban langsung dari basis data.", "Filter dan urutan; Agregasi; Join; Subquery dan CTE; Window function"),
        p("python-analisis", "Python untuk Analisis", 3, "an", "Analisis yang bisa diulang dengan satu perintah.", "Dasar Python; Tabel data; Penggabungan; Grafik; Catatan analisis"),
      ] },
      { judul: "Sampaikan", pelajaran: [
        p("visualisasi-data", "Visualisasi Data", 3, "an", "Memilih grafik yang jujur dan cepat dipahami.", "Memilih bentuk grafik; Warna; Label; Dasbor; Grafik yang menyesatkan"),
        p("studi-kasus-data", "Studi Kasus Data", 3, "an", "Satu analisis lengkap untuk portofolio.", "Memilih kasus; Rencana; Analisis; Rekomendasi; Presentasi", { dasar: "visualisasi-data" }),
      ] },
    ],
    sumber: [{ judul: "Google Data Analytics Certificate, daftar kursus", url: "https://www.coursera.org/professional-certificates/google-data-analytics" }],
  },
  {
    slug: "pemasaran-digital", judul: "Pemasaran Digital", ringkas: "Menemukan pembeli dan membuatnya kembali.", jenjang: "Tahap",
    rumpun: { mkt: { judul: "Pemasaran digital", warna: "#c9e6ff" } },
    tahap: [
      { judul: "Dasar", pelajaran: [
        p("dasar-pemasaran-digital", "Dasar Pemasaran Digital", 3, "mkt", "Dari orang asing sampai jadi pelanggan.", "Corong pemasaran; Mengenal audiens; Merek; Kanal digital; Menetapkan tujuan"),
        p("seo-konten", "SEO dan Konten", 3, "mkt", "Tulisan yang ditemukan dan memang berguna.", "Cara kerja mesin pencari; Riset kata kunci; Struktur halaman; Rencana konten; Mengukur hasil"),
      ] },
      { judul: "Jangkau", pelajaran: [
        p("media-sosial", "Media Sosial", 3, "mkt", "Mengobrol dengan audiens, bukan sekadar mengunggah.", "Memilih kanal; Kalender konten; Interaksi; Iklan berbayar; Laporan"),
        p("email-marketing", "Email Marketing", 3, "mkt", "Surat yang ditunggu, bukan dibuang.", "Daftar penerima dan izin; Segmentasi; Menulis email; Otomatisasi; Metrik"),
      ] },
      { judul: "Ukur", pelajaran: [
        p("analitik-pemasaran", "Analitik Pemasaran", 3, "mkt", "Mengetahui usaha mana yang benar-benar bekerja.", "Metrik utama; Uji A/B; Atribusi; Anggaran; Laporan"),
        p("toko-online", "Toko Online", 3, "mkt", "Membuka toko dan merawat pelanggannya.", "Menyiapkan toko; Foto dan deskripsi produk; Alur checkout; Pengiriman; Loyalitas pelanggan"),
      ] },
    ],
    sumber: [{ judul: "Google Digital Marketing and E-commerce Certificate, daftar kursus", url: "https://www.coursera.org/professional-certificates/google-digital-marketing-ecommerce" }],
  },
];
