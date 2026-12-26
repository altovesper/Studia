import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { Async } from "../components/Async.tsx";
import { Icon } from "../components/Icon.tsx";
import { Markdown } from "../components/Markdown.tsx";
import { Meter } from "../components/Meter.tsx";
import { Options } from "../components/Options.tsx";
import { PageHeader } from "../components/PageHeader.tsx";
import { useContent } from "../content/loaders.ts";
import type { Pg } from "../content/schema.ts";
import { progress, useSubjectProgress } from "../progress/hooks.ts";
import { useSubject } from "../subject/context.ts";
import { formatAt } from "./exam.ts";
import { pickQuestions, poolOf, POOLS, scoreSession, topicSummaries, verdict, type McOptions, type Pool } from "./mc.ts";
import { Pager, Segmented } from "./ui.tsx";

type Phase = "setup" | "run" | "result";

interface RunProps { slug: string; pg: Pg[]; ids: string[]; feedback: boolean; onDone: (picks: Record<string, number>) => void; onQuit: () => void }

function Run({ slug, pg, ids, feedback, onDone, onQuit }: RunProps) {
  const byId = useMemo(() => Object.fromEntries(pg.map((q) => [q.id, q])) as Record<string, Pg>, [pg]);
  const [i, setI] = useState(0);
  const [picks, setPicks] = useState<Record<string, number>>({});
  const nextRef = useRef<HTMLButtonElement>(null);
  const q = byId[ids[i] ?? ""];
  const last = i === ids.length - 1;

  const pick = useCallback((k: number) => {
    if (!q || q.opts[k] === undefined) return;
    if (feedback && picks[q.id] !== undefined) return;
    setPicks((p) => ({ ...p, [q.id]: k }));
    if (feedback) progress.setMark(slug, "pg", q.id, k === q.ans ? "ok" : "no");
  }, [q, feedback, picks, slug]);

  const advance = useCallback(() => (last ? onDone(picks) : setI((x) => x + 1)), [last, onDone, picks]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA") return;
      const digit = /^[1-6]$/.test(e.key) ? Number(e.key) - 1 : "abcdef".indexOf(e.key.toLowerCase());
      if (e.key.length === 1 && digit >= 0) pick(digit);
      else if (e.key === "ArrowLeft") setI((x) => Math.max(0, x - 1));
      else if (e.key === "ArrowRight" && picks[q?.id ?? ""] !== undefined) advance();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pick, advance, picks, q]);

  useEffect(() => { if (feedback && q && picks[q.id] !== undefined) nextRef.current?.focus({ preventScroll: true }); }, [feedback, q, picks]);
  if (!q) return null;
  const p = picks[q.id];
  const shown = feedback && p !== undefined;

  return (
    <div className="mx-auto max-w-[860px]">
      <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        <b className="text-[19px] tabular-nums">Soal {i + 1} dari {ids.length}</b>
        <span className="order-last w-full text-muted sm:order-none sm:w-auto">{q.topik}{feedback ? "" : ", mode ujian"}</span>
        <button type="button" className="btn btn-ghost ml-auto" onClick={onQuit}>Keluar</button>
      </div>
      <Meter done={i + 1} total={ids.length} />
      <Markdown md={q.q} className="pg-tanya" />
      <Options key={q.id} opts={q.opts} picked={p} answer={shown ? q.ans : undefined} onPick={pick} />
      <div className="pg-kaki">
        <div role="status">{shown && <><b>{p === q.ans ? "Benar." : "Belum tepat."}</b> <Markdown inline md={q.e} /></>}</div>
        <div className="flex gap-2.5">
          {i > 0 && <button type="button" className="btn btn-outline" onClick={() => setI(i - 1)}>Sebelumnya</button>}
          <button ref={nextRef} type="button" className={`btn ${p !== undefined || last ? "btn-primary" : "btn-outline"}`} onClick={advance}>
            {last ? "Selesai" : p !== undefined ? "Berikutnya" : "Lewati"}
          </button>
        </div>
      </div>
      <p className="pg-tombol">Bisa dengan papan ketik: A sampai D untuk memilih, panah kanan untuk lanjut.</p>
    </div>
  );
}

