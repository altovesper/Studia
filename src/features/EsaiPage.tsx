import { useState } from "react";
import { Async } from "../components/Async.tsx";
import { Markdown } from "../components/Markdown.tsx";
import { PageHeader } from "../components/PageHeader.tsx";
import { useContent } from "../content/loaders.ts";
import type { Esai } from "../content/schema.ts";
import { pct } from "../lib/random.ts";
import { progress, useSubjectProgress } from "../progress/hooks.ts";
import { useSubject } from "../subject/context.ts";
import { Exercise, Pager, Pick } from "./ui.tsx";

const LEVELS = ["", "Mudah", "Menengah", "Susah"];

function Rubric({ slug, item, mark }: { slug: string; item: Esai; mark: "ok" | "no" | undefined }) {
  const [got, setGot] = useState<Set<number>>(new Set());
  const total = item.rubrik.reduce((s, r) => s + r.poin, 0);
  const score = item.rubrik.reduce((s, r, i) => s + (got.has(i) ? r.poin : 0), 0);
  const toggle = (i: number) => setGot((g) => { const n = new Set(g); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  return (
    <div className="space-y-3">
      <h3 className="text-[22px] font-bold">Nilai jawabanmu</h3>
      <p className="text-[15px] text-muted">Centang tiap butir yang sudah ada di jawabanmu. Jangan menebak: butir yang hanya setengah benar tidak dicentang.</p>
      <ul className="space-y-1.5">
        {item.rubrik.map((r, i) => (
          <li key={i}>
            <label className="flex cursor-pointer items-start gap-2.5 text-[16px]">
              <input type="checkbox" className="mt-1 size-4 accent-ink" checked={got.has(i)} onChange={() => toggle(i)} />
              <span className="flex-1">{r.teks}</span>
              <span className="text-[16px] tabular-nums text-muted">{r.poin}</span>
            </label>
          </li>
        ))}
      </ul>
      <p className="tabular-nums" role="status">Skor: <b>{score}/{total}</b> ({pct(score, total)}%)</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={mark === "ok"} className={`btn ${mark === "ok" ? "btn-ink" : "btn-outline"}`} onClick={() => progress.setMark(slug, "esai", item.id, "ok")}>Sudah menguasai</button>
        <button type="button" aria-pressed={mark === "no"} className={`btn ${mark === "no" ? "btn-ink" : "btn-outline"}`} onClick={() => progress.setMark(slug, "esai", item.id, "no")}>Perlu diulang</button>
      </div>
    </div>
  );
}

export default function EsaiPage() {
  const { subject } = useSubject();
  const p = useSubjectProgress(subject.slug);
  const state = useContent(subject.slug, "esai");
  const [topic, setTopic] = useState("Semua");
  const [level, setLevel] = useState("Semua");
  const [jenis, setJenis] = useState("Semua");
  return (
    <>
      <PageHeader title="Esai" gambar="esai">Tulis jawabanmu di kertas dulu, lalu nilai sendiri dengan rubrik. Kuncinya hanya contoh jawaban.</PageHeader>
      <Async state={state}>
        {(items) => {
          const ok = Object.values(p.esai).filter((v) => v === "ok").length;
          const shown = items.filter((q) => (topic === "Semua" || q.topik === topic) && (level === "Semua" || LEVELS[q.level] === level) && (jenis === "Semua" || q.jenis === jenis));
          return (
            <>
              <div className="saring">
                <Pick label="Topik" value={topic} onChange={setTopic} options={[...new Set(items.map((q) => q.topik))]} all="Semua topik" />
                <Pick label="Tingkat" value={level} onChange={setLevel} options={LEVELS.slice(1)} all="Semua tingkat" />
                <Pick label="Jenis" value={jenis} onChange={setJenis} options={[...new Set(items.map((q) => q.jenis))]} all="Semua jenis" />
                <p>{ok} dari {items.length} dikuasai</p>
              </div>
              <Pager items={shown} mark={(q) => p.esai[q.id]}>
                {(q) => (
                  <Exercise id={q.id} meta={`${q.topik}, ${q.jenis.toLowerCase()}, ${LEVELS[q.level]?.toLowerCase()}, sekitar ${q.waktu} menit`} revealLabel="Lihat kunci dan rubrik"
                    answer={
                      <>
                        <h3 className="text-[22px] font-bold">Contoh jawaban</h3>
                        <Markdown md={q.kunci} />
                        <Rubric slug={subject.slug} item={q} mark={p.esai[q.id]} />
                      </>
                    }>
                    <Markdown md={q.soal} />
                  </Exercise>
                )}
              </Pager>
            </>
          );
        }}
      </Async>
    </>
  );
}
