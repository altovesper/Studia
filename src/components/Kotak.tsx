/** Satu kotak kecil untuk satu soal: terisi bila benar, merah muda bila masih salah. Angkanya selalu ditulis di dekatnya. */
export function KotakSoal({ ok, no, total }: { ok: number; no: number; total: number }) {
  return <span className="kotak" aria-hidden="true">{Array.from({ length: total }, (_, i) => <i key={i} className={i < ok ? "is-ok" : i < ok + no ? "is-no" : ""} />)}</span>;
}
