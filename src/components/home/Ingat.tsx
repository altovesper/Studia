const LINES = [100, 94, 98, 88, 96, 100, 91, 72, 97, 100, 90, 95, 99, 64];
const TOTAL = LINES.reduce((a, b) => a + b, 0);

/** Satu halaman bacaan. Bagian yang masih diingat disapu stabilo sebanding dengan persennya. */
function Halaman({ percent, color }: { percent: number; color: string }) {
  let left = (TOTAL * percent) / 100;
  return (
    <svg viewBox="0 0 220 236" className="halaman" aria-hidden="true">
      {LINES.map((w, i) => {
        const hit = Math.max(0, Math.min(w, left));
        left -= hit;
        const y = 12 + i * 16;
        return <g key={i}>{hit > 0 && <rect x="8" y={y - 6} width={hit * 2.04} height="12" fill={color} />}<path d={`M10 ${y}h${w * 2}`} stroke="#c3ccdb" strokeWidth="3" />{hit > 0 && <path d={`M10 ${y}h${hit * 2}`} stroke="#17223b" strokeWidth="3" />}</g>;
      })}
    </svg>
  );
}

/** Angka dari dua penelitian yang ditautkan di bawah. */
export function Ingat() {
  return (
    <section className="band ingat">
      <div>
        <h2>Kenapa setiap bab punya soal?</h2>
        <p className="lead">Dalam sebuah percobaan, mahasiswa yang diuji setelah membaca mengingat lebih banyak seminggu kemudian daripada yang membaca ulang.</p>
        <p className="lead">Padahal dari 177 mahasiswa yang disurvei, 148 memilih membaca ulang dan hanya 19 yang berlatih mengingat.</p>
        <p className="source">
          <a className="link" href="https://pubmed.ncbi.nlm.nih.gov/16507066/" target="_blank" rel="noopener noreferrer">Roediger dan Karpicke, 2006</a>, percobaan 1, 120 mahasiswa.{" "}
          <a className="link" href="https://pubmed.ncbi.nlm.nih.gov/19358016/" target="_blank" rel="noopener noreferrer">Karpicke, Butler dan Roediger, 2009</a>, boleh menyebut lebih dari satu cara. Keduanya meneliti cara belajar, bukan Studia.
        </p>
      </div>
      <figure><Halaman percent={42} color="#d5dce8" /><figcaption><b>42%</b> diingat setelah membaca ulang</figcaption></figure>
      <figure><Halaman percent={56} color="#ffe04a" /><figcaption><b>56%</b> diingat setelah diuji</figcaption></figure>
    </section>
  );
}
