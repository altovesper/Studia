import { useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { Chapters } from "../components/Chapters.tsx";
import { DataDialog } from "../components/DataDialog.tsx";
import { KotakSoal } from "../components/Kotak.tsx";
import { PageHeader } from "../components/PageHeader.tsx";
import { catalogOf } from "../content/catalog.ts";
import { subjects } from "../content/subjects.ts";
import { nextChapter } from "../lib/last.ts";
import { emptySubject, subjectTally } from "../progress/model.ts";
import { useProgressFile } from "../progress/hooks.ts";
import { navCount, navFor } from "../subject/nav.ts";

export function ProgresPage() {
  const file = useProgressFile();
  const [open, setOpen] = useState(false);
  return (
    <section className="wrap py-[clamp(28px,3.4vw,60px)]">
      <PageHeader title="Rapor">Semua angka dihitung dari data di perangkat ini. Tidak ada yang dikirim ke server.</PageHeader>
      <ul className="rapor">
        {subjects.filter((s) => s.status === "ready").map((s) => {
          const entry = catalogOf(s.slug);
          const p = file.subjects[s.slug] ?? emptySubject();
          const t = subjectTally(p, entry);
          const next = nextChapter(s, p);
          const parts = navFor(s).filter((i) => i.feature !== "materi").map((i) => ({ i, c: navCount(i.feature, p, entry) })).filter((x) => x.c && x.c.total > 0);
          const missed = (f: string) => (f === "pg" || f === "isian" || f === "esai" ? Object.values(p[f]).filter((v) => v === "no").length : 0);
          return (
            <li key={s.slug} style={{ "--c": s.color } as CSSProperties}>
              <div className="rapor-top">
                <h2><Link to={`/${s.path}`} className="hover:underline">{s.title}</Link></h2>
                <p className="angka">{t.percent}%</p>
              </div>
              <div className="rapor-isi">
                <p className="flex flex-wrap items-center justify-between gap-2"><b>Bab</b><Chapters done={entry.materi.map((m) => Boolean(p.materi[m.slug]))} /></p>
                <ul>{parts.map(({ i, c }) => <li key={i.to}><Link to={`/${s.path}/${i.to}`}><span>{i.label}</span><small>{c!.done}/{c!.total}</small><KotakSoal ok={c!.done} no={missed(i.feature)} total={c!.total} /></Link></li>)}</ul>
                {next && <Link to={`/${s.path}/materi/${next.slug}`} className="btn btn-primary mt-auto w-full">{next.allRead ? "Ulangi" : next.started ? "Lanjut" : "Mulai"} bab {next.index + 1}</Link>}
              </div>
            </li>
          );
        })}
      </ul>
      <div className="note mt-12 flex flex-wrap items-center justify-between gap-4">
        <p><b>Pindah perangkat?</b> Unduh cadangan rapormu, lalu masukkan di perangkat baru.</p>
        <button type="button" className="btn btn-ink" onClick={() => setOpen(true)}>Kelola data</button>
      </div>
      <DataDialog open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
