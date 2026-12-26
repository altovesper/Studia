import type { CatalogEntry } from "../content/catalog.ts";
import type { Feature, Subject } from "../content/subjects.ts";
import type { SubjectProgress } from "../progress/schema.ts";

export interface NavItem {
  feature: Feature;
  to: string;
  label: string;
}

// Urutannya urutan tampil: latihan dulu, lalu ujian, hafalan, dan alat.
const ALL: NavItem[] = [
  { feature: "materi", to: "materi", label: "Materi" },
  { feature: "pg", to: "latihan/pg", label: "Pilihan ganda" },
  { feature: "isian", to: "latihan/isian", label: "Isian" },
  { feature: "esai", to: "latihan/esai", label: "Esai" },
  { feature: "coding", to: "latihan/coding", label: "Ngoding" },
  { feature: "refactor", to: "latihan/refactor", label: "Refactoring" },
  { feature: "diagram", to: "latihan/diagram", label: "Class diagram" },
  { feature: "kasus", to: "kasus", label: "Kasus" },
  { feature: "ujian", to: "ujian", label: "Simulasi ujian" },
  { feature: "kartu", to: "kartu", label: "Kartu kilat" },
  { feature: "kuis", to: "kuis", label: "Kuis tebak" },
  { feature: "kamus", to: "kamus", label: "Kamus" },
  { feature: "alat-diagram", to: "alat/diagram", label: "Playground diagram" },
];

export function navFor(subject: Pick<Subject, "features">): NavItem[] {
  return ALL.filter((i) => subject.features.includes(i.feature));
}

/** Hitungan "x/y" kecil di sidebar; null bila fitur tidak punya hitungan. */
export function navCount(feature: Feature, p: SubjectProgress, entry: CatalogEntry): { done: number; total: number } | null {
  const n = entry.stats.soalPerJenis;
  const ok = (r: Record<string, string>) => Object.values(r).filter((v) => v === "ok").length;
  switch (feature) {
    case "materi": return { done: Object.keys(p.materi).length, total: entry.stats.materi };
    case "kasus": return { done: Object.keys(p.kasus).length, total: entry.stats.kasus };
    case "pg": return { done: ok(p.pg), total: n.pg };
    case "isian": return { done: ok(p.isian), total: n.isian };
    case "esai": return { done: ok(p.esai), total: n.esai };
    case "coding": return { done: Object.keys(p.coding).length, total: n.coding };
    case "refactor": return { done: Object.keys(p.refactor).length, total: n.refactor };
    case "diagram": return { done: Object.keys(p.diagram).length, total: n.diagram };
    default: return null;
  }
}
