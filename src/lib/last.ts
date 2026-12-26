import type { Subject } from "../content/subjects.ts";
import { catalogOf } from "../content/catalog.ts";
import type { SubjectProgress } from "../progress/schema.ts";

const KEY = "studia:terakhir";

/** Mata kuliah yang terakhir dibuka di perangkat ini. */
export function lastSubject(): string {
  try { return localStorage.getItem(KEY) ?? ""; } catch { return ""; }
}

export function rememberSubject(slug: string): void {
  try { localStorage.setItem(KEY, slug); } catch { /* mode privat: hanya tidak diingat */ }
}

export interface NextStep { index: number; slug: string; judul: string; menit: number; started: boolean; allRead: boolean }

/** Bab pertama yang belum ditandai selesai. Bila semua sudah, kembali ke bab satu untuk mengulang. */
export function nextChapter(subject: Subject, p: SubjectProgress): NextStep | undefined {
  const { materi } = catalogOf(subject.slug);
  const open = materi.findIndex((m) => !p.materi[m.slug]);
  const index = open < 0 ? 0 : open;
  const m = materi[index];
  return m && { ...m, index, started: Object.keys(p.materi).length > 0, allRead: open < 0 };
}
