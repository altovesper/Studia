import { useEffect, useState } from "react";
import { renderMermaid } from "../lib/mermaid.ts";

export function Mermaid({ code, label = "Diagram" }: { code: string; label?: string }) {
  const [state, setState] = useState<{ svg?: string; error?: string }>({});

  useEffect(() => {
    let live = true;
    setState({});
    const timer = setTimeout(() => {
      renderMermaid(code).then(
        (svg) => live && setState({ svg }),
        (e: unknown) => live && setState({ error: e instanceof Error ? e.message : "Sintaks tidak valid" }),
      );
    }, 150);
    return () => { live = false; clearTimeout(timer); };
  }, [code]);

  if (state.error) {
    return <p role="alert" className="rounded-lg border-2 border-brick bg-brick-soft p-3 text-[16px] tabular-nums text-brick">{state.error}</p>;
  }
  if (!state.svg) return <p className="text-[15px] text-muted" role="status">Menggambar diagram...</p>;
  return (
    <div
      role="img"
      aria-label={label}
      className="overflow-x-auto rounded-lg border border-line bg-white p-4 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
      dangerouslySetInnerHTML={{ __html: state.svg }}
    />
  );
}
