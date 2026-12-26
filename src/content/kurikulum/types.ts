export interface Pelajaran {
  slug: string;
  judul: string;
  /** Nama singkat untuk peta kurikulum bila judulnya panjang. */
  pendek?: string;
  /** Bobot di kurikulum acuan. */
  sks: number;
  rumpun: string;
  isi: string;
  topik: string[];
  /** Slug pelajaran yang sebaiknya selesai lebih dulu. */
  dasar: string[];
  pilihan: boolean;
  /** Slug di subjects.ts bila materi dan soalnya sudah ada. */
  siap?: string;
}

export interface Rumpun { judul: string; warna: string }
export interface Tahap { judul: string; pelajaran: Pelajaran[] }
export interface Sumber { judul: string; url: string }

export interface Bidang {
  slug: string;
  judul: string;
  ringkas: string;
  /** "Semester" memakai nomor, "Tahap" memakai judulnya. */
  jenjang: "Semester" | "Tahap";
  rumpun: Record<string, Rumpun>;
  tahap: Tahap[];
  sumber: Sumber[];
}

interface Lain { dasar?: string; pilihan?: boolean; siap?: string; pendek?: string }

/** Satu baris silabus. Topik dan dasar dipisah titik koma supaya mudah disunting. */
export function pelajaran(slug: string, judul: string, sks: number, rumpun: string, isi: string, topik: string, lain: Lain = {}): Pelajaran {
  const split = (s: string) => s.split(";").map((x) => x.trim()).filter(Boolean);
  return { slug, judul, sks, rumpun, isi, topik: split(topik), dasar: split(lain.dasar ?? ""), pilihan: lain.pilihan ?? false, siap: lain.siap, pendek: lain.pendek };
}
