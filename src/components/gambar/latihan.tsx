import type { ReactNode } from "react";
import type { Feature } from "../../content/subjects.ts";
import { BAD, Baris, Benar, Garis, INK, Jam, Kotak, MARK, Panah } from "./dasar.tsx";

/** Gambar tiap jenis latihan, dipakai di daftar latihan dan di kepala halamannya. */
export const LATIHAN: Partial<Record<Feature, ReactNode>> = {
  pg: <>
    {[16, 58, 100].map((y, i) => <Kotak key={y} x={34} y={y} w={172} h={34} r={6} fill={i === 1 ? MARK : "#fff"}><Kotak x={43} y={y + 8} w={18} h={18} fill={i === 1 ? INK : "#fff"} /><Baris rows={[[74, y + 14, [84, 104, 64][i]!, i === 1 ? INK : undefined]]} /></Kotak>)}
    <Garis d="M47.500 75l3.500 3.600 6-7" c="#fff" w={3} />
  </>,
  isian: <>
    <Kotak x={26} y={34} w={188} h={82}><Baris rows={[[42, 52, 92], [146, 52, 50], [42, 92, 40]]} /><rect x="92" y="78" width="84" height="26" rx="3" fill={MARK} /><Garis d="M92 105H176" /></Kotak>
    <Garis d="M172 88l34-46 12 9-34 46-15 6z" fill="#fff" />
  </>,
  esai: <>
    <Kotak x={36} y={12} w={110} h={126}><Baris rows={[[50, 28, 60, INK], [50, 46, 82], [50, 60, 76], [50, 74, 84], [50, 88, 58], [50, 106, 80], [50, 120, 44]]} /></Kotak>
    {[34, 66, 98].map((y, i) => <Kotak key={y} x={160} y={y} w={44} h={24} fill={i < 2 ? MARK : "#fff"}>{i < 2 && <Benar x={182} y={y + 12} />}</Kotak>)}
  </>,
  coding: <>
    <Kotak x={30} y={18} w={180} h={114} r={7} fill={INK}><Baris rows={[[78, 38, 62, "#8d99b1"], [90, 56, 88, "#8d99b1"], [90, 74, 50, MARK], [78, 92, 26, "#8d99b1"]]} /><Garis d="M46 34l9 8-9 8" c={MARK} w={4} /><Garis d="M46 114H68" c={MARK} w={4} /></Kotak>
  </>,
  refactor: <>
    <Kotak x={24} y={14} w={74} h={122}><Baris rows={[[36, 28, 48], [36, 42, 38, BAD], [36, 56, 50, BAD], [36, 70, 42, BAD], [36, 84, 48, BAD], [36, 98, 30], [36, 112, 44]]} /></Kotak>
    <Panah x1={108} y1={75} x2={132} y2={75} />
    <Kotak x={142} y={20} w={74} h={48}><Baris rows={[[154, 32, 48, MARK], [154, 48, 34]]} /></Kotak><Kotak x={142} y={82} w={74} h={48}><Baris rows={[[154, 94, 40, MARK], [154, 110, 48]]} /></Kotak>
  </>,
  diagram: <>
    <Garis d="M98 58H140V96" /><Garis d="M140 96l-8-12h16z" fill="#fff" />
    <Kotak x={22} y={22} w={76} h={72}><path d="M23.500 23.500h73v18h-73z" fill={MARK} /><Garis d="M22 42H98M22 66H98" /><Baris rows={[[40, 29, 38, INK], [32, 51, 44], [32, 76, 34]]} /></Kotak>
    <Kotak x={104} y={98} w={76} h={36}><Garis d="M104 114H180" /><Baris rows={[[122, 103, 38, INK], [114, 121, 46]]} /></Kotak>
  </>,
  kasus: <>
    <Kotak x={74} y={14} w={74} h={70} turn={-5}><Baris rows={[[86, 28, 44], [86, 42, 32]]} /></Kotak><Kotak x={116} y={20} w={70} h={70} turn={6}><Baris rows={[[128, 34, 42, BAD], [128, 48, 30]]} /></Kotak>
    <Garis d="M36 130V56h52l12 14h104v60z" fill={MARK} /><Baris rows={[[54, 106, 62, INK]]} h={7} />
  </>,
  ujian: <><Garis d="M110 14h20M120 14v12M160 34l8-8" w={5} /><Jam x={120} y={82} r={54} /></>,
  kartu: <>
    <Kotak x={52} y={28} w={118} h={80} r={8} turn={-9} /><Kotak x={72} y={40} w={118} h={80} r={8} fill={MARK} turn={4}><Baris rows={[[96, 70, 70, INK], [96, 86, 46, INK]]} h={8} /></Kotak>
  </>,
  kuis: <>
    <Garis d="M34 22h120a8 8 0 0 1 8 8v52a8 8 0 0 1-8 8H78l-22 20V90H34a8 8 0 0 1-8-8V30a8 8 0 0 1 8-8z" fill="#fff" /><Baris rows={[[44, 40, 82], [44, 56, 100, MARK], [44, 72, 58]]} />
    <circle cx="180" cy="102" r="30" fill={MARK} stroke={INK} strokeWidth="2.5" /><text x="180" y="115" textAnchor="middle" fontSize="36" fontWeight="800" fill={INK}>?</text>
  </>,
  kamus: <>
    <Kotak x={40} y={16} w={150} h={118} r={6}><Baris rows={[[56, 32, 48, MARK], [56, 46, 104], [56, 58, 80], [56, 80, 62, MARK], [56, 94, 96], [56, 106, 70]]} h={7} /></Kotak>
    {["A", "K", "Z"].map((t, i) => <Kotak key={t} x={190} y={26 + i * 34} w={24} h={26} fill={i === 1 ? MARK : "#fff"} r={3}><text x="202" y={44 + i * 34} textAnchor="middle" fontSize="15" fontWeight="750" fill={INK}>{t}</text></Kotak>)}
  </>,
  "alat-diagram": <>
    <Kotak x={22} y={20} w={196} h={110} r={6}><path d="M23.500 21.500h84v107h-84z" fill="#e9eefb" /><Garis d="M108 20V130" /><Baris rows={[[34, 36, 40, INK], [44, 52, 48], [44, 68, 36], [34, 84, 52, MARK], [44, 100, 40]]} /><Garis d="M163 62V78M138 92V78H188V92" /></Kotak>
    <Kotak x={142} y={36} w={42} h={26} fill={MARK} /><Kotak x={120} y={92} w={36} h={24} /><Kotak x={170} y={92} w={36} h={24} />
  </>,
};
