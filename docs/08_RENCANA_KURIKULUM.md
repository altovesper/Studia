# Rencana isi Studia: semua pelajaran

26 Des 2026. Rekap ini disalin dari `src/content/kurikulum/`, sumber yang juga dipakai halaman utama. Kalau silabus berubah, ubah di sana dulu.

**114 pelajaran di 8 bidang.** 3 sudah berisi materi dan soal, 111 baru berisi silabus.

| Bidang | Pelajaran | Pembagian | Sudah terisi |
|---|---:|---|---|
| Informatika | 47 | Semester 1 sampai 8 | Clean Code, Software Quality Assurance, DevOps |
| Peminatan IT | 18 | Keamanan, Jaringan, Data dan AI, Game, Sistem | Belum ada |
| Desain Grafis | 12 | Dasar, Menengah, Lanjut | Belum ada |
| UI/UX | 7 | Kenali, Rancang, Uji | Belum ada |
| Agile dan Proyek | 8 | Dasar, Praktik, Lanjut | Belum ada |
| Analitik Data | 7 | Siapkan, Analisis, Sampaikan | Belum ada |
| Pemasaran Digital | 6 | Dasar, Jangkau, Ukur | Belum ada |
| Soft Skill | 9 | Diri sendiri, Bersama orang, Dunia kerja | Belum ada |

## Tampilan saat bertambah

Satu pelajaran adalah satu kotak di kolom semesternya. Kotak pucat baru punya silabus. Kotak bergaris tepi sudah punya materi dan soal, dan menyebut jumlahnya. Susunannya tidak berubah ketika materi bertambah.

Sekarang:

![Peta Informatika dengan tiga pelajaran terisi](rencana/peta-sekarang.jpg)

Nanti, saat semua pelajaran Informatika terisi (simulasi):

![Peta Informatika dengan semua pelajaran terisi](rencana/peta-penuh.jpg)

Pelajaran yang belum terisi tetap bisa dibuka. Isinya daftar topik, keterangan bahwa materinya belum ada, pelajaran lanjutannya, dan sumber susunannya:

![Halaman silabus Interaksi Manusia dan Komputer](rencana/silabus.jpg)

## Menambah materi ke pelajaran yang sudah ada silabusnya

1. `npm run pelajaran -- basis-data` membuat `content/basis-data/` dengan satu bab untuk tiap topik silabus, ditambah berkas kamus dan soal. Berkas yang sudah ada tidak ditimpa.
2. Isi bab dan soalnya.
3. Tambahkan entri di `src/content/subjects.ts`. Pilih satu warna stabilo di `color`; sampul bawaan dipakai sampai ada contoh khusus.
4. Beri `siap: "basis-data"` pada pelajaran itu di `src/content/kurikulum/`.
5. `npm test`. Pelajarannya muncul di halaman utama, jumlah soalnya terhitung, dan pencarian menemukannya.

## Menambah pelajaran atau bidang baru

Satu pelajaran adalah satu baris `pelajaran(...)` berisi nama, bobot, ringkasan, dan topik. Bidang baru adalah satu objek `Bidang` di `daftar.ts`; tab, kolom, dan pencariannya terbentuk sendiri.

## Dari mana susunannya

- Informatika mengikuti urutan semester kurikulum S1 Informatika ITS 2023, dilengkapi CS2023 dan kurikulum Sistem Informasi UMS. Tiap kampus bisa berbeda satu atau dua semester.
- Letak semester Clean Code, SQA, dan DevOps adalah perkiraan. Ketiganya tidak ada sebagai mata kuliah tersendiri di sumber di atas.
- Soft Skill masih rancangan SCRIPTA, belum mengacu pada kurikulum tertentu.
- Topik ditulis ulang dengan kata sendiri. Materi kuliah orang lain tidak disalin.

## Informatika

Delapan semester kuliah IT, dari kalkulus sampai tugas akhir.

### Semester 1

