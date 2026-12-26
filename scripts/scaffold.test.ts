import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { bidang } from "../src/content/kurikulum/daftar.ts";
import { loadSubject } from "./content-loader.ts";
import { findPelajaran, scaffold } from "./scaffold.ts";

describe("kerangka pelajaran baru", () => {
  let dir = "";
  beforeEach(() => { dir = mkdtempSync(join(tmpdir(), "studia-")); });
  afterEach(() => rmSync(dir, { recursive: true, force: true }));

  it("setiap pelajaran di kurikulum menghasilkan folder yang lolos pemeriksaan konten", () => {
    for (const p of bidang.flatMap((b) => b.tahap.flatMap((t) => t.pelajaran))) {
      scaffold(dir, p);
      const { errors, data } = loadSubject(join(dir, p.slug));
      expect(errors, p.slug).toEqual([]);
      expect(data.catalog.materi.map((m) => m.judul), p.slug).toEqual(p.topik);
      expect(new Set(data.catalog.materi.map((m) => m.slug)).size, p.slug).toBe(p.topik.length);
    }
  });

  it("tidak menimpa folder yang sudah ada", () => {
    const p = findPelajaran("basis-data")!;
    const [first] = scaffold(dir, p);
    expect(() => scaffold(dir, p)).toThrow(/sudah ada/);
    expect(readFileSync(join(dir, first!.replace("content/", "")), "utf8")).toContain("Belum ditulis.");
  });
});
