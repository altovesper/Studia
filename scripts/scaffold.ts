import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { bidang } from "../src/content/kurikulum/daftar.ts";
import type { Pelajaran } from "../src/content/kurikulum/types.ts";

export const findPelajaran = (slug: string): Pelajaran | undefined =>
  bidang.flatMap((b) => b.tahap.flatMap((t) => t.pelajaran)).find((p) => p.slug === slug);

const fileName = (topik: string) => topik.normalize("NFKD").replace(/[^\w\s-]/g, "").trim().split(/[\s-]+/).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("_");

const chapter = (n: number, topik: string) => `# ${n}. ${topik}

Belum ditulis.

## Inti yang perlu dipahami

## Contoh

## Yang sering tertukar

## Ringkasan
`;

/** Siapkan content/<slug>/ dari silabusnya. Folder yang sudah ada tidak pernah ditimpa. */
export function scaffold(contentDir: string, p: Pelajaran): string[] {
  const dir = join(contentDir, p.slug);
  if (existsSync(dir)) throw new Error(`content/${p.slug}/ sudah ada, tidak ada yang diubah.`);
  mkdirSync(join(dir, "materi"), { recursive: true });
  const files: [string, string][] = [
    ...p.topik.map((t, i): [string, string] => [`materi/${String(i + 1).padStart(2, "0")}_${fileName(t)}.md`, chapter(i + 1, t)]),
    ...["kamus", "pg", "isian", "esai", "rencana"].map((k): [string, string] => [`${k}.json`, "[]\n"]),
  ];
  for (const [name, text] of files) writeFileSync(join(dir, name), text);
  return files.map(([name]) => `content/${p.slug}/${name}`);
}
