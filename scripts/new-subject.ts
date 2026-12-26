// npm run pelajaran -- <slug>: siapkan folder konten dari silabus di src/content/kurikulum/.
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { findPelajaran, scaffold } from "./scaffold.ts";

const slug = process.argv[2] ?? "";
const p = findPelajaran(slug);
if (!p) {
  console.error(`"${slug}" tidak ada di kurikulum. Tambahkan dulu silabusnya di src/content/kurikulum/.`);
  process.exit(1);
}

try {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  scaffold(join(root, "content"), p).forEach((f) => console.log(`  ${f}`));
  console.log(`\nIsi berkas di atas, lalu nyalakan pelajarannya:
  1. tambahkan entri "${slug}" di src/content/subjects.ts dengan satu warna stabilo
  2. tambahkan siap: "${slug}" pada pelajarannya di src/content/kurikulum/`);
} catch (e) {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
}