| Pelajaran | Isi | Topik |
|---|---|---|
| Dasar Pemrograman | Menulis program pertama yang terstruktur dan bisa dibaca orang lain. | Komputer dan cara kerja program, Variabel, tipe data, dan operator, Percabangan if dan switch, Perulangan, Fungsi dan rancangan top-down, Array dan string, Pointer, Rekursi, Berkas teks dan biner |
| Kalkulus 1 | Limit, turunan, dan integral sebagai alat menghitung perubahan. | Sistem bilangan real, Fungsi dan grafiknya, Limit dan kekontinuan, Turunan, Laju yang berkaitan, Maksimum dan minimum, Integral |
| Aljabar Linear | Matriks dan ruang vektor, bekal untuk grafika dan machine learning. | Sistem persamaan linear, Eliminasi Gauss dan Gauss-Jordan, Determinan, Invers matriks, Ruang vektor, Basis dan dimensi, Transformasi linear, Nilai dan vektor eigen |
| Sistem Digital | Dari bilangan biner ke rangkaian yang bisa menyimpan data. | Sistem bilangan dan pengodean, Aljabar Boolean, Tabel kebenaran, SOP, dan POS, Gerbang logika, Rangkaian kombinasional, Register dan pencacah, Jenis memori |
| Basis Data | Merancang tabel yang rapi, lalu bertanya padanya dengan SQL. | Konsep basis data, Pemodelan data dan ERD, Model relasional, Normalisasi, SQL dasar, Join dan subquery, Aljabar relasional |

### Semester 2

| Pelajaran | Isi | Topik |
|---|---|---|
| Struktur Data | Memilih wadah data yang tepat supaya programnya cepat. | Tipe data abstrak, Linked list, Stack dan queue, Tree dan binary search tree, Pengurutan, Pencarian, Hash table, Graf dasar |
| Sistem Operasi | Apa yang dikerjakan komputer di balik setiap programmu. | Peran sistem operasi, Proses dan thread, Konkurensi dan sinkronisasi, Deadlock, Penjadwalan CPU, Manajemen memori, Sistem berkas |
| Organisasi Komputer | Cara prosesor mengambil dan menjalankan instruksi. | Komponen dasar komputer, Siklus instruksi, Bahasa assembly, Input dan output, Memori, Cache, Pipelining |
| Kalkulus 2 | Teknik integral, barisan, dan deret. | Fungsi transenden, Teknik integrasi, Integral tak wajar, Penerapan integral, Koordinat kutub, Fungsi parametrik, Barisan dan deret |
| Komputasi Numerik | Menghampiri jawaban yang sulit dihitung secara persis. | Galat dan ketelitian, Akar persamaan, Sistem persamaan linear numerik, Interpolasi, Regresi, Turunan dan integral numerik, Persamaan diferensial |
| Bahasa Inggris Akademik | Membaca dokumentasi dan menulis laporan dalam bahasa Inggris. | Membaca teks teknis, Kosakata akademik, Menulis paragraf, Merangkum artikel, Presentasi lisan |

### Semester 3

| Pelajaran | Isi | Topik |
|---|---|---|
| Pemrograman Web | Membangun halaman, lalu menyambungkannya ke data. | Cara kerja web, HTML semantik, CSS dan tata letak, JavaScript, Form dan validasi, Back end dan CRUD, Permintaan asinkron, Studi kasus aplikasi |
| Pemrograman Berorientasi Objek | Menyusun program dari objek yang saling bekerja sama. | Kelas dan objek, Enkapsulasi, Pewarisan, Polimorfisme, Interface dan abstraksi, Exception, Collections dan generics, GUI dan MVC, Thread |
| Jaringan Komputer | Perjalanan sebuah paket dari laptopmu ke server. | Model berlapis, Protokol aplikasi, TCP dan UDP, Pengalamatan IP dan subnet, Routing, Jaringan lokal, Alokasi sumber daya, Mobilitas |
| Matematika Diskrit | Logika dan himpunan, bahasa di balik algoritma. | Logika proposisi, Teori himpunan, Relasi dan fungsi, Induksi, Kombinatorika, Barisan dan deret, Fungsi pembangkit dan rekurensi |
| Teori Graf | Titik dan garis untuk memecahkan soal rute dan jadwal. | Komponen graf, Pohon, lintasan, dan sirkuit, Lintasan terpendek, Minimum spanning tree, Travelling salesman, Planaritas, Pewarnaan graf, Pencocokan |
| Konsep Kecerdasan Buatan | Cara mesin mencari jawaban dan mengambil keputusan. | Kecerdasan buatan dan manusia, Logika dan pengetahuan, Sistem pakar, Pencarian solusi, Optimasi metaheuristik, Peran ilmu data, Menguji sistem cerdas |
| Konsep Rekayasa Perangkat Lunak | Dari ide sampai rilis, dengan proses yang bisa diulang. | Siklus hidup perangkat lunak, Model proses, Kebutuhan pengguna, Agile dan prosesnya, Pengujian dan pemeliharaan |

