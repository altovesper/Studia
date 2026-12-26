import { useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { catalogOf } from "../../content/catalog.ts";
import type { Subject } from "../../content/subjects.ts";
import { lastSubject, nextChapter } from "../../lib/last.ts";
import { emptySubject } from "../../progress/model.ts";
import { useProgressFile } from "../../progress/hooks.ts";
import { Chapters } from "../Chapters.tsx";
import { Cover } from "../Cover.tsx";

function Course({ subject, big }: { subject: Subject; big: boolean }) {
  const file = useProgressFile();
  const p = file.subjects[subject.slug] ?? emptySubject();
  const { materi, stats } = catalogOf(subject.slug);
  const next = nextChapter(subject, p);
  const verb = !next?.started ? "Mulai" : next.allRead ? "Ulangi" : "Lanjut";
  return (
    <article className={`course ${big ? "is-big" : ""}`} style={{ "--c": subject.color } as CSSProperties}>
      <Cover subject={subject} />
      <div className="course-text">
        <h2><Link to={`/${subject.path}`}>{subject.title}</Link></h2>
        <p>{subject.tagline}</p>
        <p className="course-meta"><Chapters done={materi.map((m) => Boolean(p.materi[m.slug]))} /><span>{stats.materi} bab dan {stats.soal} soal</span></p>
        <div className="course-go">
          {next && <Link className="btn btn-ink" to={`/${subject.path}/materi/${next.slug}`} aria-label={`${verb} bab ${next.index + 1} ${subject.title}`}>{verb} bab {next.index + 1}</Link>}
          <Link className="btn btn-on" to={`/${subject.path}/latihan/pg?mulai=10`} aria-label={`Latihan 10 soal ${subject.title}`}>Latihan 10 soal</Link>
        </div>
      </div>
    </article>
  );
}

/** Pelajaran yang sudah siap. Yang terakhir dibuka selalu di depan dan paling besar. */
export function Shelf({ subjects }: { subjects: readonly Subject[] }) {
  const [last] = useState(lastSubject);
  const ready = subjects.filter((s) => s.status === "ready");
  const list = [...ready].sort((a, b) => Number(b.slug === last) - Number(a.slug === last));
  return (
    <section className="shelf">
      <div className="shelf-top">
        <h1>Mau belajar apa hari ini?</h1>
        <p>Baca satu bab, lalu uji dirimu dengan soalnya. Gratis dan tanpa akun.</p>
      </div>
      <div className="shelf-grid">{list.map((s, i) => <Course key={s.slug} subject={s} big={i === 0} />)}</div>
    </section>
  );
}
