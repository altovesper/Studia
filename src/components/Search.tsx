import { useId, useState, type CSSProperties, type KeyboardEvent } from "react";
import { useNavigate } from "react-router";
import { Icon } from "./Icon.tsx";
import { cari, entri, tempat } from "../content/kurikulum/index.ts";

export function Search() {
  const id = useId();
  const go = useNavigate();
  const [q, setQ] = useState("");
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false);
  const hits = cari(q);
  const show = open && q.trim().length > 1;

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") setOpen(false);
    if (!show || hits.length === 0) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setAt((k) => (k + (e.key === "ArrowDown" ? 1 : hits.length - 1)) % hits.length);
    }
    const hit = hits[at];
    if (e.key === "Enter" && hit) { e.preventDefault(); void go(hit.entri.url); }
  };

  return (
    <div className="find">
      <label htmlFor={id} className="sr-only">Cari pelajaran atau topik</label>
      <Icon name="search" />
      <input
        id={id} type="search" role="combobox" autoComplete="off" placeholder="Cari pelajaran atau topik"
        aria-expanded={show} aria-controls={`${id}-list`} aria-autocomplete="list" aria-activedescendant={show && hits[at] ? `${id}-${at}` : undefined}
        value={q} onChange={(e) => { setQ(e.target.value); setAt(0); setOpen(true); }} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} onKeyDown={onKey}
      />
      {show && (
        <ul id={`${id}-list`} role="listbox" aria-label="Hasil pencarian">
          {hits.map((h, i) => (
            <li
              key={h.entri.slug} id={`${id}-${i}`} role="option" aria-selected={i === at}
              onPointerMove={() => setAt(i)} onPointerDown={(e) => e.preventDefault()} onClick={() => void go(h.entri.url)}
            >
              <b className="swipe" style={{ "--swipe": h.entri.subject ? h.entri.warna : "transparent" } as CSSProperties}>{h.entri.judul}</b>{h.topik && <> membahas {h.topik}</>}
              <small>{h.entri.subject ? `${h.entri.subject.stats.soal} soal` : "Silabus"}, {tempat(h.entri)}</small>
            </li>
          ))}
          {hits.length === 0 && <li className="none">Belum ada di {entri.length} pelajaran. Coba kata lain, atau usulkan lewat tautan di bawah halaman.</li>}
        </ul>
      )}
    </div>
  );
}
