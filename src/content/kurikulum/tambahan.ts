import { pelajaran as p, type Bidang } from "./types.ts";

/** Mata kuliah pilihan IT, dikelompokkan menurut peminatan. */
export const pilihanIt: Bidang = {
  slug: "peminatan-it", judul: "Peminatan IT", ringkas: "Mata kuliah pilihan untuk mendalami satu jalur.", jenjang: "Tahap",
  rumpun: { it: { judul: "Peminatan IT", warna: "#c9e6ff" } },
  tahap: [
    { judul: "Keamanan", pelajaran: [
      p("keamanan-jaringan", "Keamanan Jaringan", 3, "it", "Menjaga lalu lintas data dari penyusup.", "Ancaman jaringan; Firewall; VPN; Deteksi intrusi; Keamanan nirkabel; Menanggapi insiden"),
      p("keamanan-aplikasi", "Keamanan Aplikasi", 3, "it", "Menutup celah sebelum aplikasi dirilis.", "Kerentanan web umum; Validasi masukan; Manajemen sesi; Pengujian keamanan; Pengembangan yang aman"),
      p("forensik-digital", "Forensik Digital", 3, "it", "Membaca jejak digital tanpa merusak buktinya.", "Prinsip bukti; Akuisisi data; Analisis berkas; Jejak jaringan; Laporan temuan"),
    ] },
    { judul: "Jaringan", pelajaran: [
      p("pemrograman-jaringan", "Pemrograman Jaringan", 3, "it", "Dua program yang saling bicara lewat socket.", "Socket TCP dan UDP; Klien dan server; Konkurensi; Protokol sendiri; Penanganan gangguan"),
      p("sistem-terdistribusi", "Sistem Terdistribusi", 3, "it", "Banyak komputer yang tampak seperti satu.", "Model sistem; Waktu dan urutan; Replikasi; Konsensus; Toleransi kegagalan; Basis data terdistribusi"),
      p("jaringan-nirkabel", "Jaringan Nirkabel", 3, "it", "Mengirim data tanpa kabel.", "Dasar gelombang; Wi-Fi; Jaringan seluler; Jaringan sensor; Mobilitas"),
    ] },
    { judul: "Data dan AI", pelajaran: [
      p("pemrosesan-bahasa", "Pemrosesan Bahasa Alami", 3, "it", "Mengolah teks supaya komputer menangkap maknanya.", "Praproses teks; Representasi kata; Klasifikasi teks; Ekstraksi informasi; Model bahasa; Evaluasi", { pendek: "Bahasa Alami" }),
      p("robotika", "Robotika", 3, "it", "Mesin yang merasakan, memutuskan, lalu bergerak.", "Komponen robot; Kinematika; Sensor; Kendali; Navigasi"),
      p("peramalan", "Teknik Peramalan", 3, "it", "Menebak angka esok dari pola kemarin.", "Deret waktu; Tren dan musim; Pemulusan; ARIMA; Ukuran galat"),
      p("sistem-pendukung-keputusan", "Sistem Pendukung Keputusan", 3, "it", "Membandingkan pilihan dengan kriteria yang jelas.", "Kriteria dan bobot; SAW; AHP; TOPSIS; Analisis sensitivitas", { pendek: "Pendukung Keputusan" }),
    ] },
    { judul: "Game", pelajaran: [
      p("pengembangan-game", "Pengembangan Game", 3, "it", "Dari aturan main sampai permainan yang seru.", "Jenis game; Teori kesenangan; Mekanik; Desain level; Dokumen desain; Game engine"),
      p("animasi-3d", "Animasi dan Pemodelan 3D", 3, "it", "Memahat objek digital, lalu menggerakkannya.", "Pemodelan; Tekstur; Rigging; Keyframe; Pencahayaan; Render", { pendek: "Animasi 3D" }),
      p("realitas-virtual", "Realitas Virtual dan Tertambah", 3, "it", "Membangun ruang yang bisa dimasuki.", "VR dan AR; Pelacakan gerak; Interaksi ruang; Kenyamanan pengguna; Purwarupa", { pendek: "VR dan AR" }),
    ] },
    { judul: "Sistem", pelajaran: [
      p("analisis-kebutuhan", "Analisis Kebutuhan", 3, "it", "Menemukan apa yang sebenarnya diperlukan pengguna.", "Menggali kebutuhan; Analisis; Dokumen kebutuhan; Validasi; Mengelola perubahan"),
      p("sistem-enterprise", "Sistem Enterprise", 3, "it", "Satu sistem untuk seluruh bagian perusahaan.", "Proses bisnis; ERP; Integrasi; CRM; Rantai pasok"),
      p("tata-kelola-ti", "Tata Kelola dan Audit TI", 3, "it", "Memastikan teknologi melayani tujuan organisasi.", "Prinsip tata kelola; Kerangka kerja; Risiko; Audit sistem; Kepatuhan", { pendek: "Tata Kelola TI" }),
      p("sistem-informasi-geografis", "Sistem Informasi Geografis", 3, "it", "Data yang punya tempat di peta.", "Data spasial; Sistem koordinat; Basis data spasial; Analisis; Peta web", { pendek: "Informasi Geografis" }),
      p("komputasi-kuantum", "Komputasi Kuantum", 3, "it", "Menghitung dengan qubit.", "Qubit; Superposisi; Gerbang kuantum; Keterikatan; Algoritma kuantum"),
    ] },
  ],
  sumber: [
    { judul: "Module Handbook S1 Informatika ITS, daftar mata kuliah pilihan", url: "https://www.its.ac.id/informatika/wp-content/uploads/sites/44/2023/11/Module-Handbook-Bachelor-of-Informatics-Program-ITS.pdf" },
    { judul: "Kurikulum S1 Sistem Informasi UMS, kelompok pilihan", url: "https://sif.ums.ac.id/kurikulum" },
  ],
};

