import type { ReactNode } from "react";
import type { Feature } from "../content/subjects.ts";
import { GambarLatihan } from "./gambar/Gambar.tsx";

export function PageHeader({ title, gambar, children }: { title: string; gambar?: Feature; children?: ReactNode }) {
  return (
    <header className={`kepala ${gambar ? "has-gambar" : ""}`}>
      <div>
        <h1>{title}</h1>
        {children && <div>{children}</div>}
      </div>
      {gambar && <GambarLatihan jenis={gambar} />}
    </header>
  );
}
