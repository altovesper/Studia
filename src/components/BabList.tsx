import type { CSSProperties } from "react";
import { Link } from "react-router";
import { catalogOf } from "../content/catalog.ts";
import type { Subject } from "../content/subjects.ts";
import { nextChapter } from "../lib/last.ts";
import { useSubjectProgress } from "../progress/hooks.ts";
import { GambarBab } from "./gambar/Gambar.tsx";
import { Icon } from "./Icon.tsx";

/** Jumlah kolom yang baris terakhirnya paling penuh, supaya tidak ada bab yang tersisa sendirian. */
export function columnsFor(n: number): number {
  return [4, 5, 3].reduce((best, c) => ((c - (n % c)) % c < (best - (n % best)) % best ? c : best));
}

/** Bab yang dibaca berikutnya tampil besar beserta isinya, sisanya berurutan di bawah. Bab yang selesai berwarna penuh. */
export function BabList({ subject }: { subject: Subject }) {
  const p = useSubjectProgress(subject.slug);
  const { materi } = catalogOf(subject.slug);
  const next = nextChapter(subject, p);
  const now = next && materi[next.index];
  const rest = materi.map((m, i) => ({ m, i })).filter(({ i }) => i !== next?.index);
  const url = (slug: string) => `/${subject.path}/materi/${slug}`;
  return (
    <>
      {now && next && (
        <article className="bab-kini">
          <div className="bab-gambar"><GambarBab subject={subject.slug} bab={now.slug} /></div>
          <div className="bab-kini-isi">
            <p>Bab {next.index + 1}, {now.menit} menit baca</p>
            <h3>{now.judul}</h3>
            {now.ringkas && <p className="lead">{now.ringkas}</p>}
            {now.isi.length > 0 && <ul>{now.isi.map((t) => <li key={t}>{t}</li>)}</ul>}
            <Link className="btn btn-primary" to={url(now.slug)}>{next.allRead ? "Baca ulang" : "Baca bab ini"}</Link>
          </div>
        </article>
      )}
      <ol className="bab" style={{ "--cols": columnsFor(rest.length) } as CSSProperties}>
        {rest.map(({ m, i }) => {
          const done = Boolean(p.materi[m.slug]);
          return (
            <li key={m.slug} value={i + 1}>
              <Link to={url(m.slug)} className={done ? "is-done" : ""}>
                <span className="bab-gambar"><GambarBab subject={subject.slug} bab={m.slug} /></span>
                <span className="bab-judul"><b>{i + 1}</b><span><span className={done ? "swipe" : ""}>{m.judul}</span></span></span>
                {m.ringkas && <span className="bab-ringkas">{m.ringkas}</span>}
                <small>{done ? <><Icon name="check" size={18} /> Selesai</> : `${m.menit} menit`}</small>
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}
