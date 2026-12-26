import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Async } from "../../components/Async.tsx";
import { Cek } from "../../components/Cek.tsx";
import { GambarBab } from "../../components/gambar/Gambar.tsx";
import { Markdown, type Heading } from "../../components/Markdown.tsx";
import { useContent } from "../../content/loaders.ts";
import type { Subject } from "../../content/subjects.ts";
import { progress, useSubjectProgress } from "../../progress/hooks.ts";
import { useSubject } from "../../subject/context.ts";
import { NotFoundPage } from "../NotFoundPage.tsx";

const CEK = 3;

/** Tiga soal dari topik bab ini, yang belum pernah benar didahulukan. Pilihannya dikunci selama bab terbuka. */
function CekPaham({ subject, topik }: { subject: Subject; topik: string }) {
  const p = useSubjectProgress(subject.slug);
  const state = useContent(subject.slug, "pg");
  const [first] = useState(p.pg);
  if (state.status !== "ready") return null;
  const all = state.data.filter((q) => q.topik === topik);
  const items = [...all].sort((a, b) => Number(first[a.id] === "ok") - Number(first[b.id] === "ok")).slice(0, CEK);
  if (items.length === 0) return null;
  return (
    <section className="cek no-print" aria-label="Cek paham">
      <Cek slug={subject.slug} items={items} head={<p><b>Cek paham sebelum lanjut</b></p>}
        after={<Link className="btn btn-outline" to={`/${subject.path}/latihan/pg?topik=${encodeURIComponent(topik)}`}>Semua {all.length} soal topik ini</Link>} />
    </section>
  );
}

/** Bagian yang sedang dibaca, untuk ditandai di daftar isi. */
function useReading(headings: Heading[]): string {
  const [at, setAt] = useState("");
  useEffect(() => {
    const ids = headings.filter((h) => h.level === 2).map((h) => h.id);
    const find = () => {
      let now = "";
      for (const id of ids) if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 160) now = id;
      setAt(now);
    };
    find();
    window.addEventListener("scroll", find, { passive: true });
    return () => window.removeEventListener("scroll", find);
  }, [headings]);
  return at;
}

export default function MateriPage() {
  const { slug = "" } = useParams();
  const go = useNavigate();
  const { subject, entry } = useSubject();
  const p = useSubjectProgress(subject.slug);
  const state = useContent(subject.slug, "materi");
  const [headings, setHeadings] = useState<Heading[]>([]);
  const top = useRef<HTMLHeadingElement>(null);
  const reading = useReading(headings);

  const index = entry.materi.findIndex((m) => m.slug === slug);
  useEffect(() => { window.scrollTo(0, 0); top.current?.focus({ preventScroll: true }); }, [slug]);
  if (index < 0) return <NotFoundPage />;

  const meta = entry.materi[index]!;
  const prev = entry.materi[index - 1];
  const next = entry.materi[index + 1];
  const done = Boolean(p.materi[slug]);
  const base = `/${subject.path}`;

  const finish = () => {
    if (!done) progress.toggleMateri(subject.slug, slug);
    if (next) void go(`${base}/materi/${next.slug}`);
  };
  const toc = headings.filter((h) => h.level === 2);

  return (
    <>
    <header className="bab-top">
      <div>
        <p>Bab {index + 1} dari {entry.materi.length}, {meta.menit} menit baca{done && ", sudah selesai"}</p>
        <h1 ref={top} tabIndex={-1}>{meta.judul}</h1>
        {meta.ringkas && <p className="lead">{meta.ringkas}</p>}
      </div>
      <GambarBab subject={subject.slug} bab={slug} />
    </header>
    <div className="baca">
      <article>
        {toc.length > 1 && (
          <details className="baca-isi no-print">
            <summary>Isi bab ini</summary>
            <ul>{toc.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ul>
          </details>
        )}

        <Async state={state}>
          {(docs) => {
            const doc = docs.find((d) => d.slug === slug);
            return doc ? <Markdown md={doc.md.replace(/^# .+\n/, "")} className="baca-teks" onHeadings={setHeadings} /> : <p>Bab tidak ditemukan.</p>;
          }}
        </Async>

        {meta.topik && <CekPaham key={slug} subject={subject} topik={meta.topik} />}

        <div className="baca-akhir no-print">
          <h2>{done ? "Bab ini sudah selesai." : "Sudah paham isinya?"}</h2>
          <p>{next ? <>Berikutnya: {next.judul}, {next.menit} menit.</> : "Ini bab terakhir. Saatnya menguji diri."}</p>
          <div className="course-go">
            {(next || !done) && <button type="button" className="btn btn-primary" onClick={finish}>{next ? (done ? `Lanjut ke bab ${index + 2}` : `Selesai, lanjut ke bab ${index + 2}`) : "Tandai selesai"}</button>}
            {subject.features.includes("pg") && <Link className={`btn ${next || !done ? "btn-outline" : "btn-primary"}`} to={`${base}/latihan/pg?mulai=10`}>Latihan 10 soal</Link>}
            {done && <button type="button" className="btn btn-ghost" onClick={() => progress.toggleMateri(subject.slug, slug)}>Batalkan tanda selesai</button>}
          </div>
          {prev && <p className="!mt-6"><Link className="link" to={`${base}/materi/${prev.slug}`}>Kembali ke bab {index}: {prev.judul}</Link></p>}
        </div>
      </article>

      {toc.length > 1 && (
        <nav aria-label="Di bab ini" className="baca-toc no-print">
          <h2>Di bab ini</h2>
          <ul>{toc.map((h) => <li key={h.id}><a href={`#${h.id}`} aria-current={h.id === reading ? "location" : undefined}>{h.text}</a></li>)}</ul>
        </nav>
      )}
    </div>
    </>
  );
}
