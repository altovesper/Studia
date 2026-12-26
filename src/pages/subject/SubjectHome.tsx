import type { CSSProperties } from "react";
import { Link } from "react-router";
import { BabList, columnsFor } from "../../components/BabList.tsx";
import { Cek } from "../../components/Cek.tsx";
import { Chapters } from "../../components/Chapters.tsx";
import { Cover } from "../../components/Cover.tsx";
import { GambarHari, GambarLatihan } from "../../components/gambar/Gambar.tsx";
import { KotakSoal } from "../../components/Kotak.tsx";
import { useContent } from "../../content/loaders.ts";
import type { Pg } from "../../content/schema.ts";
import { nextChapter } from "../../lib/last.ts";
import { progress, useSubjectProgress } from "../../progress/hooks.ts";
import type { SubjectProgress } from "../../progress/schema.ts";
import { navCount, navFor } from "../../subject/nav.ts";
import { useSubject } from "../../subject/context.ts";

const ABOUT: Record<string, string> = {
  pg: "Pembahasan muncul setelah tiap jawaban",
  isian: "Jawab singkat, lalu cocokkan",
  esai: "Dinilai sendiri dengan rubrik",
  coding: "Tulis program sesuai soal",
  refactor: "Rapikan kode tanpa mengubah hasilnya",
  diagram: "Gambar relasi antarclass",
  kasus: "Kode panjang yang perlu dibenahi",
  kartu: "Hafalkan istilah dengan membalik kartu",
  kuis: "Tebak istilah dari contohnya",
  kamus: "Cari arti dan pembeda istilah",
  "alat-diagram": "Ketik Mermaid, lihat hasilnya",
  ujian: "Pakai waktu, seperti ujian",
};

