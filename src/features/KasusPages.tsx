import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { Async } from "../components/Async.tsx";
import { Code } from "../components/Code.tsx";
import { FileViewer } from "../components/FileViewer.tsx";
import { Markdown } from "../components/Markdown.tsx";
import { Mermaid } from "../components/Mermaid.tsx";
import { PageHeader } from "../components/PageHeader.tsx";
import { useContent } from "../content/loaders.ts";
import { progress, useSubjectProgress } from "../progress/hooks.ts";
import { useSubject } from "../subject/context.ts";
import { NotFoundPage } from "../pages/NotFoundPage.tsx";
import { OutputBox } from "./ui.tsx";

export function KasusList() {
  const { subject, entry } = useSubject();
  const p = useSubjectProgress(subject.slug);
  return (
    <>
      <PageHeader title={`${entry.kasus.length} kasus`} gambar="kasus">Cari masalah di kodenya, rapikan, lalu cocokkan dengan kunci.</PageHeader>
      <ul className="kasus">
        {entry.kasus.map((k, i) => (
          <li key={k.id}><Link to={`/${subject.path}/kasus/${k.id.toLowerCase()}`}><b>{i + 1}</b><span><strong className={p.kasus[k.id] ? "swipe" : ""}>{k.judul}</strong><span>{k.ringkas}</span></span><small><b>{k.kategori}</b>{p.kasus[k.id] ? "Selesai" : `${k.berkas} berkas, ${k.baris} baris`}</small></Link></li>
        ))}
      </ul>
    </>
  );
}

const TABS = [["soal", "Soal"], ["kode", "Kode awal"], ["kunci", "Kunci"], ["hasil", "Hasil dan diagram"]] as const;
type Tab = (typeof TABS)[number][0];

export function KasusPage() {
  const { id = "" } = useParams();
  const { subject, entry } = useSubject();
  const p = useSubjectProgress(subject.slug);
  const [params, setParams] = useSearchParams();
  const state = useContent(subject.slug, "kasus");
  const [revealed, setRevealed] = useState(false);
  const meta = entry.kasus.find((k) => k.id.toLowerCase() === id.toLowerCase());
  const tab: Tab = TABS.some(([t]) => t === params.get("tab")) ? (params.get("tab") as Tab) : "soal";
  useEffect(() => { setRevealed(false); }, [id]);
  if (!meta) return <NotFoundPage />;
  const done = Boolean(p.kasus[meta.id]);

  return (
    <>
      <PageHeader title={meta.judul}>{meta.kategori}</PageHeader>
      <div className="mb-8 flex flex-wrap items-center gap-3 no-print">
        <div role="tablist" aria-label="Bagian kasus" className="pilih">
          {TABS.map(([t, label]) => <button key={t} type="button" role="tab" aria-selected={tab === t} aria-pressed={tab === t} onClick={() => setParams({ tab: t }, { replace: true })}>{label}</button>)}
        </div>
        <button type="button" aria-pressed={done} className={`btn ml-auto ${done ? "btn-outline" : "btn-primary"}`} onClick={() => progress.toggleDone(subject.slug, "kasus", meta.id)}>
          {done ? "Batalkan tanda selesai" : "Tandai selesai"}
        </button>
      </div>

      <Async state={state}>
        {(all) => {
          const k = all.find((x) => x.id === meta.id);
          if (!k) return <p>Kasus tidak ditemukan.</p>;
          return (
            <div role="tabpanel" className="space-y-5">
              {tab === "soal" && <Markdown md={k.soal.replace(/^# .+\n/, "")} />}
              {tab === "kode" && (
                <>
                  <p className="text-[16px] text-muted">Kode ini punya beberapa masalah. Cari sendiri dulu, lalu cocokkan dengan kunci.</p>
                  <FileViewer title="Kode awal" files={k.orig} />
                  <OutputBox title="Output yang harus tetap sama" text={k.before} />
                </>
              )}
              {tab === "kunci" && (revealed
                ? <Markdown md={k.kunci} />
                : <div className="note"><p>Coba cari masalahnya sendiri dulu, baru buka kuncinya.</p><button type="button" className="btn btn-primary mt-4" onClick={() => setRevealed(true)}>Tampilkan kunci</button></div>)}
              {tab === "hasil" && (
                <>
                  <h2 className="text-[26px] font-bold">Kode hasil refactoring</h2>
                  <FileViewer title="Hasil refactoring" files={k.sol} />
                  <div className="grid gap-3 sm:grid-cols-2"><OutputBox title="Output sebelum" text={k.before} /><OutputBox title="Output sesudah" text={k.after} /></div>
                  {k.before.trim() === k.after.trim() && <p className="font-bold text-leaf">Output sama. Perilaku program tidak berubah.</p>}
                  <h2 className="text-[26px] font-bold">Class diagram</h2>
                  <Mermaid code={k.diagram} label={`Class diagram ${k.id}`} />
                  <details><summary className="cursor-pointer text-[15px] font-bold">Kode Mermaid</summary><div className="mt-2 overflow-hidden rounded-lg border border-line"><Code code={k.diagram} lang="plaintext" /></div></details>
                </>
              )}
            </div>
          );
        }}
      </Async>
    </>
  );
}