/** Usulan awal tanpa kurikulum acuan, jadi sumbernya sengaja kosong. */
export const softSkill: Bidang = {
  slug: "soft-skill", judul: "Soft Skill", ringkas: "Yang jarang diajarkan, tetapi selalu ditanyakan saat kerja.", jenjang: "Tahap",
  rumpun: { ss: { judul: "Soft skill", warna: "#ffdcae" } },
  tahap: [
    { judul: "Diri sendiri", pelajaran: [
      p("cara-belajar", "Cara Belajar", 3, "ss", "Belajar lebih sedikit, ingat lebih lama.", "Mengingat tanpa melihat; Mengulang berjarak; Mencatat; Fokus; Mengukur pemahaman"),
      p("manajemen-waktu", "Manajemen Waktu", 3, "ss", "Tugas selesai tanpa begadang tiap minggu.", "Prioritas; Rencana mingguan; Memecah tugas; Menunda; Istirahat"),
      p("berpikir-kritis", "Berpikir Kritis", 3, "ss", "Menguji klaim sebelum mempercayainya.", "Klaim dan bukti; Bias; Sesat pikir; Menilai sumber; Mengambil keputusan"),
    ] },
    { judul: "Bersama orang", pelajaran: [
      p("komunikasi", "Komunikasi", 3, "ss", "Menyampaikan maksud tanpa membuat salah paham.", "Mendengarkan; Bertanya; Umpan balik; Pesan tertulis; Percakapan sulit"),
      p("presentasi", "Presentasi", 3, "ss", "Bicara di depan orang dengan alur yang jelas.", "Mengenal pendengar; Menyusun cerita; Slide; Suara dan tubuh; Tanya jawab"),
      p("kerja-tim", "Kerja Tim", 3, "ss", "Kerja kelompok yang benar-benar dikerjakan kelompok.", "Peran; Kesepakatan kerja; Konflik; Rapat; Evaluasi"),
    ] },
    { judul: "Dunia kerja", pelajaran: [
      p("menulis-profesional", "Menulis Profesional", 3, "ss", "Email, laporan, dan proposal yang dibaca sampai habis.", "Tujuan tulisan; Struktur; Email; Laporan; Menyunting"),
      p("kepemimpinan", "Kepemimpinan", 3, "ss", "Mengajak orang bergerak ke arah yang sama.", "Memberi arah; Membagi tugas; Memotivasi; Mengambil keputusan; Memberi contoh"),
      p("negosiasi", "Negosiasi", 3, "ss", "Mencari kesepakatan yang adil bagi kedua pihak.", "Persiapan; Kepentingan; Alternatif; Menawar; Menutup kesepakatan"),
    ] },
  ],
  sumber: [],
};