function Result({ pg, ids, picks, onRetry, onNew }: { pg: Pg[]; ids: string[]; picks: Record<string, number>; onRetry: (ids: string[]) => void; onNew: () => void }) {
  const byId = useMemo(() => Object.fromEntries(pg.map((q) => [q.id, q])) as Record<string, Pg>, [pg]);
  const s = scoreSession(ids, byId, picks);
  return (
    <div className="space-y-12">
      <div>
        <p className="angka">{s.ok}<span className="text-[.45em] text-muted"> dari {s.n}</span></p>
        <p className="mt-3 max-w-[52ch] text-[20px]">{verdict(s.percent)}{s.skipped > 0 && ` ${s.skipped} soal dilewati.`}</p>
        <div className="course-go">
          {s.wrong.length > 0 && <button type="button" className="btn btn-primary" onClick={() => onRetry(s.wrong.map((q) => q.id))}>Ulangi {s.wrong.length} soal yang salah</button>}
          <button type="button" className={`btn ${s.wrong.length ? "btn-outline" : "btn-primary"}`} onClick={onNew}>Sesi baru</button>
        </div>
      </div>
      <section aria-labelledby="per-topik">
        <h2 id="per-topik" className="text-[26px] font-bold">Per topik</h2>
        <ul className="topik">{s.byTopic.map((t) => <li key={t.topik}><p><span>{t.topik}</span><Meter done={t.ok} total={t.n} /><small>{t.ok}/{t.n}</small></p></li>)}</ul>
      </section>
      {s.wrong.length > 0 && (
        <section aria-labelledby="tinjau">
          <h2 id="tinjau" className="mb-4 text-[26px] font-bold">Tinjau yang belum tepat</h2>
          <Pager items={s.wrong} mark={() => "no"}>
            {(q) => (
              <div className="max-w-[860px]">
                <Markdown md={q.q} className="mb-5 !text-[20px] font-bold" />
                <Options opts={q.opts} picked={picks[q.id]} answer={q.ans} onPick={() => undefined} />
                <p className="mt-4"><Markdown inline md={q.e} /></p>
              </div>
            )}
          </Pager>
        </section>
      )}
    </div>
  );
}

