import { useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { catalogOf } from "../../content/catalog.ts";
import type { Subject } from "../../content/subjects.ts";
import { GambarHari } from "../gambar/Gambar.tsx";

/** Rencana belajar dari content/<slug>/rencana.json, satu kolom satu hari. */
export function Pekan({ subjects }: { subjects: readonly Subject[] }) {
  const planned = subjects.filter((s) => catalogOf(s.slug).rencana.length > 0);
  const [slug, setSlug] = useState(planned[0]?.slug ?? "");
  const subject = planned.find((s) => s.slug === slug);
  if (!subject) return null;
  return (
    <section className="band" id="rencana" style={{ "--c": subject.color } as CSSProperties}>
      <div className="band-top">
        <h2>Ujian minggu depan? Ikuti urutan ini.</h2>
        <label className="pekan-pilih">Rencana untuk <select className="field" value={slug} onChange={(e) => setSlug(e.target.value)}>{planned.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}</select></label>
      </div>
      <ol className="pekan">
        {catalogOf(slug).rencana.map((d) => (
          <li key={d.hari}>
            <GambarHari subject={slug} tautan={d.tautan} />
            <h3>{d.hari}</h3>
            <p>{d.isi}</p>
            <p>{d.tautan.map((l) => <Link key={l.ke} className="link" to={`/${subject.path}/${l.ke}`} aria-label={`${l.label}, ${subject.title} ${d.hari.toLowerCase()}`}>{l.label}</Link>)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
