import { useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { bidang, entri, findEntri, type Entri } from "../../content/kurikulum/index.ts";
import { setSemester, useSemester } from "../../lib/semester.ts";

const names = (list: readonly (Entri | undefined)[]) => list.map((e) => e?.judul).filter(Boolean).join(", ");

/** Seluruh kurikulum per semester. Menyorot satu pelajaran memperlihatkan prasyarat dan lanjutannya. */
export function Peta() {
  const [slug, setSlug] = useState(bidang[0]!.slug);
  const [at, setAt] = useState("");
  const [group, setGroup] = useState("");
  const semester = useSemester();
  const b = bidang.find((x) => x.slug === slug) ?? bidang[0]!;
  const col = Math.min(Math.max(semester - 1, 0), b.tahap.length - 1);
  const focus = findEntri(at);
  const rumpun = Object.entries(b.rumpun);
  const ready = entri.filter((e) => e.subject).length;

  const state = (e: Entri) => {
    if (focus) return e === focus ? "is-at" : focus.dasar.includes(e.slug) ? "is-before" : e.dasar.includes(focus.slug) ? "is-after" : "is-off";
    return group && e.rumpun !== group ? "is-off" : "";
  };
  const open = (s: string) => { setSlug(s); setAt(""); setGroup(""); };
  const head = (i: number) => b.jenjang === "Semester" ? `Semester ${i + 1}` : b.tahap[i]!.judul;

  return (
    <section className="band peta" id="semua">
      <div className="band-top">
        <h2>Semua pelajaran</h2>
        <p>{ready} dari {entri.length} pelajaran sudah lengkap dengan materi dan soal. Sisanya sudah punya silabus dan akan diisi satu per satu.</p>
      </div>
      <div className="peta-bidang" role="group" aria-label="Bidang">
        {bidang.map((x) => <button key={x.slug} type="button" aria-pressed={x === b} onClick={() => open(x.slug)}>{x.judul}</button>)}
      </div>
      <label className="peta-pilih">Bidang
        <select className="field" value={slug} onChange={(e) => open(e.target.value)}>{bidang.map((x) => <option key={x.slug} value={x.slug}>{x.judul}</option>)}</select>
      </label>
      <div className="peta-tahap" role="group" aria-label={b.jenjang}>
        {b.tahap.map((t, i) => <button key={t.judul} type="button" aria-pressed={i === col} aria-label={head(i)} onClick={() => setSemester(i + 1)}>{b.jenjang === "Semester" ? i + 1 : t.judul}</button>)}
      </div>

      <div className="peta-grid" style={{ "--n": b.tahap.length } as CSSProperties} onPointerLeave={() => setAt("")}>
        {b.tahap.map((t, i) => (
          <section key={t.judul} className={i === col ? "is-on" : ""} aria-label={head(i)}>
            <h3>{head(i)}</h3>
            <ul>
              {entri.filter((e) => e.bidang === b && e.tahap === i).map((e) => (
                <li key={e.slug}>
                  <Link to={e.url} className={`${e.subject ? "is-ready" : ""} ${state(e)}`} style={{ "--c": e.warna } as CSSProperties}
                    aria-label={`${e.subject?.title ?? e.judul}, ${e.subject ? "sudah lengkap" : "silabus"}`}
                    onPointerEnter={(ev) => { if (ev.pointerType === "mouse") setAt(e.slug); }} onFocus={() => setAt(e.slug)} onBlur={() => setAt("")}>
                    {e.subject?.title ?? e.pendek ?? e.judul}
                    {e.subject && <small>{e.subject.stats.materi} bab, {e.subject.stats.soal} soal</small>}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="peta-foot">
        <p className="peta-info">
          {focus
            ? <><b>{focus.judul}.</b> {focus.isi}{focus.dasar.length > 0 && <> Pelajari dulu: {names(focus.dasar.map(findEntri))}.</>}{entri.some((e) => e.dasar.includes(focus.slug)) && <> Membuka: {names(entri.filter((e) => e.dasar.includes(focus.slug)))}.</>}</>
            : b.ringkas}
        </p>
        {rumpun.length > 1 && (
          <div className="peta-rumpun" role="group" aria-label="Sorot kelompok">
            {rumpun.map(([key, r]) => <button key={key} type="button" aria-pressed={group === key} onClick={() => setGroup(group === key ? "" : key)} style={{ "--swipe": r.warna } as CSSProperties}><span className="swipe">{r.judul}</span></button>)}
          </div>
        )}
      </div>
    </section>
  );
}
