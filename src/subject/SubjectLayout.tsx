import { Suspense, useEffect, useRef, useState, type CSSProperties } from "react";
import { Navigate, NavLink, Outlet, useLocation, useParams } from "react-router";
import { findSubject } from "../content/subjects.ts";
import { catalogOf } from "../content/catalog.ts";
import { rememberSubject } from "../lib/last.ts";
import { useSubjectProgress } from "../progress/hooks.ts";
import { NotFoundPage } from "../pages/NotFoundPage.tsx";
import { ComingSoonPage } from "../pages/ComingSoonPage.tsx";
import { navCount, navFor } from "./nav.ts";
import type { SubjectContext } from "./context.ts";

export function SubjectLayout() {
  const { subject: segment = "" } = useParams();
  const { pathname, search, hash } = useLocation();
  const subject = findSubject(segment);
  const slug = subject?.slug ?? "";
  const progress = useSubjectProgress(slug);
  const [open, setOpen] = useState(false);
  const side = useRef<HTMLElement>(null);
  useEffect(() => {
    setOpen(false);
    // Daftar yang panjang digulir sampai halaman yang sedang dibuka terlihat.
    const nav = side.current, now = nav?.querySelector<HTMLElement>("li .active");
    if (nav && now && now.offsetTop + now.offsetHeight > nav.scrollTop + nav.clientHeight - 24) nav.scrollTop = now.offsetTop - nav.clientHeight / 2;
  }, [pathname]);
  useEffect(() => { if (slug) rememberSubject(slug); }, [slug]);
  if (!subject) return <NotFoundPage />;
  // Alamat lama (/clean-code, /sqa) dan salah huruf (/Cleancode) dialihkan ke bentuk kanonis.
  if (segment !== subject.path) {
    return <Navigate to={{ pathname: pathname.replace(/^\/[^/]+/, `/${subject.path}`), search, hash }} replace />;
  }
  if (subject.status === "soon") return <ComingSoonPage subject={subject} />;

  const entry = catalogOf(slug);
  const base = `/${subject.path}`;
  const ctx: SubjectContext = { subject };
  const page = (
    <Suspense fallback={<p role="status" className="py-10 text-center text-muted">Memuat...</p>}>
      <Outlet context={ctx} />
    </Suspense>
  );
  // Halaman depan mata kuliah sudah memuat semua bab dan latihan, jadi tidak butuh daftar di samping.
  if (pathname.replace(/\/$/, "") === base) return page;

  const items = navFor(subject).filter((it) => it.feature !== "materi");
  return (
    <div className="ruang" style={{ "--c": subject.color } as CSSProperties}>
      <nav ref={side} aria-label={`Isi ${subject.title}`} className="sisi no-print">
        <div className="sisi-top">
          <NavLink to={base} end className="sisi-judul"><span className="swipe">{subject.title}</span></NavLink>
          <button type="button" className="btn btn-outline" aria-expanded={open} aria-controls="sisi-isi" onClick={() => setOpen(!open)}>{open ? "Tutup" : "Daftar isi"}</button>
        </div>
        <div id="sisi-isi" className={open ? "is-open" : ""}>
          <h2>Bab</h2>
          <ol>
            {entry.materi.map((m, i) => (
              <li key={m.slug}><NavLink to={`${base}/materi/${m.slug}`}><b>{i + 1}</b><span><span className={progress.materi[m.slug] ? "swipe" : ""}>{m.judul}</span></span></NavLink></li>
            ))}
          </ol>
          <h2>Latihan dan alat</h2>
          <ul>
            {items.map((it) => {
              const c = navCount(it.feature, progress, entry);
              return <li key={it.to}><NavLink to={`${base}/${it.to}`}><span>{it.label}</span>{c && c.total > 0 && <small>{c.done > 0 ? `${c.done}/${c.total}` : c.total}</small>}</NavLink></li>;
            })}
          </ul>
        </div>
      </nav>
      <div className="isi">{page}</div>
    </div>
  );
}
