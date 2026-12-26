import { useState } from "react";
import { Link } from "react-router";
import { Async } from "../components/Async.tsx";
import { Code } from "../components/Code.tsx";
import { Meter } from "../components/Meter.tsx";
import { Options } from "../components/Options.tsx";
import { PageHeader } from "../components/PageHeader.tsx";
import { useContent } from "../content/loaders.ts";
import type { Kamus } from "../content/schema.ts";
import { subjectUrl } from "../content/subjects.ts";
import { progress } from "../progress/hooks.ts";
import { useSubject } from "../subject/context.ts";
import { buildQuiz, quizVerdict, type QuizItem } from "./quiz.ts";

function Quiz({ slug, kamus }: { slug: string; kamus: Kamus[] }) {
  const [items, setItems] = useState<QuizItem[]>(() => buildQuiz(kamus));
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<Kamus[]>([]);
  const [done, setDone] = useState(false);
  const size = items.length;

  function pick(k: number) {
    const it = items[i];
    if (!it || picked !== null) return;
    setPicked(k);
    if (it.options[k] === it.entry) setScore((s) => s + 1); else setMissed((m) => [...m, it.entry]);
  }
  function next() {
    if (i === size - 1) { progress.recordQuiz(slug, score); setDone(true); return; }
    setI(i + 1); setPicked(null);
  }
  function again() { setItems(buildQuiz(kamus)); setI(0); setPicked(null); setScore(0); setMissed([]); setDone(false); }

  if (done) {
    return (
      <div>
        <p className="angka">{score}<span className="text-[.45em] text-muted"> dari {size}</span></p>
        <p className="mt-3 max-w-[52ch] text-[20px]">{quizVerdict(score, size)}</p>
        <div className="course-go">
          <button type="button" className="btn btn-primary" onClick={again}>Main lagi</button>
          <Link className="btn btn-outline" to={`${subjectUrl(slug)}/kamus`}>Buka kamus</Link>
        </div>
        {missed.length > 0 && (
          <section className="mt-12 max-w-[74ch]">
            <h2 className="text-[26px] font-bold">Yang masih tertukar</h2>
            <dl className="mt-3">{missed.map((m) => <div key={m.nama} className="border-b border-line py-3"><dt className="font-bold">{m.nama}</dt><dd>{m.pembeda}</dd></div>)}</dl>
          </section>
        )}
      </div>
    );
  }

  const it = items[i];
  if (!it) return null;
  return (
    <div className="max-w-[860px]">
      <div className="mb-3 flex items-center gap-3 tabular-nums"><b className="text-[19px]">Soal {i + 1} dari {size}</b><span className="ml-auto text-muted">{score} benar</span></div>
      <Meter done={i + 1} total={size} />
      <div className="my-6 overflow-hidden rounded-xl border border-line"><Code code={it.entry.snippet} label="Potongan kode" /></div>
      <p className="mb-4 text-[22px] font-bold">Istilah apa yang paling cocok?</p>
      <Options key={i} opts={it.options.map((o) => o.nama)} picked={picked} answer={picked === null ? undefined : it.options.indexOf(it.entry)} onPick={pick} />
      <div className="pg-kaki">
        <div role="status">{picked !== null && <><b>{it.options[picked] === it.entry ? "Benar." : `Belum tepat, ini ${it.entry.nama}.`}</b> {it.entry.ciri}</>}</div>
        {picked !== null && <button type="button" className="btn btn-primary" onClick={next} autoFocus>{i === size - 1 ? "Lihat hasil" : "Soal berikutnya"}</button>}
      </div>
    </div>
  );
}

export default function KuisPage() {
  const { subject } = useSubject();
  const state = useContent(subject.slug, "kamus");
  return (
    <>
      <PageHeader title="Kuis tebak" gambar="kuis">Sepuluh contoh, satu istilah tiap soal.</PageHeader>
      <Async state={state}>{(k) => <Quiz slug={subject.slug} kamus={k} />}</Async>
    </>
  );
}
