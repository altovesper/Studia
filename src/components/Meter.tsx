/** Batang kemajuan. Isinya selalu warna stabilo di atas rel berwarna garis. */
export function Meter({ done, total }: { done: number; total: number }) {
  const w = total ? Math.round((done * 100) / total) : 0;
  return <span className="meter" role="presentation"><i style={{ width: `${w}%` }} /></span>;
}