### Semester 4

| Pelajaran | Isi | Topik |
|---|---|---|
| **Clean Code** (terisi) | Kenali code smell, lalu rapikan tanpa mengubah perilakunya. |  |
| Perancangan Perangkat Lunak | Mengubah kebutuhan jadi rancangan sebelum menulis kode. | Prinsip perancangan, Diagram UML, Konsep arsitektur, Pola perancangan, Kopling dan kohesi, Penggunaan ulang kerangka kerja, Perancangan antarmuka |
| Perancangan dan Analisis Algoritma | Menghitung seberapa cepat sebuah solusi sebelum menjalankannya. | Notasi asimtotik, Rekurensi, Divide and conquer, Greedy, Dynamic programming, Backtracking, Kelas P dan NP |
| Probabilitas dan Statistik | Menarik kesimpulan dari data yang tidak pernah pasti. | Ruang sampel dan peluang, Teorema Bayes, Variabel acak, Distribusi diskrit dan kontinu, Ekspektasi dan korelasi, Pendugaan parameter, Uji hipotesis, ANOVA |
| Machine Learning | Melatih model dari contoh, lalu mengukur seberapa bisa dipercaya. | Persiapan data, Regresi, Klasifikasi, Pohon keputusan dan ensemble, Klasterisasi, Overfitting dan regularisasi, Evaluasi model, Penalaran dalam ketidakpastian |
| Manajemen Basis Data | Menjaga basis data tetap cepat dan aman saat datanya membesar. | View dan stored procedure, Trigger, Transaksi, Indeks, Optimasi query, Hak akses, Cadangan dan pemulihan, Tuning |
| Teori Bahasa dan Otomata | Batas apa yang bisa dan tidak bisa dihitung mesin. | Teori bahasa, Regular expression, DFA dan NFA, Teorema Kleene, Grammar, Pushdown automata, Mesin Turing |

### Semester 5

| Pelajaran | Isi | Topik |
|---|---|---|
| **Software Quality Assurance** (terisi) | Menguji perangkat lunak dari empat dimensi. |  |
| Pemrograman Berbasis Kerangka Kerja | Membangun aplikasi web utuh di atas framework. | Alasan memakai framework, Routing dan controller, ORM dan migrasi, Autentikasi, Validasi, REST API, Pengujian, Deployment |
| Keamanan Informasi | Melindungi data dan mengenali cara sistem dibobol. | Kerahasiaan, keutuhan, ketersediaan, Kriptografi simetris, Kriptografi kunci publik, Hash dan tanda tangan digital, Autentikasi, Keamanan web, Pemodelan ancaman |
| Pemodelan dan Simulasi | Meniru sistem nyata di komputer sebelum mencobanya sungguhan. | Sistem dan model, Bilangan acak, Simulasi Monte Carlo, Simulasi kejadian diskrit, Teori antrean, Verifikasi dan validasi, Analisis keluaran |
| Grafika Komputer | Dari satu piksel sampai adegan tiga dimensi. | Piksel, koordinat, dan warna, Transformasi 2D, Pemodelan hierarkis, Pipeline dan shader, Transformasi 3D, Pencahayaan dan material, Tekstur, Kamera |
| Data Mining, pilihan | Menemukan pola yang tersembunyi di data besar. | Eksplorasi data, Prapemrosesan, Klasifikasi, Kelas tidak seimbang, Aturan asosiasi, Klasterisasi, Deteksi anomali |

### Semester 6

