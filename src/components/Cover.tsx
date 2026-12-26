import type { ReactNode } from "react";
import { catalogOf } from "../content/catalog.ts";
import type { Subject } from "../content/subjects.ts";
import { Icon } from "./Icon.tsx";

const M = ({ children }: { children: ReactNode }) => <span className="swipe">{children}</span>;
const K = ({ children }: { children: ReactNode }) => <span className="text-pen">{children}</span>;

const Params = () => <M>String nama, String alamat, String telp</M>;

/** Potongan kode dengan Data Clumps yang sudah distabilo, dari bab Bloaters. */
const CodeSheet = () => (
  <>
    <pre>
      <span><K>class</K> Struk {"{"}</span>
      <span className="in"><K>void</K> cetak(<Params />) {"{"}</span>
      <span className="in2">kepala(nama);</span>
      <span className="in2">kaki(alamat, telp);</span>
      <span className="in">{"}"}</span>
      <span className="in"><K>void</K> kirim(<Params />) {"{"}</span>
      <span className="in2">kurir.antar(nama, alamat, telp);</span>
      <span className="in">{"}"}</span>
      <span>{"}"}</span>
    </pre>
    <p>Tiga data yang selalu muncul bersama. Namanya <b>Data Clumps</b>.</p>
  </>
);

/** Uji nilai batas: satu baris gagal tepat di angka batasnya. */
const TestSheet = () => (
  <>
    <table>
      <thead><tr><th>Panjang sandi</th><th>Harusnya</th><th>Hasil</th></tr></thead>
      <tbody>
        <tr><td>7 huruf</td><td>Ditolak</td><td>Ditolak</td></tr>
        <tr className="is-hit"><td>8 huruf</td><td>Diterima</td><td><M>Ditolak</M></td></tr>
        <tr><td>9 huruf</td><td>Diterima</td><td>Diterima</td></tr>
      </tbody>
    </table>
    <p>Aturannya minimal 8 huruf. Bug-nya ada <b>tepat di batas</b>.</p>
  </>
);

const STAGES = [["Build", "ok"], ["Test", "ok"], ["Scan", "no"], ["Deploy", "wait"]] as const;

/** Pipeline yang berhenti di pemindaian keamanan. */
const PipeSheet = () => (
  <>
    <ol className="pipe">
      {STAGES.map(([name, state]) => <li key={name} className={`is-${state}`}><i>{state !== "wait" && <Icon name={state === "ok" ? "check" : "cross"} />}</i>{name}</li>)}
    </ol>
    <p>Ada celah di image, jadi pipeline <b>berhenti sebelum deploy</b>.</p>
  </>
);

const SHEETS: Record<string, () => ReactNode> = { "clean-code": CodeSheet, sqa: TestSheet, devops: PipeSheet };

/** Sampul pelajaran: contoh dari isinya sendiri. Pelajaran tanpa sampul khusus memakai daftar babnya. */
export function Cover({ subject }: { subject: Subject }) {
  const Sheet = SHEETS[subject.slug];
  return (
    <div className="cover" aria-hidden="true">
      <div className="cover-sheet">
        {Sheet ? <Sheet /> : <ol className="cover-toc">{catalogOf(subject.slug).materi.slice(0, 5).map((m) => <li key={m.slug}>{m.judul}</li>)}</ol>}
      </div>
    </div>
  );
}
