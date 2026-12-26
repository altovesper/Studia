import { bidangLain } from "./bidang-lain.ts";
import { informatika } from "./informatika.ts";
import { pilihanIt, softSkill } from "./tambahan.ts";
import type { Bidang } from "./types.ts";

/** Urutan di sini adalah urutan tab di beranda. */
export const bidang: readonly Bidang[] = [informatika, pilihanIt, ...bidangLain, softSkill];
