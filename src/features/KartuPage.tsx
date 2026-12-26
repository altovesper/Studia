import { useCallback, useEffect, useMemo, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { Async } from "../components/Async.tsx";
import { PageHeader } from "../components/PageHeader.tsx";
import { useContent } from "../content/loaders.ts";
import type { Isian, Kamus } from "../content/schema.ts";
import { subjectUrl } from "../content/subjects.ts";
import { progress, useSubjectProgress } from "../progress/hooks.ts";
import { useSubject } from "../subject/context.ts";
import { buildCards, filterDeck, orderDeck, KAMUS_TOPIC } from "./cards.ts";
import { Pick } from "./ui.tsx";

function Deck({ slug, isian, kamus }: { slug: string; isian: Isian[]; kamus: Kamus[] }) {
  const p = useSubjectProgress(slug);
  const cards = useMemo(() => buildCards(isian, kamus), [isian, kamus]);
  const topics = useMemo(() => [...new Set(cards.map((c) => c.topik))], [cards]);
  const [topic, setTopic] = useState("Semua");
  const [onlyNew, setOnlyNew] = useState(false);
  const [order, setOrder] = useState<string[]>(() => orderDeck(cards, false));
  const [pos, setPos] = useState(0);
  const [flip, setFlip] = useState(false);
  const byId = useMemo(() => new Map(cards.map((c) => [c.id, c])), [cards]);

  const rebuild = useCallback((shuffled: boolean, t = topic, only = onlyNew) => {
    setOrder(orderDeck(filterDeck(cards, t, only, p.kartu), shuffled));
    setPos(0); setFlip(false);
  }, [cards, topic, onlyNew, p.kartu]);

  const card = byId.get(order[pos] ?? "");
  const mark = useCallback((v: "known" | "again") => {
    if (!card) return;
    progress.setCard(slug, card.id, v);
    setPos((x) => (order.length ? (x + 1) % order.length : 0)); setFlip(false);
  }, [card, slug, order.length]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "BUTTON" && e.key === " ") return;
      if (e.key === " ") { e.preventDefault(); setFlip((f) => !f); }
      else if (e.key === "ArrowRight") mark("known");
      else if (e.key === "ArrowLeft") mark("again");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mark]);

  return (
    <>
      <div className="saring">
        <Pick label="Topik" value={topic} options={topics} all="Semua topik" onChange={(t) => { setTopic(t); rebuild(false, t); }} />
        <Pick label="Kartu" value={onlyNew ? "Yang belum hafal" : "Semua"} options={["Yang belum hafal"]} all="Semua kartu" onChange={(v) => { const only = v !== "Semua"; setOnlyNew(only); rebuild(false, topic, only); }} />
        <button type="button" className="btn btn-outline" onClick={() => rebuild(true)}>Acak</button>
        <p role="status">{order.length ? `Kartu ${pos + 1} dari ${order.length}` : ""}</p>
      </div>

      {card ? (
        <div className="max-w-[860px]">
          <button type="button" onClick={() => setFlip((f) => !f)} aria-label={flip ? "Balik ke depan kartu" : "Balik kartu untuk melihat jawaban"} className={`kartu ${flip ? "is-back" : ""}`}>
            <span>{flip ? "Jawaban" : card.topik}{p.kartu[card.id] === "known" && ", sudah hafal"}</span>
            <b>{flip ? <span className="swipe swipe-in" style={{ "--swipe": "var(--c)" } as CSSProperties}>{card.back}</span> : card.front}</b>
            <span>{flip ? card.note : "Ketuk kartu untuk melihat jawabannya"}</span>
          </button>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button type="button" className="btn btn-outline" onClick={() => { setPos((x) => (x - 1 + order.length) % order.length); setFlip(false); }}>Kartu sebelumnya</button>
            <span className="ml-auto flex gap-2.5">
              <button type="button" className="btn btn-outline" onClick={() => mark("again")}>Belum hafal</button>
              <button type="button" className="btn btn-primary" onClick={() => mark("known")}>Hafal</button>
            </span>
          </div>
          <p className="pg-tombol">Bisa dengan papan ketik: spasi membalik kartu, panah kanan hafal, panah kiri belum.</p>
        </div>
      ) : <p className="note">Tidak ada kartu di pilihan ini. Semua sudah hafal, atau pilih topik lain.</p>}
      <p className="mt-8 text-[16px] text-muted">Kartu {KAMUS_TOPIC.toLowerCase()} berasal dari <Link className="link" to={`${subjectUrl(slug)}/kamus`}>kamus</Link>, sisanya dari soal isian.</p>
    </>
  );
}

export default function KartuPage() {
  const { subject } = useSubject();
  const isian = useContent(subject.slug, "isian");
  const kamus = useContent(subject.slug, "kamus");
  return (
    <>
      <PageHeader title="Kartu kilat" gambar="kartu">Tebak jawabannya dulu, baru balik kartunya.</PageHeader>
      <Async state={isian}>{(i) => <Async state={kamus}>{(k) => <Deck slug={subject.slug} isian={i} kamus={k} />}</Async>}</Async>
    </>
  );
}