function Topics({ pg, p, base }: { pg: Pg[]; p: SubjectProgress; base: string }) {
  const topics = [...new Set(pg.map((q) => q.topik))];
  return (
    <section className="band" aria-labelledby="topik-judul">
      <div className="band-top">
        <h2 id="topik-judul">Penguasaan topik</h2>
        <p>Satu kotak satu soal. Kotaknya terisi setelah kamu menjawab benar.</p>
      </div>
      <ul className="topik">
        {topics.map((t) => {
          const marks = pg.filter((q) => q.topik === t).map((q) => p.pg[q.id]);
          const ok = marks.filter((m) => m === "ok").length;
          return (
            <li key={t}>
              <Link to={`${base}/latihan/pg?topik=${encodeURIComponent(t)}`}>
                <b>{t}</b><small>{ok}/{marks.length}</small>
                <KotakSoal ok={ok} no={marks.filter((m) => m === "no").length} total={marks.length} />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default function SubjectHome() {
  const { subject, entry } = useSubject();
  const p = useSubjectProgress(subject.slug);
  const pgState = useContent(subject.slug, "pg");
  const base = `/${subject.path}`;
  const has = (f: string) => subject.features.includes(f as never);
  const next = nextChapter(subject, p);
  const verb = !next?.started ? "Mulai" : next.allRead ? "Ulangi" : "Lanjut";
  const lastExam = p.ujian[p.ujian.length - 1];
  const read = entry.materi.filter((m) => p.materi[m.slug]).length;
  const left = entry.materi.filter((m) => !p.materi[m.slug]).reduce((n, m) => n + m.menit, 0);
  const solved = navFor(subject).filter((it) => it.feature !== "materi" && it.feature !== "kasus").reduce((n, it) => n + (navCount(it.feature, p, entry)?.done ?? 0), 0);

  const drills = navFor(subject).filter((it) => it.feature !== "materi").map((it) => {
    const c = navCount(it.feature, p, entry);
    const text = it.feature === "kuis" && p.kuis.plays > 0 ? `Terbaik ${p.kuis.best}/10`
      : it.feature === "ujian" ? (lastExam ? `Nilai ${lastExam.score}` : entry.ujian ? `${entry.ujian.durasiMenit} menit` : "")
      : c && c.total > 0 ? (c.done > 0 ? `${c.done}/${c.total}` : `${c.total} ${it.feature === "kasus" ? "kasus" : "soal"}`) : "";
    return { it, text };
  });

  return (
    <div style={{ "--c": subject.color } as CSSProperties}>
      <section className="sub-top">
        <div>
          <h1>{subject.title}</h1>
          <p>{subject.tagline}</p>
          <div className="course-go">
            {next && <Link className="btn btn-ink" to={`${base}/materi/${next.slug}`}>{verb} bab {next.index + 1}</Link>}
            {has("pg") && <Link className="btn btn-on" to={`${base}/latihan/pg?mulai=10`}>Latihan 10 soal</Link>}
          </div>
          <div className="sub-maju">
            <Chapters done={entry.materi.map((m) => Boolean(p.materi[m.slug]))} />
            <dl>
              <div><dt>Bab selesai</dt><dd>{read}<small> dari {entry.materi.length}</small></dd></div>
              <div><dt>Soal benar</dt><dd>{solved}<small> dari {entry.stats.soal}</small></dd></div>
              <div><dt>Sisa bacaan</dt><dd>{left}<small> menit</small></dd></div>
            </dl>
          </div>
        </div>
        <Cover subject={subject} />
      </section>

      <section className="band" aria-labelledby="bab-judul">
        <div className="band-top">
          <h2 id="bab-judul">{entry.materi.length} bab, urut dari dasar</h2>
          <p>{read > 0 ? "Bab yang sudah selesai berwarna penuh." : "Mulai dari bab pertama, atau langsung ke bab yang kamu butuhkan."}</p>
        </div>
        <BabList subject={subject} />
      </section>

      <section className="band is-kertas" aria-labelledby="latihan-judul">
        <div className="band-top">
          <h2 id="latihan-judul">Latihan</h2>
          <p>Pilih cara mengujimu. Semua hasilnya masuk ke rapor.</p>
        </div>
        <ul className={`latihan ${drills.length % 4 === 3 ? "is-lebar" : ""}`} style={{ "--cols": drills.length % 4 === 3 ? 4 : columnsFor(drills.length) } as CSSProperties}>
          {drills.map(({ it, text }) => (
            <li key={it.to}>
              <Link to={`${base}/${it.to}`}><GambarLatihan jenis={it.feature} /><span><b>{it.label}</b><span>{ABOUT[it.feature]}</span>{text && <small>{text}</small>}</span></Link>
            </li>
          ))}
        </ul>
      </section>

      {entry.coba.length > 0 && (
        <section className="band coba" aria-label="Coba soal">
          <Cek slug={subject.slug} items={entry.coba} head={<p><b>Coba soalnya</b></p>} after={<Link to={`${base}/latihan/pg?mulai=10`} className="btn btn-primary">Lanjut 10 soal</Link>} />
        </section>
      )}

      {has("pg") && pgState.status === "ready" && <div className="is-kertas"><Topics pg={pgState.data} p={p} base={base} /></div>}

      {entry.rencana.length > 0 && (
        <section className="band" aria-labelledby="rencana-judul">
          <div className="band-top">
            <h2 id="rencana-judul">Rencana {entry.rencana.length} hari sebelum ujian</h2>
            <p>Centang hari yang sudah lewat.</p>
          </div>
          <ol className="pekan is-cek">
            {entry.rencana.map((d, i) => {
              const done = Boolean(p.rencana[String(i)]);
              return (
                <li key={d.hari} className={done ? "is-done" : ""}>
                  <GambarHari subject={subject.slug} tautan={d.tautan} />
                  <label><input type="checkbox" checked={done} onChange={() => progress.togglePlan(subject.slug, i)} /><h3>{d.hari}</h3></label>
                  <p>{d.isi}</p>
                  <p>{d.tautan.map((t) => <Link key={t.ke} to={`${base}/${t.ke}`} className="link">{t.label}</Link>)}</p>
                </li>
              );
            })}
          </ol>
        </section>
      )}
    </div>
  );
}