| Pelajaran | Isi | Topik |
|---|---|---|
| **DevOps** (terisi) | Mengirim aplikasi dengan container dan pipeline. |  |
| Pemrograman Mobile | Aplikasi di ponsel, lengkap dengan kamera dan lokasi. | Struktur project, Activity dan siklus hidup, Tata letak dan tema, Daftar dan adapter, Proses latar dan jaringan, Penyimpanan lokal, Kamera dan GPS, Notifikasi |
| Interaksi Manusia dan Komputer | Merancang antarmuka dari cara orang berpikir dan bergerak. | Kemampuan dan batas manusia, Prinsip kegunaan, Memahami pengguna, Purwarupa, Evaluasi heuristik, Uji kegunaan, Aksesibilitas |
| Deep Learning, pilihan | Jaringan saraf untuk gambar, teks, dan suara. | Jaringan saraf tiruan, Backpropagation, Convolutional network, Recurrent network, Transformer, Model generatif, Deep reinforcement learning |
| Cloud Computing, pilihan | Menyewa komputer orang lain dengan sadar biaya. | Model layanan, Virtualisasi, Container dan orkestrasi, Penyimpanan, Penskalaan, Serverless, Keamanan dan biaya |
| Proyek Capstone | Satu produk utuh yang dikerjakan bersama tim. | Memilih masalah, Menyusun kebutuhan, Membagi peran, Iterasi dan rilis, Pengujian bersama pengguna, Presentasi hasil |
| Wirausaha Teknologi | Menguji ide bisnis teknologi sebelum menghabiskan modal. | Mengenali peluang, Uji kelayakan, Model bisnis, Pemasaran digital, Operasional dan tim, Keuangan dasar |

### Semester 7

| Pelajaran | Isi | Topik |
|---|---|---|
| Kerja Praktik | Menyiapkan diri sebelum magang dan melaporkan hasilnya. | Mencari tempat magang, Menyusun CV dan portofolio, Bekerja di tim, Mencatat kegiatan, Menulis laporan, Presentasi |
| Etika Profesi | Tanggung jawab orang IT pada pengguna dan hukum. | UU ITE dan hak cipta, Perlindungan data pribadi, Lisensi perangkat lunak, Perilaku di dunia kerja, Berpikir kritis |
| Metodologi Penelitian | Dari topik yang masih kabur ke proposal yang bisa diuji. | Mencari ide, Latar belakang, Rumusan masalah dan tujuan, Tinjauan pustaka, Metode, Mengutip dengan benar |
| Internet of Things, pilihan | Sensor kecil yang saling mengirim data. | Infrastruktur IoT, Sistem tertanam, Sensor dan aktuator, Protokol komunikasi, Fog computing, Aliran data, Keamanan dan privasi |
| Big Data, pilihan | Mengolah data yang tidak muat di satu komputer. | Komputasi terdistribusi, MapReduce, Mencari kemiripan, Aliran data, Analisis tautan, Sistem rekomendasi, Reduksi dimensi |
| Visi Komputer, pilihan | Membuat komputer mengerti isi sebuah gambar. | Pembentukan citra, Filter dan tepi, Segmentasi, Ekstraksi fitur, Klasifikasi gambar, Deteksi objek |
| Arsitektur Perangkat Lunak, pilihan | Keputusan besar yang mahal bila diubah belakangan. | Atribut kualitas, Gaya berlapis, Layanan mikro, Arsitektur berbasis kejadian, Mencatat keputusan, Menilai arsitektur |

### Semester 8

| Pelajaran | Isi | Topik |
|---|---|---|
| Tugas Akhir | Menulis, menguji, dan mempertahankan skripsimu. | Menyusun jadwal, Mengerjakan eksperimen, Mengolah hasil, Menulis bab demi bab, Menyiapkan sidang, Revisi |
| Persiapan Kerja | Melamar kerja IT dengan bukti yang bisa ditunjukkan. | Memilih peran, Portofolio dan GitHub, CV, Tes teknis, Wawancara, Membaca kontrak kerja |