function Session({ slug, pg }: { slug: string; pg: Pg[] }) {
  const [params] = useSearchParams();
  const p = useSubjectProgress(slug);
  const [phase, setPhase] = useState<Phase>("setup");
  const [opts, setOpts] = useState<McOptions>(() => ({ topics: params.get("topik") ? [params.get("topik") as string] : [], pool: "prio", n: 10 }));
  const [feedback, setFeedback] = useState(true);
  const [ids, setIds] = useState<string[]>([]);
  const [picks, setPicks] = useState<Record<string, number>>({});
  const [runKey, setRunKey] = useState(0);
  const autoStarted = useRef(false);

  const start = useCallback((list: string[]) => {
    if (!list.length) return;
    setIds(list); setPicks({}); setRunKey((k) => k + 1); setPhase("run");
  }, []);

  useEffect(() => {
    const quick = Number(params.get("mulai"));
    if (quick > 0 && !autoStarted.current) {
      autoStarted.current = true;
      start(pickQuestions(pg, p.pg, { topics: params.get("topik") ? [params.get("topik") as string] : [], pool: "prio", n: quick }));
    }
  }, [params, pg, p.pg, start]);

  const finish = useCallback((final: Record<string, number>) => {
    const byId = Object.fromEntries(pg.map((q) => [q.id, q])) as Record<string, Pg>;
    const s = scoreSession(ids, byId, final);
    const marks: Record<string, "ok" | "no"> = {};
    if (!feedback) for (const id of ids) { const q = byId[id]; const a = final[id]; if (q && a !== undefined) marks[id] = a === q.ans ? "ok" : "no"; }
    progress.recordSession(slug, { n: s.n, ok: s.ok, ujian: !feedback }, marks);
    setPicks(final); setPhase("result");
  }, [pg, ids, feedback, slug]);

  const summaries = topicSummaries(pg, p.pg);
  const totals = { ok: Object.values(p.pg).filter((v) => v === "ok").length };
  const avail = poolOf(pg, p.pg, opts).length;
  const want = opts.n === "all" ? avail : Math.min(opts.n, avail);
  const hasLevels = pg.some((q) => q.level !== undefined);
  const levelValue = opts.levels?.length === 1 ? String(opts.levels[0]) : "0";
  const toggleTopic = (t: string) => setOpts((o) => ({ ...o, topics: t === "Semua" ? [] : o.topics.includes(t) ? o.topics.filter((x) => x !== t) : [...o.topics, t] }));

  if (phase === "run") return <Run key={runKey} slug={slug} pg={pg} ids={ids} feedback={feedback} onDone={finish} onQuit={() => setPhase("setup")} />;
  if (phase === "result") return <Result pg={pg} ids={ids} picks={picks} onRetry={start} onNew={() => setPhase("setup")} />;

  return (
    <>
    <PageHeader title="Pilihan ganda" gambar="pg">Langsung mulai, atau pilih dulu topik dan jumlah soalnya.</PageHeader>
    <div className="atur">
      <div className="space-y-7">
        <section>
          <h2>Soal yang diambil</h2>
          <Segmented<Pool> label="Soal yang diambil" value={opts.pool} onChange={(pool) => setOpts((o) => ({ ...o, pool }))} options={POOLS.map((x) => ({ value: x.id, label: x.label }))} />
          <p>{POOLS.find((x) => x.id === opts.pool)?.hint}</p>
        </section>
        {hasLevels && (
          <section>
            <h2>Tingkat</h2>
            <Segmented<string> label="Tingkat kesulitan" value={levelValue} onChange={(v) => setOpts((o) => ({ ...o, levels: v === "0" ? [] : [Number(v)] }))}
              options={[{ value: "0", label: "Semua" }, { value: "1", label: "Mudah" }, { value: "2", label: "Menengah" }, { value: "3", label: "Susah" }]} />
          </section>
        )}
        <section>
          <h2>Jumlah</h2>
          <Segmented<string> label="Jumlah soal" value={String(opts.n)} onChange={(v) => setOpts((o) => ({ ...o, n: v === "all" ? "all" : Number(v) }))}
            options={[{ value: "10", label: "10" }, { value: "20", label: "20" }, { value: "40", label: "40" }, { value: "all", label: "Semua" }]} />
        </section>
        <section>
          <h2>Pembahasan</h2>
          <Segmented<string> label="Cara latihan" value={feedback ? "latihan" : "ujian"} onChange={(v) => setFeedback(v === "latihan")} options={[{ value: "latihan", label: "Setelah tiap soal" }, { value: "ujian", label: "Di akhir, seperti ujian" }]} />
        </section>
        <div>
          <button type="button" className="btn btn-primary !min-h-14 !px-7 !text-[19px]" disabled={!want} onClick={() => start(pickQuestions(pg, p.pg, opts))}>Mulai {want} soal</button>
          <p className="mt-2 text-[16px] text-muted">{avail ? `${avail} soal cocok dengan pilihanmu.` : "Tidak ada soal yang cocok. Ubah topik atau jenis soal."}</p>
        </div>
        {p.sesi.length > 0 && (
          <section aria-labelledby="sesi-judul">
            <h2 id="sesi-judul">Sesi terakhir</h2>
            <ul>{p.sesi.slice(-4).reverse().map((s, k) => <li key={k} className="flex gap-4 border-b border-line py-2 tabular-nums"><b>{s.ok} dari {s.n}</b><span className="text-muted">{s.ujian ? "Ujian" : "Latihan"}, {formatAt(s.at)}</span></li>)}</ul>
          </section>
        )}
      </div>
      <section>
        <h2>Topik</h2>
        <ul className="atur-topik">
          {[{ topik: "Semua", total: pg.length, ok: totals.ok }, ...summaries].map((t) => {
            const on = t.topik === "Semua" ? opts.topics.length === 0 : opts.topics.includes(t.topik);
            return <li key={t.topik}><button type="button" aria-pressed={on} onClick={() => toggleTopic(t.topik)}><i>{on && <Icon name="check" size={16} />}</i><span>{t.topik === "Semua" ? "Semua topik" : t.topik}</span><Meter done={t.ok} total={t.total} /><small>{t.ok}/{t.total}</small></button></li>;
          })}
        </ul>
      </section>
    </div>
    </>
  );
}

export default function PgPage() {
  const { subject } = useSubject();
  const state = useContent(subject.slug, "pg");
  return (
    <>
      <Async state={state}>{(pg) => <Session slug={subject.slug} pg={pg} />}</Async>
    </>
  );
}
