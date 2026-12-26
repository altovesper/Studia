import { useState } from "react";
import { Link } from "react-router";
import { PromoDialog } from "../components/PromoDialog.tsx";
import { subjects } from "../content/subjects.ts";

const CONTRIBUTE = `mailto:works.scripta@gmail.com?subject=${encodeURIComponent("Koreksi atau mata kuliah baru untuk Studia")}`;

export function Footer() {
  const [open, setOpen] = useState(false);
  const link = "inline-block py-1.5 decoration-white/40 underline underline-offset-3 hover:text-marker";
  return (
    <footer className="no-print bg-navy text-white [&_:focus-visible]:outline-marker">
      <div className="wrap grid gap-x-12 gap-y-10 pb-12 pt-[clamp(44px,5vw,80px)] sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <img src="/studia-dark.svg" alt="Studia" width={176} height={56} className="h-14 w-auto" />
          <p className="mt-5 max-w-[40ch] text-[19px]">Baca satu bab hari ini, lalu jawab sepuluh soalnya.</p>
          <Link to="/" className="btn mt-5 bg-marker text-ink hover:bg-[#fff0a0]">Pilih pelajaran</Link>
        </div>
        <nav aria-label="Mata kuliah">
          <h2 className="text-[19px] font-bold">Belajar</h2>
          <ul className="mt-2">{subjects.filter((s) => s.status === "ready").slice(0, 5).map((s) => <li key={s.slug}><Link className={link} to={`/${s.path}`}>{s.title}</Link></li>)}<li><Link className={link} to="/#semua">Semua pelajaran</Link></li></ul>
        </nav>
        <div>
          <h2 className="text-[19px] font-bold">Studia</h2>
          <ul className="mt-2">
            <li><Link className={link} to="/progres">Rapor</Link></li>
            <li><Link className={link} to="/tentang">Tentang Studia</Link></li>
            <li><a className={link} href={CONTRIBUTE}>Kirim koreksi atau materi</a></li>
          </ul>
        </div>
        <div>
          <h2 className="text-[19px] font-bold">Pembuat</h2>
          <ul className="mt-2">
            <li><button type="button" className={`${link} cursor-pointer`} onClick={() => setOpen(true)}>Kenalan dengan SCRIPTA</button></li>
            <li><a className={link} href="https://scripta.web.id" target="_blank" rel="noopener noreferrer">scripta.web.id</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-wrap items-center gap-x-5 gap-y-3 pb-10 text-[16px] text-[#c9d3e6]">
        <img src="/scripta.png" alt="" width={48} height={48} className="size-12 object-contain" />
        <p className="max-w-[90ch]">Dibangun oleh SCRIPTA Team. Materi diringkas dengan kata sendiri dari bahan kuliah, untuk belajar pribadi dan bersama teman.</p>
      </div>
      <PromoDialog open={open} onClose={() => setOpen(false)} />
    </footer>
  );
}
