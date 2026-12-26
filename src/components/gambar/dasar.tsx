import type { ReactNode } from "react";

/* Bahan gambar: kertas putih, garis tinta, satu warna stabilo milik pelajaran, dan merah muda untuk yang bermasalah.
   Semua gambar memakai bidang 240 x 150. */
export const INK = "#17223b";
export const MARK = "var(--c, #ffe04a)";
export const BAD = "#ffb3c7";
export const GREY = "#c3ccdb";

type Line = { d: string; w?: number; c?: string; dash?: boolean; fill?: string };
export const Garis = ({ d, w = 2.5, c = INK, dash = false, fill = "none" }: Line) =>
  <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash ? "5 6" : undefined} />;

type Box = { x: number; y: number; w: number; h: number; fill?: string; r?: number; dash?: boolean; turn?: number; children?: ReactNode };
export const Kotak = ({ x, y, w, h, fill = "#fff", r = 4, dash = false, turn = 0, children }: Box) => (
  <g transform={turn ? `rotate(${turn} ${x + w / 2} ${y + h / 2})` : undefined}>
    <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={INK} strokeWidth="2.5" strokeDasharray={dash ? "5 6" : undefined} />
    {children}
  </g>
);

/** Baris teks: [x, y, panjang, warna]. */
export const Baris = ({ rows, h = 6 }: { rows: [number, number, number, string?][]; h?: number }) =>
  <>{rows.map(([x, y, w, c = GREY], i) => <rect key={i} x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />)}</>;

export const Titik = ({ x, y, r = 7, fill = "#fff" }: { x: number; y: number; r?: number; fill?: string }) => <circle cx={x} cy={y} r={r} fill={fill} stroke={INK} strokeWidth="2.5" />;

export const Benar = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <Garis d={`M${x - 5 * s} ${y}l${3.6 * s} ${3.8 * s}l${7 * s} ${-8 * s}`} w={3} />;
export const Salah = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <Garis d={`M${x - 4.5 * s} ${y - 4.5 * s}l${9 * s} ${9 * s}m0 ${-9 * s}l${-9 * s} ${9 * s}`} w={3} />;

/** Panah lurus mendatar atau tegak, berujung di titik akhir. */
export function Panah({ x1, y1, x2, y2, dash = false }: { x1: number; y1: number; x2: number; y2: number; dash?: boolean }) {
  const a = Math.atan2(y2 - y1, x2 - x1), p = (t: number) => `${(x2 - 9 * Math.cos(a + t)).toFixed(1)} ${(y2 - 9 * Math.sin(a + t)).toFixed(1)}`;
  return <><Garis d={`M${x1} ${y1}L${x2} ${y2}`} dash={dash} /><Garis d={`M${p(0.5)}L${x2} ${y2}L${p(-0.5)}`} /></>;
}

export const Orang = ({ x, y, fill = "#fff" }: { x: number; y: number; fill?: string }) => (
  <><Garis d={`M${x - 14} ${y + 28}c0-20 28-20 28 0z`} fill={fill} /><circle cx={x} cy={y} r="8" fill={fill} stroke={INK} strokeWidth="2.5" /></>
);

export const Tabung = ({ x, y, w = 52, h = 56, fill = "#fff", dash = false }: { x: number; y: number; w?: number; h?: number; fill?: string; dash?: boolean }) => (
  <>
    <Garis d={`M${x} ${y}v${h}a${w / 2} 9 0 0 0 ${w} 0v${-h}`} fill={fill} dash={dash} />
    <ellipse cx={x + w / 2} cy={y} rx={w / 2} ry="9" fill={fill} stroke={INK} strokeWidth="2.5" strokeDasharray={dash ? "5 6" : undefined} />
  </>
);

export const Jam = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <>
    <circle cx={x} cy={y} r={r} fill="#fff" stroke={INK} strokeWidth="2.5" />
    <path d={`M${x} ${y}V${y - r + 5}A${r - 5} ${r - 5} 0 0 1 ${x + r - 5} ${y}Z`} fill={MARK} />
    <Garis d={`M${x} ${y - r + 9}V${y}H${x + r - 11}`} w={3} />
  </>
);

export const Kunci = ({ x, y }: { x: number; y: number }) => (
  <><Garis d={`M${x + 14} ${y}h46v14m-14-14v10`} w={6} /><circle cx={x} cy={y} r="14" fill={MARK} stroke={INK} strokeWidth="2.5" /><circle cx={x - 3} cy={y} r="3.5" fill={INK} /></>
);

export const Gembok = ({ x, y }: { x: number; y: number }) => (
  <><Garis d={`M${x - 9} ${y}v-8a9 9 0 0 1 18 0v8`} /><Kotak x={x - 15} y={y} w={30} h={24} fill={MARK} /><circle cx={x} cy={y + 11} r="3" fill={INK} /></>
);
