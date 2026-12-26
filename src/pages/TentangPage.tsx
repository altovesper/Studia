import { PageHeader } from "../components/PageHeader.tsx";

export function TentangPage() {
  return (
    <section className="wrap py-[clamp(28px,3.4vw,60px)]">
      <PageHeader title="Apa itu Studia?" />
      <p className="tentang-buka">Studia adalah tempat belajar dari SCRIPTA Team. Tiap mata kuliah punya materi ringkas, latihan bertingkat, dan simulasi ujian dalam satu tempat.</p>
      <div className="prose-studia tentang">
        <div>
          <h2>Tanpa akun, tanpa server</h2>
          <p>Studia berupa situs statis. Progresmu tersimpan di browser perangkat ini, bukan di server. Kamu bisa mengekspor dan mengimpornya di halaman Rapor.</p>
        </div>
        <div>
          <h2>Bagaimana isinya diperiksa</h2>
          <p>Materi dan soal disimpan sebagai berkas teks. Setiap kali situs dibangun, semua soal diperiksa: kunci di luar pilihan atau nomor ganda menghentikan prosesnya.</p>
        </div>
        <div>
          <h2>Pelajaran yang baru berupa silabus</h2>
          <p>Sebagian besar pelajaran di halaman depan belum punya materi dan soal. Silabusnya disusun dari kurikulum kampus dan panduan terbuka yang ditautkan di tiap halaman, kecuali Soft Skill yang masih rancangan kami.</p>
        </div>
        <div>
          <h2>Yang sengaja tidak dibuat</h2>
          <p>Tidak ada papan peringkat, dan esai tidak dinilai otomatis: kamu menilainya sendiri dengan contoh jawaban. Studia juga tidak menggantikan kuliah. Bahan dari dosenmu tetap yang utama.</p>
        </div>
        <div>
          <h2>Materi</h2>
          <p>Materi disusun ringkas dengan kata sendiri dari bahan kuliah, untuk belajar pribadi dan bersama teman. Kalau menemukan kesalahan di materi atau kunci, kabari kami lewat email di bawah.</p>
        </div>
        <div>
          <h2>Hubungi kami</h2>
          <p>Ide mata kuliah baru, koreksi, atau project lain: <a href="mailto:works.scripta@gmail.com">works.scripta@gmail.com</a>. Situs kami: <a href="https://scripta.web.id" target="_blank" rel="noopener noreferrer">scripta.web.id</a>.</p>
        </div>
      </div>
    </section>
  );
}
