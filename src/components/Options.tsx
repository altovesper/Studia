import { Icon } from "./Icon.tsx";
import { Markdown } from "./Markdown.tsx";

const LETTERS = "ABCDEF";

interface Props {
  opts: readonly string[];
  picked: number | null | undefined;
  /** Diisi setelah kunci boleh dibuka. */
  answer?: number;
  onPick: (k: number) => void;
}

/** Pilihan jawaban. Kunci yang benar disapu stabilo, dan statusnya juga ditulis dengan kata. */
export function Options({ opts, picked, answer, onPick }: Props) {
  const open = answer !== undefined;
  return (
    <div className="opts" role="group" aria-label="Pilihan jawaban">
      {opts.map((o, k) => {
        const mine = picked === k, right = open && k === answer, wrong = open && mine && !right;
        return (
          <button key={k} type="button" disabled={open} aria-pressed={mine} onClick={() => onPick(k)} className={right ? "is-right" : wrong ? "is-wrong" : mine ? "is-mine" : ""}>
            <b>{right ? <Icon name="check" /> : wrong ? <Icon name="cross" /> : LETTERS[k]}</b>
            <span><span className={right ? "swipe swipe-in" : ""}><Markdown inline md={o} /></span></span>
            {(right || wrong) && <small>{right ? (mine ? "Jawabanmu benar" : "Kunci") : "Jawabanmu"}</small>}
          </button>
        );
      })}
    </div>
  );
}
