import { useEffect, useId, useState, type ReactNode } from "react";
import { Icon } from "../components/Icon.tsx";
import { progress } from "../progress/hooks.ts";
import type { DoneKind } from "../progress/schema.ts";

export function Segmented<T extends string | number>({ label, value, options, onChange }: {
  label: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="pilih">
      {options.map((o) => <button key={String(o.value)} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>{o.label}</button>)}
    </div>
  );
}

export function Pick({ label, value, options, onChange, all = "Semua" }: { label: string; value: string; options: readonly string[]; onChange: (v: string) => void; all?: string }) {
  return (
    <label>{label}
      <select className="field" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="Semua">{all}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}

export function DoneToggle({ slug, kind, id, done }: { slug: string; kind: DoneKind; id: string; done: boolean }) {
  return (
    <button type="button" aria-pressed={done} className={`btn ${done ? "btn-outline" : "btn-primary"}`} onClick={() => progress.toggleDone(slug, kind, id)}>
      {done ? "Batalkan tanda selesai" : "Tandai selesai"}
    </button>
  );
}

const PER_PAGE = 10;
type Mark = "ok" | "no" | undefined;

/** Satu soal per layar. Nomor di atas menunjukkan yang sudah benar dan yang masih salah. */
export function Pager<T extends { id: string }>({ items, mark, children }: { items: readonly T[]; mark: (item: T) => Mark; children: (item: T, index: number) => ReactNode }) {
  const [at, setAt] = useState(() => Math.max(0, items.findIndex((q) => mark(q) !== "ok")));
  const key = items.map((q) => q.id).join();
  const [seen, setSeen] = useState(key);
  if (seen !== key) { setSeen(key); setAt(0); }
  const item = items[at];
  if (!item) return <p className="note">Tidak ada soal yang cocok. Ubah pilihan di atas.</p>;
  const from = Math.floor(at / PER_PAGE) * PER_PAGE;
  const words = { ok: "benar", no: "perlu diulang" };
  return (
    <>
      <nav className="nomor" aria-label="Nomor soal">
        {items.length > PER_PAGE && <button type="button" disabled={from === 0} aria-label="Sepuluh soal sebelumnya" onClick={() => setAt(from - PER_PAGE)}><Icon name="prev" /></button>}
        {items.slice(from, from + PER_PAGE).map((q, k) => {
          const m = mark(q);
          return <button key={q.id} type="button" className={m ? `is-${m}` : ""} aria-current={from + k === at ? "step" : undefined} aria-label={`Soal ${from + k + 1}${m ? `, ${words[m]}` : ""}`} onClick={() => setAt(from + k)}>{from + k + 1}</button>;
        })}
        {items.length > PER_PAGE && <button type="button" disabled={from + PER_PAGE >= items.length} aria-label="Sepuluh soal berikutnya" onClick={() => setAt(from + PER_PAGE)}><Icon name="next" /></button>}
      </nav>
      <div key={item.id}>{children(item, at)}</div>
      <div className="soal-nav">
        <button type="button" className="btn btn-outline" disabled={at === 0} onClick={() => setAt(at - 1)}>Sebelumnya</button>
        <button type="button" className="btn btn-outline" disabled={at === items.length - 1} onClick={() => setAt(at + 1)}>Soal berikutnya</button>
      </div>
    </>
  );
}

/**
 * Kerangka satu soal latihan: soal, tombol kunci, dan jawaban yang tersembunyi
 * sampai diminta. Dipakai semua jenis latihan supaya perilakunya seragam.
 */
export function Exercise({ id, title, meta, children, answer, revealLabel = "Tampilkan kunci", actions }: {
  id: string; title?: string; meta?: ReactNode;
  children: ReactNode; answer: ReactNode; revealLabel?: string; actions?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const panel = useId();
  useEffect(() => { setOpen(false); }, [id]);
  return (
    <article className="soal" aria-label={title ?? `Soal ${id}`}>
      <header>{title && <h2>{title}</h2>}{meta && <p>{meta}</p>}</header>
      {children}
      <div className="soal-go">
        <button type="button" className={`btn ${open ? "btn-outline" : "btn-primary"}`} aria-expanded={open} aria-controls={panel} onClick={() => setOpen(!open)}>
          {open ? "Sembunyikan kunci" : revealLabel}
        </button>
        {actions}
      </div>
      {open && <div id={panel} className="kunci">{answer}</div>}
    </article>
  );
}

export function OutputBox({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h3 className="label mb-2">{title}</h3>
      <pre className="out">{text}</pre>
    </div>
  );
}
