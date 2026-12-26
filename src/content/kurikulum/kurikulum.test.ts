import { subjects } from "../subjects.ts";
import { bidang, cari, entri, findEntri } from "./index.ts";

describe("kurikulum", () => {
  it("slug unik dan setiap prasyarat menunjuk pelajaran yang ada", () => {
    expect(new Set(entri.map((e) => e.slug)).size).toBe(entri.length);
    for (const e of entri) for (const d of e.dasar) expect(findEntri(d), `${e.slug} -> ${d}`).toBeDefined();
  });

  it("prasyarat tidak berada di tahap yang lebih akhir", () => {
    for (const e of entri) for (const d of e.dasar) expect(findEntri(d)!.tahap, `${e.slug} -> ${d}`).toBeLessThanOrEqual(e.tahap);
  });

  it("semua mata kuliah yang siap punya tempat di peta", () => {
    for (const s of subjects) expect(entri.some((e) => e.subject === s), s.slug).toBe(true);
  });

  it("setiap silabus punya minimal lima topik, rumpun dikenal, dan bidangnya bersumber", () => {
    for (const e of entri) {
      expect(e.bidang.rumpun[e.rumpun], e.slug).toBeDefined();
      if (!e.subject) expect(e.topik.length, e.slug).toBeGreaterThanOrEqual(5);
    }
    for (const b of bidang.filter((x) => x.slug !== "soft-skill")) expect(b.sumber.length, b.slug).toBeGreaterThan(0);
    expect(bidang[0]!.tahap).toHaveLength(8);
  });

  it("mencari lewat judul, singkatan, dan topik", () => {
    expect(cari("sqa")[0]?.entri.subject?.slug).toBe("sqa");
    expect(cari("normalisasi")[0]).toMatchObject({ topik: "Normalisasi", entri: { slug: "basis-data" } });
    expect(cari("a")).toEqual([]);
  });
});
