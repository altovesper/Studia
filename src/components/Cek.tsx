import { useState, type ReactNode } from "react";
import type { Pg } from "../content/schema.ts";
import { progress } from "../progress/hooks.ts";
import { Icon } from "./Icon.tsx";
import { Markdown } from "./Markdown.tsx";
import { Options } from "./Options.tsx";

interface Props {
  slug: string;
  items: readonly Pg[];
  /** Isi baris atas, sebelum hitungan soal. */
  head: ReactNode;
  /** Tombol setelah soal terakhir dijawab. */
  after: ReactNode;
}

/** Beberapa soal pilihan ganda, satu per satu, dengan pembahasan langsung. Jawabannya tercatat di rapor. */
export function Cek({ slug, items, head, after }: Props) {
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const q = items[at];
  if (!q) return null;
  const picked = picks[at] ?? null;
  const last = at === items.length - 1;
  const right = picks.filter((k, i) => k === items[i]!.ans).length;

  const answer = (k: number) => {
    setPicks([...picks, k]);
    progress.setMark(slug, "pg", q.id, k === q.ans ? "ok" : "no");
  };

  return (
    <>
      <div className="coba-q">
        <div className="coba-top">{head}<p>Soal {at + 1} dari {items.length}</p></div>
        {q.q.includes("```")
          ? <div className="cek-kode"><Markdown md={q.q} /></div>
          : <h2><Markdown inline md={q.q.replace(/ \.\.\.$/, "\u00a0...")} /></h2>}
        <ol className="jejak" aria-hidden="true">
          {items.map((it, i) => {
            const done = picks[i] !== undefined, ok = done && picks[i] === it.ans;
            return <li key={it.id} className={done ? (ok ? "is-ok" : "is-no") : i === at ? "is-at" : ""}>{done ? <Icon name={ok ? "check" : "cross"} /> : i + 1}</li>;
          })}
        </ol>
      </div>
      <div>
        <Options key={q.id} opts={q.opts} picked={picked} answer={picked === null ? undefined : q.ans} onPick={answer} />
        <div className="coba-foot" aria-live="polite">
          {picked === null
            ? <p>Pilih satu jawaban. Hasilnya masuk ke rapormu di perangkat ini.</p>
            : <>
                <div><b>{picked === q.ans ? "Benar." : "Belum tepat."}</b> <Markdown inline md={q.e} />{last && <> Kamu benar {right} dari {items.length}.</>}</div>
                {last ? after : <button type="button" className="btn btn-primary" onClick={() => setAt(at + 1)}>Soal berikutnya</button>}
              </>}
        </div>
      </div>
    </>
  );
}
