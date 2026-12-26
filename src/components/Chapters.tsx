/** Satu ruas satu bab, terisi bila babnya sudah ditandai selesai. */
export function Chapters({ done }: { done: readonly boolean[] }) {
  const n = done.filter(Boolean).length;
  return (
    <span className="ruas" role="img" aria-label={`${n} dari ${done.length} bab selesai`}>
      {done.map((d, i) => <i key={i} className={d ? "is-done" : ""} />)}
    </span>
  );
}