Sumber: [Module Handbook S1 Informatika ITS, kurikulum 2023](https://www.its.ac.id/informatika/wp-content/uploads/sites/44/2023/11/Module-Handbook-Bachelor-of-Informatics-Program-ITS.pdf), [CS2023, 17 bidang pengetahuan ilmu komputer dari ACM, IEEE-CS, dan AAAI](https://csed.acm.org/knowledge-areas/), [Kurikulum S1 Sistem Informasi UMS](https://sif.ums.ac.id/kurikulum)

## Peminatan IT

Mata kuliah pilihan untuk mendalami satu jalur.

### Keamanan

| Pelajaran | Isi | Topik |
|---|---|---|
| Keamanan Jaringan | Menjaga lalu lintas data dari penyusup. | Ancaman jaringan, Firewall, VPN, Deteksi intrusi, Keamanan nirkabel, Menanggapi insiden |
| Keamanan Aplikasi | Menutup celah sebelum aplikasi dirilis. | Kerentanan web umum, Validasi masukan, Manajemen sesi, Pengujian keamanan, Pengembangan yang aman |
| Forensik Digital | Membaca jejak digital tanpa merusak buktinya. | Prinsip bukti, Akuisisi data, Analisis berkas, Jejak jaringan, Laporan temuan |

### Jaringan

| Pelajaran | Isi | Topik |
|---|---|---|
| Pemrograman Jaringan | Dua program yang saling bicara lewat socket. | Socket TCP dan UDP, Klien dan server, Konkurensi, Protokol sendiri, Penanganan gangguan |
| Sistem Terdistribusi | Banyak komputer yang tampak seperti satu. | Model sistem, Waktu dan urutan, Replikasi, Konsensus, Toleransi kegagalan, Basis data terdistribusi |
| Jaringan Nirkabel | Mengirim data tanpa kabel. | Dasar gelombang, Wi-Fi, Jaringan seluler, Jaringan sensor, Mobilitas |

### Data dan AI

| Pelajaran | Isi | Topik |
|---|---|---|
| Pemrosesan Bahasa Alami | Mengolah teks supaya komputer menangkap maknanya. | Praproses teks, Representasi kata, Klasifikasi teks, Ekstraksi informasi, Model bahasa, Evaluasi |
| Robotika | Mesin yang merasakan, memutuskan, lalu bergerak. | Komponen robot, Kinematika, Sensor, Kendali, Navigasi |
| Teknik Peramalan | Menebak angka esok dari pola kemarin. | Deret waktu, Tren dan musim, Pemulusan, ARIMA, Ukuran galat |
| Sistem Pendukung Keputusan | Membandingkan pilihan dengan kriteria yang jelas. | Kriteria dan bobot, SAW, AHP, TOPSIS, Analisis sensitivitas |

### Game

| Pelajaran | Isi | Topik |
|---|---|---|
| Pengembangan Game | Dari aturan main sampai permainan yang seru. | Jenis game, Teori kesenangan, Mekanik, Desain level, Dokumen desain, Game engine |
| Animasi dan Pemodelan 3D | Memahat objek digital, lalu menggerakkannya. | Pemodelan, Tekstur, Rigging, Keyframe, Pencahayaan, Render |
| Realitas Virtual dan Tertambah | Membangun ruang yang bisa dimasuki. | VR dan AR, Pelacakan gerak, Interaksi ruang, Kenyamanan pengguna, Purwarupa |

### Sistem

| Pelajaran | Isi | Topik |
|---|---|---|
| Analisis Kebutuhan | Menemukan apa yang sebenarnya diperlukan pengguna. | Menggali kebutuhan, Analisis, Dokumen kebutuhan, Validasi, Mengelola perubahan |
| Sistem Enterprise | Satu sistem untuk seluruh bagian perusahaan. | Proses bisnis, ERP, Integrasi, CRM, Rantai pasok |
| Tata Kelola dan Audit TI | Memastikan teknologi melayani tujuan organisasi. | Prinsip tata kelola, Kerangka kerja, Risiko, Audit sistem, Kepatuhan |
| Sistem Informasi Geografis | Data yang punya tempat di peta. | Data spasial, Sistem koordinat, Basis data spasial, Analisis, Peta web |
| Komputasi Kuantum | Menghitung dengan qubit. | Qubit, Superposisi, Gerbang kuantum, Keterikatan, Algoritma kuantum |

Sumber: [Module Handbook S1 Informatika ITS, daftar mata kuliah pilihan](https://www.its.ac.id/informatika/wp-content/uploads/sites/44/2023/11/Module-Handbook-Bachelor-of-Informatics-Program-ITS.pdf), [Kurikulum S1 Sistem Informasi UMS, kelompok pilihan](https://sif.ums.ac.id/kurikulum)

## Desain Grafis

Dari garis dan huruf sampai identitas merek.

### Dasar

| Pelajaran | Isi | Topik |
|---|---|---|
| Nirmana dan Bentuk | Menyusun titik, garis, dan bidang sampai terasa seimbang. | Titik, garis, bidang, Irama dan keseimbangan, Kontras, Gestalt, Bentuk dua dan tiga dimensi |
| Teori Warna | Memilih warna dengan alasan, bukan perasaan saja. | Roda warna, Rona, terang, dan kejenuhan, Harmoni, Kontras dan keterbacaan, Warna cetak dan layar |
| Tipografi | Memilih dan menyusun huruf supaya enak dibaca. | Anatomi huruf, Klasifikasi huruf, Jarak huruf dan baris, Hierarki, Memasangkan huruf, Keterbacaan |
| Gambar Dasar | Melatih mata dan tangan sebelum membuka aplikasi. | Sketsa, Proporsi, Perspektif, Gelap terang, Menggambar benda dan tubuh |

### Menengah

| Pelajaran | Isi | Topik |
|---|---|---|
| Tata Letak dan Grid | Menyusun halaman yang mengarahkan mata pembaca. | Grid, Ruang kosong, Hierarki visual, Poster, Halaman majalah dan buku |
| Ilustrasi Digital | Menggambar dengan vektor dan piksel. | Vektor dan bitmap, Sketsa ke digital, Kurva, Pewarnaan, Gaya ilustrasi |
| Fotografi | Mengatur cahaya dan bingkai untuk bahan desain. | Segitiga eksposur, Komposisi, Cahaya, Foto produk, Penyuntingan foto |
| Copywriting Kreatif | Kata yang bekerja bersama gambar. | Mengenal pembaca, Judul, Naskah iklan, Nada bicara, Ajakan bertindak |

### Lanjut

| Pelajaran | Isi | Topik |
|---|---|---|
| Identitas Merek | Logo beserta aturan yang membuatnya konsisten. | Riset merek, Logo, Sistem warna dan huruf, Panduan merek, Penerapan di media |
| Desain Kemasan | Bungkus yang melindungi isi dan menarik di rak. | Struktur kemasan, Pola potong, Informasi wajib, Bahan, Purwarupa |
| Motion Graphic | Memberi waktu dan gerak pada desain. | Prinsip animasi, Storyboard, Keyframe dan easing, Teks bergerak, Suara, Ekspor |
| Portofolio Desain | Menceritakan proses, bukan hanya hasil akhir. | Memilih karya, Studi kasus, Menyusun urutan, Presentasi, Hak cipta karya |

Sumber: [Kurikulum Desain Komunikasi Visual ITS 2023-2028](https://www.its.ac.id/dkv/akademik/program-studi/kurikulum/)

## UI/UX

Memahami orang dulu, baru menggambar layarnya.

### Kenali

| Pelajaran | Isi | Topik |
|---|---|---|
| Dasar UX | Apa yang membuat produk mudah dan menyenangkan dipakai. | Pengguna dan kebutuhannya, Desain berpusat pada pengguna, Proses desain, Kesetaraan dan aksesibilitas, Peran dalam tim |
| Riset Pengguna | Bertanya dan mengamati tanpa menggiring jawaban. | Wawancara, Persona, Peta perjalanan pengguna, Rumusan masalah, Bias riset |

### Rancang

| Pelajaran | Isi | Topik |
|---|---|---|
| Wireframe dan Purwarupa | Mencoba ide dengan murah sebelum dibuat rapi. | Arsitektur informasi, Alur pengguna, Storyboard, Wireframe kertas, Purwarupa sederhana |
| Desain Antarmuka | Layar yang jelas, konsisten, dan siap dibangun. | Hierarki visual, Grid, Komponen dan status, Sistem desain, Purwarupa rinci, Serah terima ke pengembang |
| Desain Web Responsif | Satu halaman yang nyaman di ponsel dan layar lebar. | Titik henti, Peta situs, Pola navigasi, Gambar lentur, Performa |

### Uji

| Pelajaran | Isi | Topik |
|---|---|---|
| Uji Kegunaan | Melihat orang memakai rancanganmu, lalu memperbaikinya. | Rencana studi, Skenario tugas, Memandu sesi, Mengolah temuan, Evaluasi heuristik |
| Portofolio UX | Studi kasus yang menunjukkan cara berpikirmu. | Memilih proyek, Menulis studi kasus, Bukti dan dampak, Presentasi, Wawancara desain |

Sumber: [Google UX Design Certificate, daftar kursus](https://www.coursera.org/professional-certificates/google-ux-design), [Module Handbook S1 Informatika ITS, mata kuliah User Experience Design](https://www.its.ac.id/informatika/wp-content/uploads/sites/44/2023/11/Module-Handbook-Bachelor-of-Informatics-Program-ITS.pdf)

## Agile dan Proyek

Cara tim bekerja supaya selesai dan tetap waras.

### Dasar

| Pelajaran | Isi | Topik |
|---|---|---|
| Dasar Agile | Bekerja dalam putaran pendek dan belajar dari hasilnya. | Manifesto Agile, Nilai dan prinsip, Agile dan waterfall, Umpan balik, Kapan Agile kurang cocok |
| Dasar Manajemen Proyek | Memulai proyek dengan tujuan yang disepakati semua orang. | Peran manajer proyek, Siklus hidup proyek, Tujuan dan ruang lingkup, Pemangku kepentingan, Piagam proyek |

### Praktik

| Pelajaran | Isi | Topik |
|---|---|---|
| Scrum | Satu tim, satu sprint, satu tujuan. | Transparansi, inspeksi, adaptasi, Nilai Scrum, Product Owner, Scrum Master, Developers, Sprint dan Sprint Planning, Daily Scrum, Sprint Review dan Retrospective, Product Backlog, Sprint Backlog, Increment |
| Kanban | Membuat pekerjaan terlihat, lalu membatasi yang berjalan. | Papan Kanban, Batas pekerjaan berjalan, Alur dan hambatan, Lead time dan cycle time, Perbaikan berkala |
| User Story dan Estimasi | Menulis kebutuhan yang bisa dikerjakan dan diuji. | Menulis user story, Kriteria penerimaan, Memecah pekerjaan, Story point, Prioritas backlog |
| Perencanaan dan Risiko | Jadwal, anggaran, dan rencana cadangan. | Rincian pekerjaan, Jadwal dan jalur kritis, Anggaran, Daftar risiko, Rencana komunikasi |

### Lanjut

| Pelajaran | Isi | Topik |
|---|---|---|
| Menjalankan Proyek | Memantau kemajuan dan menyampaikan kabar buruk lebih awal. | Melacak kemajuan, Perubahan ruang lingkup, Mutu, Rapat yang berguna, Menutup proyek |
| Manajemen Produk | Memutuskan apa yang dibuat dan apa yang tidak. | Visi produk, Riset masalah, Peta jalan, Metrik, Prioritas, Peluncuran |

Sumber: [The Scrum Guide 2020](https://scrumguides.org/scrum-guide.html), [Google Project Management Certificate, daftar kursus](https://www.coursera.org/professional-certificates/google-project-management)

## Analitik Data

Bertanya, membersihkan, lalu bercerita dengan angka.

### Siapkan

| Pelajaran | Isi | Topik |
|---|---|---|
| Bertanya dengan Data | Mengubah rasa penasaran jadi pertanyaan yang bisa dijawab. | Jenis pertanyaan, Tujuan bisnis, Metrik, Bekerja dengan pemangku kepentingan, Batas data |
| Spreadsheet untuk Analisis | Rumus dan tabel pivot untuk pekerjaan sehari-hari. | Rumus dasar, Pencarian data, Tabel pivot, Validasi, Grafik |
| Membersihkan Data | Dari data kotor ke data yang bisa dipercaya. | Jenis dan sumber data, Data hilang, Duplikat, Format, Mencatat perubahan |

### Analisis

| Pelajaran | Isi | Topik |
|---|---|---|
| SQL untuk Analisis | Mengambil jawaban langsung dari basis data. | Filter dan urutan, Agregasi, Join, Subquery dan CTE, Window function |
| Python untuk Analisis | Analisis yang bisa diulang dengan satu perintah. | Dasar Python, Tabel data, Penggabungan, Grafik, Catatan analisis |

### Sampaikan

| Pelajaran | Isi | Topik |
|---|---|---|
| Visualisasi Data | Memilih grafik yang jujur dan cepat dipahami. | Memilih bentuk grafik, Warna, Label, Dasbor, Grafik yang menyesatkan |
| Studi Kasus Data | Satu analisis lengkap untuk portofolio. | Memilih kasus, Rencana, Analisis, Rekomendasi, Presentasi |

Sumber: [Google Data Analytics Certificate, daftar kursus](https://www.coursera.org/professional-certificates/google-data-analytics)

## Pemasaran Digital

Menemukan pembeli dan membuatnya kembali.

### Dasar

| Pelajaran | Isi | Topik |
|---|---|---|
| Dasar Pemasaran Digital | Dari orang asing sampai jadi pelanggan. | Corong pemasaran, Mengenal audiens, Merek, Kanal digital, Menetapkan tujuan |
| SEO dan Konten | Tulisan yang ditemukan dan memang berguna. | Cara kerja mesin pencari, Riset kata kunci, Struktur halaman, Rencana konten, Mengukur hasil |

### Jangkau

| Pelajaran | Isi | Topik |
|---|---|---|
| Media Sosial | Mengobrol dengan audiens, bukan sekadar mengunggah. | Memilih kanal, Kalender konten, Interaksi, Iklan berbayar, Laporan |
| Email Marketing | Surat yang ditunggu, bukan dibuang. | Daftar penerima dan izin, Segmentasi, Menulis email, Otomatisasi, Metrik |

### Ukur

| Pelajaran | Isi | Topik |
|---|---|---|
| Analitik Pemasaran | Mengetahui usaha mana yang benar-benar bekerja. | Metrik utama, Uji A/B, Atribusi, Anggaran, Laporan |
| Toko Online | Membuka toko dan merawat pelanggannya. | Menyiapkan toko, Foto dan deskripsi produk, Alur checkout, Pengiriman, Loyalitas pelanggan |

Sumber: [Google Digital Marketing and E-commerce Certificate, daftar kursus](https://www.coursera.org/professional-certificates/google-digital-marketing-ecommerce)

## Soft Skill

Yang jarang diajarkan, tetapi selalu ditanyakan saat kerja.

### Diri sendiri

| Pelajaran | Isi | Topik |
|---|---|---|
| Cara Belajar | Belajar lebih sedikit, ingat lebih lama. | Mengingat tanpa melihat, Mengulang berjarak, Mencatat, Fokus, Mengukur pemahaman |
| Manajemen Waktu | Tugas selesai tanpa begadang tiap minggu. | Prioritas, Rencana mingguan, Memecah tugas, Menunda, Istirahat |
| Berpikir Kritis | Menguji klaim sebelum mempercayainya. | Klaim dan bukti, Bias, Sesat pikir, Menilai sumber, Mengambil keputusan |

### Bersama orang

| Pelajaran | Isi | Topik |
|---|---|---|
| Komunikasi | Menyampaikan maksud tanpa membuat salah paham. | Mendengarkan, Bertanya, Umpan balik, Pesan tertulis, Percakapan sulit |
| Presentasi | Bicara di depan orang dengan alur yang jelas. | Mengenal pendengar, Menyusun cerita, Slide, Suara dan tubuh, Tanya jawab |
| Kerja Tim | Kerja kelompok yang benar-benar dikerjakan kelompok. | Peran, Kesepakatan kerja, Konflik, Rapat, Evaluasi |

### Dunia kerja

| Pelajaran | Isi | Topik |
|---|---|---|
| Menulis Profesional | Email, laporan, dan proposal yang dibaca sampai habis. | Tujuan tulisan, Struktur, Email, Laporan, Menyunting |
| Kepemimpinan | Mengajak orang bergerak ke arah yang sama. | Memberi arah, Membagi tugas, Memotivasi, Mengambil keputusan, Memberi contoh |
| Negosiasi | Mencari kesepakatan yang adil bagi kedua pihak. | Persiapan, Kepentingan, Alternatif, Menawar, Menutup kesepakatan |
