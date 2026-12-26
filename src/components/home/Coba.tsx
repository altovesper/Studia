import { useState } from "react";
import { Link } from "react-router";
import { catalogOf } from "../../content/catalog.ts";
import type { Subject } from "../../content/subjects.ts";
import { Cek } from "../Cek.tsx";

/** Soal sungguhan dari bank soal, dengan pilihan pelajarannya. */
export function Coba({ subjects }: { subjects: readonly Subject[] }) {
  const playable = subjects.filter((s) => catalogOf(s.slug).coba.length > 0);
  const [slug, setSlug] = useState(playable[0]?.slug ?? "");
  const subject = playable.find((s) => s.slug === slug);
  if (!subject) return null;
  return (
    <section className="band coba" aria-label="Coba satu soal" style={{ "--c": subject.color } as React.CSSProperties}>
      <Cek key={slug} slug={slug} items={catalogOf(slug).coba}
        head={<label>Coba soal <select className="field" value={slug} onChange={(e) => setSlug(e.target.value)}>{playable.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}</select></label>}
        after={<Link to={`/${subject.path}/latihan/pg?mulai=10`} className="btn btn-primary">Lanjut 10 soal</Link>} />
    </section>
  );
}
