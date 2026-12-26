import { useSyncExternalStore } from "react";

const KEY = "studia:semester";
const listeners = new Set<() => void>();

function read(): number {
  try { return Number(localStorage.getItem(KEY)) || 0; } catch { return 0; }
}

export function setSemester(n: number): void {
  try { localStorage.setItem(KEY, String(n)); } catch { /* mode privat: pilihan hanya tidak diingat */ }
  listeners.forEach((f) => f());
}

/** Semester yang dipilih pembaca, 0 bila belum memilih. */
export function useSemester(): number {
  return useSyncExternalStore((f) => { listeners.add(f); return () => listeners.delete(f); }, read, () => 0);
}
