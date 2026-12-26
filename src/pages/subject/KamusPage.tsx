import { useMemo, useState } from "react";
import { Async } from "../../components/Async.tsx";
import { Code } from "../../components/Code.tsx";
import { PageHeader } from "../../components/PageHeader.tsx";
import { useContent } from "../../content/loaders.ts";
import type { Kamus } from "../../content/schema.ts";
import type { KamusLabels } from "../../content/subjects.ts";
import { Pick } from "../../features/ui.tsx";
import { useSubject } from "../../subject/context.ts";

const CODE_LABELS: KamusLabels = { teknik: "Teknik perbaikan", prinsip: "Prinsip yang dilanggar", pembeda: "Pembeda", snippet: "Contoh kode", plainSnippet: false };

const PER_PAGE = 5;

function KamusList({ items, labels }: { items: Kamus[]; labels: KamusLabels }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("Semua");
  const [page, setPage] = useState(0);
  const cats = useMemo(() => [...new Set(items.map((k) => k.kategori))], [items]);
  const q = query.trim().toLowerCase();
  const shown = items.filter(
    (k) => (cat === "Semua" || k.kategori === cat) && (!q || `${k.nama} ${k.teknik.join(" ")} ${k.ciri}`.toLowerCase().includes(q)),
  );
  const pages = Math.max(1, Math.ceil(shown.length / PER_PAGE));

  return (
    <>
      <div className="saring">
        <label>Cari istilah<input type="search" className="field" value={query} onChange={(e) => { setQuery(e.target.value); setPage(0); }} /></label>
        <Pick label="Kategori" value={cat} options={cats} onChange={(v) => { setCat(v); setPage(0); }} />
        <p role="status">{shown.length} istilah</p>
      </div>
      {shown.length === 0 && <p className="note">Tidak ada yang cocok. Coba kata lain.</p>}
      <ul className="kamus">
        {shown.slice(page * PER_PAGE, (page + 1) * PER_PAGE).map((k) => (
          <li key={k.nama}>
            <h2><span className="swipe">{k.nama}</span></h2>
            <p>{k.ciri}</p>
            <details>
              <summary>Contoh dan pembeda</summary>
              <dl>
                <dt>Kategori</dt><dd>{k.kategori}</dd>
                <dt>{labels.teknik}</dt><dd>{k.teknik.join(", ")}</dd>
                <dt>{labels.prinsip}</dt><dd>{k.prinsip}</dd>
                <dt>{labels.pembeda}</dt><dd>{k.pembeda}</dd>
                <dt>{labels.snippet}</dt><dd>{labels.plainSnippet ? k.snippet : <Code code={k.snippet} label={`Contoh ${k.nama}`} />}</dd>
              </dl>
            </details>
          </li>
        ))}
      </ul>
      {pages > 1 && (
        <nav className="halaman-ke" aria-label="Halaman kamus">
          <button type="button" className="btn btn-outline" disabled={page === 0} onClick={() => setPage(page - 1)}>Sebelumnya</button>
          <span>{page + 1} dari {pages}</span>
          <button type="button" className="btn btn-outline" disabled={page === pages - 1} onClick={() => setPage(page + 1)}>Berikutnya</button>
        </nav>
      )}
    </>
  );
}

export default function KamusPage() {
  const { subject } = useSubject();
  const state = useContent(subject.slug, "kamus");
  return (
    <>
      <PageHeader title="Kamus" gambar="kamus">
        {subject.kamusLabels ? "Ciri, contoh, kunci mengingat, dan cara membedakan tiap istilah dari yang mirip." : "Ciri, teknik perbaikan, prinsip yang dilanggar, dan cara membedakannya dari istilah yang mirip."}
      </PageHeader>
      <Async state={state}>{(items) => <KamusList items={items} labels={subject.kamusLabels ?? CODE_LABELS} />}</Async>
    </>
  );
}
