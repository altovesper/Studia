import { useState } from "react";
import { Link } from "react-router";
import { Async } from "../components/Async.tsx";
import { FileViewer } from "../components/FileViewer.tsx";
import { Code } from "../components/Code.tsx";
import { Markdown } from "../components/Markdown.tsx";
import { Mermaid } from "../components/Mermaid.tsx";
import { PageHeader } from "../components/PageHeader.tsx";
import { useContent } from "../content/loaders.ts";
import { progress, useSubjectProgress } from "../progress/hooks.ts";
import { useSubject } from "../subject/context.ts";
import { DoneToggle, Exercise, OutputBox, Pager, Pick } from "./ui.tsx";

const LEVEL = ["", "hafalan", "pemahaman", "penerapan"];

export function IsianPage() {
  const { subject } = useSubject();
  const p = useSubjectProgress(subject.slug);
  const state = useContent(subject.slug, "isian");
  const [topic, setTopic] = useState("Semua");
  const mark = (id: string, v: "ok" | "no") => progress.setMark(subject.slug, "isian", id, v);
  return (
    <>
      <PageHeader title="Isian" gambar="isian">Jawab dulu di kepala atau di kertas, baru buka kunci dan nilai dirimu.</PageHeader>
      <Async state={state}>
        {(items) => {
          const ok = Object.values(p.isian).filter((v) => v === "ok").length;
          return (
            <>
              <div className="saring">
                <Pick label="Topik" value={topic} onChange={setTopic} options={[...new Set(items.map((q) => q.topik))]} all="Semua topik" />
                <p>{ok} dari {items.length} sudah benar</p>
              </div>
              <Pager items={items.filter((q) => topic === "Semua" || q.topik === topic)} mark={(q) => p.isian[q.id]}>
                {(q) => (
                  <Exercise id={q.id} meta={`${q.topik}, ${LEVEL[q.level]}`} revealLabel="Lihat jawaban"
                    answer={
                      <>
                        <p className="text-[22px] font-bold"><span className="swipe swipe-in">{q.a}</span></p>
                        <p>{q.e}</p>
                        <div className="flex flex-wrap gap-2.5">
                          <button type="button" aria-pressed={p.isian[q.id] === "ok"} className={`btn ${p.isian[q.id] === "ok" ? "btn-ink" : "btn-outline"}`} onClick={() => mark(q.id, "ok")}>Jawabanku benar</button>
                          <button type="button" aria-pressed={p.isian[q.id] === "no"} className={`btn ${p.isian[q.id] === "no" ? "btn-ink" : "btn-outline"}`} onClick={() => mark(q.id, "no")}>Jawabanku salah</button>
                        </div>
                      </>
                    }>
                    <p className="tanya">{q.q}</p>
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

export function CodingPage() {
  const { subject } = useSubject();
  const p = useSubjectProgress(subject.slug);
  const state = useContent(subject.slug, "coding");
  return (
    <>
      <PageHeader title="Ngoding" gambar="coding">Tulis solusinya sendiri dulu. Kuncinya baru terbuka setelah kamu menekan tombolnya.</PageHeader>
      <Async state={state}>
        {(items) => (
          <Pager items={items} mark={(c) => (p.coding[c.id] ? "ok" : undefined)}>
            {(c) => (
              <Exercise id={c.id} title={c.judul} revealLabel="Tampilkan kunci"
                meta={`${c.topik}, sekitar ${c.waktu} menit`}
                actions={<DoneToggle slug={subject.slug} kind="coding" id={c.id} done={Boolean(p.coding[c.id])} />}
                answer={
                  <>
                    <p className="text-[16px]"><b>Petunjuk:</b> {c.hint}</p>
                    <FileViewer title={`Solusi ${c.id}`} files={c.solusi} />
                    <p className="text-[15px] text-muted">{c.smells}</p>
                  </>
                }>
                <Markdown md={c.soal} />
                <h3 className="label mb-2 mt-6">Main.java</h3>
                <div className="overflow-hidden rounded-lg border border-line"><Code code={c.main} label="Main.java" /></div>
                <div className="mt-4"><OutputBox title="Output yang diharapkan" text={c.expected} /></div>
                <label className="label mt-6 block" htmlFor={`jawab-${c.id}`}>Coretan jawabanmu (tidak disimpan)</label>
                <textarea id={`jawab-${c.id}`} spellCheck={false} rows={6} className="coret font-mono" placeholder="Tulis kode di sini" />
              </Exercise>
            )}
          </Pager>
        )}
      </Async>
    </>
  );
}

export function RefactorPage() {
  const { subject } = useSubject();
  const p = useSubjectProgress(subject.slug);
  const state = useContent(subject.slug, "refactor");
  return (
    <>
      <PageHeader title="Refactoring" gambar="refactor">Temukan masalahnya, pilih teknik, lalu tulis ulang kodenya. Outputnya harus tetap sama persis.</PageHeader>
      <Async state={state}>
        {(items) => (
          <Pager items={items} mark={(r) => (p.refactor[r.id] ? "ok" : undefined)}>
            {(r) => {
              const same = r.after !== undefined && r.after.trim() === r.before.trim();
              return (
                <Exercise id={r.id} title={r.judul} revealLabel="Tampilkan kunci"
                  meta={`Sekitar ${r.waktu} menit`}
                  actions={<DoneToggle slug={subject.slug} kind="refactor" id={r.id} done={Boolean(p.refactor[r.id])} />}
                  answer={
                    <>
                      <p><b>Masalah:</b> {r.smells.join(", ")}</p>
                      <p className="text-[16px]"><b>Petunjuk:</b> {r.petunjuk}</p>
                      <Markdown md={r.kunci} />
                      <h3 className="label">Kode hasil refactoring</h3>
                      <FileViewer title={`Hasil ${r.id}`} files={r.sol} />
                      {r.after !== undefined && (
                        <div className="grid gap-3 sm:grid-cols-2">
                          <OutputBox title="Output sebelum" text={r.before} />
                          <OutputBox title="Output sesudah" text={r.after} />
                        </div>
                      )}
                      {same && <p className="font-bold text-leaf">Output sama. Perilaku program tidak berubah.</p>}
                    </>
                  }>
                  <FileViewer title={`Kode awal ${r.id}`} files={r.orig} />
                  <div className="mt-4"><OutputBox title="Output yang harus tetap sama" text={r.before} /></div>
                  <label className="label mt-6 block" htmlFor={`rencana-${r.id}`}>Daftar masalah dan rencanamu (tidak disimpan)</label>
                  <textarea id={`rencana-${r.id}`} rows={5} className="coret" />
                </Exercise>
              );
            }}
          </Pager>
        )}
      </Async>
    </>
  );
}

export function DiagramExercisePage() {
  const { subject } = useSubject();
  const p = useSubjectProgress(subject.slug);
  const state = useContent(subject.slug, "diagram");
  return (
    <>
      <PageHeader title="Class diagram" gambar="diagram">Gambar dulu di kertas, lalu cocokkan dengan jawaban. Mau mencoba ngetik sintaksnya? Pakai playground.</PageHeader>
      <Async state={state}>
        {(items) => (
          <Pager items={items} mark={(d) => (p.diagram[d.id] ? "ok" : undefined)}>
            {(d) => (
              <Exercise id={d.id} title={d.judul} revealLabel="Lihat jawaban"
                meta={d.jenis}
                actions={<>
                  {subject.features.includes("alat-diagram") && <Link to={`/${subject.path}/alat/diagram`} className="btn btn-outline">Coba di playground</Link>}
                  <DoneToggle slug={subject.slug} kind="diagram" id={d.id} done={Boolean(p.diagram[d.id])} />
                </>}
                answer={
                  <>
                    <Mermaid code={d.mmd} label={`Jawaban ${d.id}`} />
                    <Code code={d.mmd} lang="plaintext" label="Kode Mermaid" />
                    <p className="text-[16px]"><b>Catatan:</b> {d.catatan}</p>
                  </>
                }>
                <Markdown md={d.soal} />
              </Exercise>
            )}
          </Pager>
        )}
      </Async>
    </>
  );
}
