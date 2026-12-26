let ready: Promise<typeof import("mermaid").default> | null = null;
let counter = 0;

function load() {
  ready ??= import("mermaid").then(({ default: mermaid }) => {
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      theme: "base",
      fontFamily: "Atkinson Hyperlegible Next Variable, system-ui, sans-serif",
      themeVariables: {
        primaryColor: "#eef3fb", primaryBorderColor: "#17223b", primaryTextColor: "#17223b",
        lineColor: "#17223b", secondaryColor: "#fff1a6", tertiaryColor: "#ffffff",
      },
    });
    return mermaid;
  });
  return ready;
}

/** Render kode Mermaid menjadi SVG. Pustaka baru diunduh saat pertama kali dipanggil. */
export async function renderMermaid(code: string): Promise<string> {
  const mermaid = await load();
  const { svg } = await mermaid.render(`mmd-${++counter}`, code);
  return svg;
}
