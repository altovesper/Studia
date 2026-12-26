import type { CSSProperties } from "react";
import { Link, Navigate, useParams } from "react-router";
import { entri, findEntri, tempat, type Entri } from "../content/kurikulum/index.ts";
import { NotFoundPage } from "./NotFoundPage.tsx";

function Near({ title, list }: { title: string; list: readonly Entri[] }) {
  if (list.length === 0) return null;
  return (
    <section className="sub-near">
      <h2>{title}</h2>
      <ul className="mt-3">{list.map((e) => <li key={e.slug}><Link to={e.url} style={{ "--c": e.warna } as CSSProperties}>{e.judul}{e.subject && ", sudah lengkap"}</Link></li>)}</ul>
    </section>
  );
}

/** Tempat bagi pelajaran yang materinya belum ditulis: silabus, jalur belajar, dan bagian yang akan diisi. */
export function SilabusPage() {
  const e = findEntri(useParams().slug ?? "");
  if (!e) return <NotFoundPage />;
  if (e.subject) return <Navigate to={e.url} replace />;
  const before = e.dasar.map(findEntri).filter((x): x is Entri => Boolean(x));
  const after = entri.filter((x) => x.dasar.includes(e.slug));
  const same = entri.filter((x) => x.bidang === e.bidang && x.tahap === e.tahap && x !== e).slice(0, 3);
  const mail = `mailto:works.scripta@gmail.com?subject=${encodeURIComponent(`Materi ${e.judul} untuk Studia`)}`;

  return (
    <article style={{ "--c": e.warna } as CSSProperties}>
      <div className="silabus-top">
        <Link to="/#semua" className="font-semibold underline underline-offset-4">Semua pelajaran</Link>
        <h1>{e.judul}</h1>
        <p>{e.isi}</p>
        <p>{tempat(e)}{e.bidang.jenjang === "Semester" && `, ${e.sks} SKS${e.pilihan ? ", pilihan" : ""}`}</p>
      </div>
      <div className="sub-body silabus-body">
        <section>
          <h2>Yang akan dipelajari</h2>
          <ol className="topik-list">{e.topik.map((t, i) => <li key={t}><b>{i + 1}</b>{t}</li>)}</ol>
          <div className="note mt-10 max-w-[70ch]">
            <p className="text-[19px] font-bold">Materi dan soalnya belum diisi.</p>
            <p className="mt-1">Setiap topik di atas akan menjadi satu bab, lengkap dengan kamus, kartu, pilihan ganda, isian, dan esai. Punya catatan kuliah yang boleh dipakai? <a className="font-semibold underline underline-offset-4" href={mail}>Kirim ke SCRIPTA</a>.</p>
          </div>
        </section>
        <div className="space-y-10">
          <Near title="Pelajari dulu" list={before} />
          <Near title="Lanjut ke" list={after} />
          {before.length + after.length === 0 && <Near title={e.bidang.jenjang === "Semester" ? "Di semester yang sama" : "Di tahap yang sama"} list={same} />}
          {e.bidang.sumber.length > 0 && (
            <section>
              <h2>Sumber susunan</h2>
              <ul className="mt-2">{e.bidang.sumber.map((s) => <li key={s.url} className="py-1.5 leading-snug"><a className="link" href={s.url} target="_blank" rel="noopener noreferrer">{s.judul}</a></li>)}</ul>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
