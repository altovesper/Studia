import type { Feature } from "../../content/subjects.ts";
import { BAB } from "./bab.tsx";
import { Baris, Kotak, MARK } from "./dasar.tsx";
import { LATIHAN } from "./latihan.tsx";

const UMUM = <Kotak x={66} y={16} w={108} h={118}><Baris rows={[[82, 34, 58, MARK], [82, 52, 74], [82, 68, 64], [82, 84, 76], [82, 100, 40]]} /></Kotak>;

const Svg = ({ children }: { children: React.ReactNode }) => <svg viewBox="0 0 240 150" aria-hidden="true">{children}</svg>;

/** Gambar sebuah bab. Bab baru yang belum digambar memakai lembar catatan. */
export const GambarBab = ({ subject, bab }: { subject: string; bab: string }) => <Svg>{BAB[`${subject}/${bab}`] ?? UMUM}</Svg>;
/** Gambar untuk sebuah tautan rencana: gambar babnya bila menuju materi, selain itu gambar latihannya. */
export function GambarHari({ subject, tautan }: { subject: string; tautan: readonly { ke: string }[] }) {
  const bab = tautan.find((t) => t.ke.startsWith("materi/"));
  if (bab) return <GambarBab subject={subject} bab={bab.ke.slice(7)} />;
  return <GambarLatihan jenis={(tautan[0]?.ke.split("/").pop() ?? "materi") as Feature} />;
}

export const GambarLatihan = ({ jenis }: { jenis: Feature }) => <Svg>{LATIHAN[jenis] ?? UMUM}</Svg>;
