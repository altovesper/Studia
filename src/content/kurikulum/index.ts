import { subjects, type Subject } from "../subjects.ts";
import { bidang } from "./daftar.ts";
import type { Bidang, Pelajaran } from "./types.ts";

export type { Bidang, Pelajaran } from "./types.ts";

export { bidang } from "./daftar.ts";

export interface Entri extends Pelajaran {
  bidang: Bidang;
  /** Nomor tahap mulai dari 0. */
  tahap: number;
  warna: string;
  /** Terisi bila materi dan soalnya sudah ada. */
  subject?: Subject;
  url: string;
}

export const entri: readonly Entri[] = bidang.flatMap((b) => b.tahap.flatMap((t, tahap) => t.pelajaran.map((p) => {
  const subject = p.siap ? subjects.find((s) => s.slug === p.siap && s.status === "ready") : undefined;
  return { ...p, bidang: b, tahap, warna: subject?.color ?? b.rumpun[p.rumpun]?.warna ?? "#ffffff", subject, url: subject ? `/${subject.path}` : `/silabus/${p.slug}` };
})));

const bySlug = new Map(entri.map((e) => [e.slug, e]));
export const findEntri = (slug: string): Entri | undefined => bySlug.get(slug);

export const tempat = (e: Entri): string => e.bidang.jenjang === "Semester"
  ? `${e.bidang.judul}, semester ${e.tahap + 1}`
  : `${e.bidang.judul}, bagian ${e.bidang.tahap[e.tahap]?.judul}`;

export interface Hasil { entri: Entri; topik?: string }

/** Cari di judul dulu, lalu di topik. Pelajaran yang sudah siap naik ke atas. */
export function cari(kata: string, batas = 7): Hasil[] {
  const q = kata.trim().toLowerCase();
  if (q.length < 2) return [];
  const nilai = entri.flatMap((e) => {
    const judul = `${e.judul} ${e.subject?.title ?? ""}`.toLowerCase();
    const topik = e.topik.find((t) => t.toLowerCase().includes(q));
    const skor = judul.startsWith(q) ? 0 : judul.includes(q) ? 1 : topik ? 2 : -1;
    return skor < 0 ? [] : [{ entri: e, topik: skor === 2 ? topik : undefined, skor: skor - (e.subject ? 0.5 : 0) }];
  });
  return nilai.sort((a, b) => a.skor - b.skor).slice(0, batas).map(({ entri: e, topik }) => ({ entri: e, topik }));
}
