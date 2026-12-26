import type { ReactNode } from "react";
import { BAD, Baris, Benar, GREY, Garis, Gembok, INK, Jam, Kotak, Kunci, MARK, Orang, Panah, Salah, Tabung, Titik } from "./dasar.tsx";

/** Satu gambar untuk satu bab: idenya digambar, bukan hiasan. Kunci: `<slug pelajaran>/<slug bab>`. */
export const BAB: Record<string, ReactNode> = {
  // kode acak menjadi rapi
  "clean-code/dasar-dan-prinsip": <>
    <Kotak x={22} y={28} w={78} h={96} turn={-4}><Baris rows={[[34, 42, 40], [52, 54, 40, BAD], [30, 66, 30], [58, 78, 34], [38, 90, 50, BAD], [46, 102, 22]]} /></Kotak>
    <Panah x1={108} y1={76} x2={132} y2={76} />
    <Kotak x={140} y={28} w={78} h={96}><Baris rows={[[152, 42, 52, MARK], [152, 56, 38], [152, 70, 46], [152, 84, 30], [152, 98, 42]]} /></Kotak>
  </>,
  // satu method tumbuh jauh melebihi yang lain
  "clean-code/bloaters": <>
    <Kotak x={26} y={84} w={50} h={44}><Baris rows={[[34, 96, 30], [34, 108, 22]]} /></Kotak>
    <Kotak x={164} y={72} w={50} h={56}><Baris rows={[[172, 84, 32], [172, 96, 20], [172, 108, 28]]} /></Kotak>
    <Kotak x={86} y={12} w={68} h={126}><rect x="92" y="32" width="56" height="84" rx="3" fill={MARK} /><Baris rows={[[96, 20, 30], [98, 38, 42, INK], [98, 50, 34, INK], [98, 62, 44, INK], [98, 74, 28, INK], [98, 86, 40, INK], [98, 98, 36, INK], [96, 124, 24]]} /></Kotak>
  </>,
  // anak yang menolak warisan induknya
  "clean-code/oo-abusers": <>
    <Garis d="M120 52V72M46 92V74H120M120 74V92" /><Garis d="M120 74H194V92" dash />
    <Garis d="M120 50l-8 13h16z" fill="#fff" />
    <Kotak x={86} y={18} w={68} h={32} fill={MARK}><Baris rows={[[96, 31, 48, INK]]} /></Kotak>
    <Kotak x={20} y={92} w={52} h={36}><Baris rows={[[29, 107, 34]]} /></Kotak>
    <Kotak x={94} y={92} w={52} h={36}><Baris rows={[[103, 107, 34]]} /></Kotak>
    <Kotak x={168} y={92} w={52} h={36} fill={BAD} dash><Salah x={194} y={110} /></Kotak>
  </>,
  // satu perubahan menyebar ke banyak file
  "clean-code/change-preventers": <>
    <Garis d="M120 75L42 36M120 75L42 114M120 75L198 36M120 75L198 114M120 75V20M120 75V130" />
    {([[22, 20], [22, 98], [178, 20], [178, 98]] as const).map(([x, y]) => <Kotak key={`${x}${y}`} x={x} y={y} w={40} h={34}><Baris rows={[[x + 7, y + 9, 24, MARK], [x + 7, y + 20, 16]]} /></Kotak>)}
    <Kotak x={100} y={6} w={40} h={26}><Baris rows={[[107, 16, 24, MARK]]} /></Kotak>
    <Kotak x={100} y={118} w={40} h={26}><Baris rows={[[107, 128, 24, MARK]]} /></Kotak>
    <Kotak x={90} y={52} w={60} h={46} fill={BAD}><Baris rows={[[100, 64, 40, INK], [100, 78, 26, INK]]} /></Kotak>
  </>,
  // dua class terikat kabel yang saling silang
  "clean-code/couplers": <>
    <Garis d="M82 44C130 44 112 104 158 104M82 60C126 60 118 44 158 44M82 76C124 76 114 118 158 118M82 92C130 92 112 60 158 60M82 108C128 108 116 80 158 80" />
    <Kotak x={18} y={28} w={64} h={96}><Baris rows={[[28, 40, 40, MARK], [28, 58, 28], [28, 74, 36], [28, 90, 24], [28, 106, 34]]} /></Kotak>
    <Kotak x={158} y={28} w={64} h={96}><Baris rows={[[170, 40, 40, MARK], [170, 58, 34], [170, 74, 26], [170, 90, 38], [170, 106, 22]]} /></Kotak>
  </>,
  // baris yang tidak perlu dicoret dan dihapus
  "clean-code/dispensables": <>
    <Kotak x={46} y={14} w={112} h={122}><Baris rows={[[60, 30, 70], [60, 46, 84, BAD], [60, 62, 52], [60, 78, 76, BAD], [60, 94, 60, BAD], [60, 110, 44]]} /><Garis d="M54 49H150M54 81H142M54 97H126" /></Kotak>
    <Kotak x={146} y={84} w={50} h={30} fill={MARK} r={5} turn={-28}><Garis d="M164 84v30" /></Kotak>
  </>,
  // setiap smell punya pasangan teknik
  "clean-code/katalog-refactoring": <>
    {[24, 62, 100].map((y, i) => <g key={y}>
      <Kotak x={26} y={y} w={70} h={28} fill={BAD}><Baris rows={[[36, y + 11, [44, 34, 50][i]!, INK]]} /></Kotak>
      <Panah x1={104} y1={y + 14} x2={134} y2={y + 14} />
      <Kotak x={142} y={y} w={74} h={28} fill={MARK}><Baris rows={[[152, y + 11, [36, 52, 42][i]!, INK]]} /></Kotak>
    </g>)}
  </>,
  // class dengan tiga ruang dan panah pewarisan
  "clean-code/oop-dan-class-diagram": <>
    <Garis d="M120 88V104M62 116V104H178V116" /><Garis d="M120 76l-9 14h18z" fill="#fff" />
    <Kotak x={78} y={8} w={84} h={68}><path d="M79.5 9.5h81v18h-81z" fill={MARK} /><Garis d="M78 28H162M78 52H162" /><Baris rows={[[100, 15, 40, INK], [88, 37, 48], [88, 61, 58]]} /></Kotak>
    <Kotak x={26} y={114} w={72} h={28}><Baris rows={[[38, 125, 46]]} /></Kotak>
    <Kotak x={142} y={114} w={72} h={28}><Baris rows={[[154, 125, 38]]} /></Kotak>
  </>,
  "clean-code/strategi-ujian": <>
    <Jam x={76} y={75} r={48} />
    {[34, 64, 94].map((y, i) => <g key={y}><Kotak x={144} y={y} w={22} h={22} fill={i < 2 ? MARK : "#fff"}>{i < 2 && <Benar x={155} y={y + 11} />}</Kotak><Baris rows={[[174, y + 8, [44, 34, 40][i]!, INK]]} /></g>)}
  </>,

  // empat pertanyaan untuk satu aktivitas uji
  "sqa/peta-model-pengujian": <>
    {([[28, 16, "Caranya?"], [124, 16, "Tahu kode?"], [28, 80, "Berubah?"], [124, 80, "Siapa?"]] as const).map(([x, y, t], i) => <Kotak key={t} x={x} y={y} w={88} h={56} fill={i === 0 ? MARK : "#fff"}><text x={x + 44} y={y + 33} textAnchor="middle" fontSize="15" fontWeight="700" fill={INK}>{t}</text></Kotak>)}
  </>,
  // tangan sekali jalan, skrip berulang
  "sqa/automation": <>
    <Kotak x={20} y={32} w={84} h={86}><Baris rows={[[32, 44, 36]]} /><rect x="32" y="58" width="60" height="16" rx="3" fill="none" stroke={GREY} strokeWidth="2.5" /><rect x="32" y="84" width="40" height="18" rx="3" fill={MARK} /></Kotak>
    <Garis d="M62 92v30l8-7 6 12 6-3-6-12h11z" fill="#fff" />
    <Garis d="M212 58A38 38 0 1 0 214 90" w={3} /><Garis d="M213 42v17h-17" w={3} />
    <Kotak x={154} y={54} w={46} h={42}><Baris rows={[[162, 63, 28, MARK], [162, 74, 20], [162, 85, 25]]} h={5} /></Kotak>
  </>,
  // terang, setengah, gelap
  "sqa/code-transparency": <>
    <Kotak x={18} y={34} w={60} h={82}><Baris rows={[[28, 48, 36, MARK], [28, 62, 26], [28, 76, 38], [28, 90, 22]]} /></Kotak>
    <Kotak x={90} y={34} w={60} h={82}><path d="M91.5 74h57v40.500h-57z" fill="#8d99b1" /><Baris rows={[[100, 48, 36, MARK], [100, 62, 26]]} /></Kotak>
    <Kotak x={162} y={34} w={60} h={82} fill={INK}><text x="192" y="84" textAnchor="middle" fontSize="28" fontWeight="700" fill="#fff">?</text></Kotak>
  </>,
  // bug ketemu, diperbaiki, diuji ulang, lalu sekitarnya ikut dicek
  "sqa/change-related": <>
    <Garis d="M30 46H210" />
    <Titik x={42} y={46} r={17} fill={BAD} /><Salah x={42} y={46} />
    <Kotak x={104} y={32} w={32} h={28} turn={45} /><Garis d="M120 39v14M113 46h14" w={3} />
    <Titik x={198} y={46} r={17} fill={MARK} /><Benar x={198} y={46} />
    {[42, 81, 120, 159, 198].map((x, i) => <g key={x}><Kotak x={x - 14} y={92} w={28} h={28} fill={i === 4 ? MARK : "#fff"}><Benar x={x} y={106} s={.85} /></Kotak></g>)}
    <Garis d="M198 64V90" dash />
  </>,
  // alpha di dalam, beta di luar
  "sqa/testers": <>
    <Garis d="M18 128H222" />
    <Kotak x={26} y={36} w={104} h={92} r={3}><path d="M27.500 37.500h101v16h-101z" fill={MARK} /><Garis d="M26 54H130" /></Kotak>
    <Orang x={56} y={92} /><Orang x={98} y={92} />
    <Orang x={164} y={92} fill={MARK} /><Orang x={202} y={92} fill={MARK} />
  </>,
  "sqa/strategi-ujian": <>
    <Kotak x={28} y={18} w={184} h={114}><path d="M29.500 19.500h181v24h-181z" fill={MARK} /><Garis d="M28 44H212M28 73H212M28 102H212M92 18V132M160 18V132" />
      <Baris rows={[[40, 28, 36, INK], [104, 28, 42, INK], [172, 28, 28, INK], [40, 55, 26], [104, 55, 34], [40, 84, 36], [104, 84, 26], [40, 113, 30], [104, 113, 40]]} />
      <Benar x={186} y={58} /><circle cx="186" cy="88" r="11" fill={BAD} /><Salah x={186} y={88} /><Benar x={186} y={117} /></Kotak>
  </>,

  // siklus tanpa ujung
  "devops/fondasi-devsecops": <>
    <Garis d="M120 75C96 40 74 32 56 32a43 43 0 0 0 0 86c18 0 40-8 64-43s46-43 64-43a43 43 0 0 1 0 86c-18 0-40-8-64-43" w={16} />
    <Garis d="M120 75C96 40 74 32 56 32a43 43 0 0 0 0 86c18 0 40-8 64-43s46-43 64-43a43 43 0 0 1 0 86c-18 0-40-8-64-43" w={11} c={MARK} />
    {([[56, 32], [15, 75], [56, 118], [184, 32], [225, 75], [184, 118]] as const).map(([x, y]) => <Titik key={`${x}${y}`} x={x} y={y} r={7} />)}
  </>,
  // proses terpisah di atas satu kernel
  "devops/container-dan-docker": <>
    {[28, 94, 160].map((x, i) => <Kotak key={x} x={x} y={28} w={52} h={58} fill={i === 1 ? MARK : "#fff"}><Garis d={`M${x + 13} 38v38M${x + 26} 38v38M${x + 39} 38v38`} w={2.5} /></Kotak>)}
    <Kotak x={18} y={96} w={204} h={32} fill={INK}><text x="120" y="117" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">satu kernel</text></Kotak>
  </>,
  // dua jaringan beririsan di aplikasi
  "devops/network-volume-compose": <>
    <Kotak x={14} y={22} w={132} h={74} r={14} dash fill="none" /><Kotak x={94} y={34} w={132} h={74} r={14} dash fill="none" />
    <Garis d="M60 66H102M138 66H174" />
    <Kotak x={26} y={50} w={36} h={32} /><Kotak x={102} y={50} w={36} h={32} fill={MARK} /><Kotak x={174} y={50} w={36} h={32} />
    <Garis d="M192 82V112" /><Tabung x={172} y={116} w={40} h={16} />
  </>,
  // browser, gembok, server
  "devops/web-service-dan-tls": <>
    <Garis d="M88 75H160" />
    <Kotak x={18} y={40} w={70} h={70}><Garis d="M18 56H88" /><Baris rows={[[26, 45, 24], [30, 68, 44], [30, 82, 30]]} /></Kotak>
    <Gembok x={124} y={66} />
    <Kotak x={160} y={34} w={58} h={24} /><Kotak x={160} y={63} w={58} h={24} /><Kotak x={160} y={92} w={58} h={24} />
    {[46, 75, 104].map((y) => <g key={y}><circle cx="172" cy={y} r="3.5" fill={INK} /><Baris rows={[[184, y - 3, 24]]} /></g>)}
  </>,
  "devops/database-postgresql": <>
    <Tabung x={34} y={38} w={76} h={76} /><Garis d="M34 64a38 9 0 0 0 76 0v25a38 9 0 0 1-76 0z" fill={MARK} />
    <Panah x1={120} y1={78} x2={150} y2={78} dash />
    <Tabung x={160} y={56} w={48} h={44} dash />
  </>,
  // banyak sumber, satu catatan
  "devops/centralized-logging": <>
    <Garis d="M66 34C108 34 102 68 134 68M66 76H134M66 118C108 118 102 84 134 84" />
    {[20, 62, 104].map((y) => <Kotak key={y} x={22} y={y} w={44} h={28}><Baris rows={[[30, y + 11, 26]]} /></Kotak>)}
    <Kotak x={136} y={18} w={84} h={116}><Baris rows={[[148, 32, 58], [148, 46, 44], [148, 60, 52], [148, 74, 60, MARK], [148, 88, 40], [148, 102, 54], [148, 116, 34]]} /></Kotak>
  </>,
  // angka melewati batas
  "devops/monitoring-prometheus": <>
    <Kotak x={22} y={18} w={196} h={114}><path d="M23.500 19.500h193v32h-193z" fill={BAD} /><Garis d="M22 52H218" dash /></Kotak>
    <path d="M34 106L62 96L90 102L118 82L146 88L172 36L206 74V130.500H34z" fill={MARK} />
    <Garis d="M34 106L62 96L90 102L118 82L146 88L172 36L206 74" w={3.5} /><Titik x={172} y={36} r={6} />
  </>,
  // beberapa lapis pelindung
  "devops/docker-security": <>
    <Garis d="M120 10l62 20v42c0 34-26 56-62 68c-36-12-62-34-62-68V30z" fill="#fff" />
    <Garis d="M120 28l45 14v30c0 24-18 41-45 50c-27-9-45-26-45-50V42z" fill={MARK} />
    <Kotak x={98} y={54} w={44} h={36}><Garis d="M109 62v20M120 62v20M131 62v20" /></Kotak>
  </>,
  "devops/iam-keycloak": <>
    <Kotak x={26} y={28} w={86} h={96}><Garis d="M58 28v-8h22v8" /></Kotak><Orang x={69} y={58} fill={MARK} /><Baris rows={[[44, 98, 50], [54, 110, 30]]} />
    <Kunci x={146} y={62} />
    <Baris rows={[[134, 98, 76], [134, 112, 52]]} />
  </>,
  "devops/cicd-pipeline": <>
    <Garis d="M20 75H220" w={3} />
    {[42, 94, 198].map((x, i) => <g key={x}><Titik x={x} y={75} r={20} fill={i < 2 ? MARK : "#fff"} />{i < 2 && <Benar x={x} y={75} s={1.2} />}</g>)}
    <Garis d="M190 78l8-10 8 10M198 69v15" w={3} />
    <Garis d="M146 40V110" w={3} /><Kotak x={138} y={26} w={16} h={98} fill={INK} r={3} /><Garis d="M146 36v78" c="#fff" dash />
  </>,
  // garis batas kepercayaan dan serangan dari luar
  "devops/threat-modeling": <>
    <Garis d="M104 14C92 50 116 96 100 138" dash />
    <Panah x1={58} y1={76} x2={128} y2={76} /><Panah x1={162} y1={64} x2={184} y2={48} /><Panah x1={162} y1={90} x2={184} y2={104} />
    <Orang x={40} y={58} fill={BAD} />
    <Titik x={148} y={76} r={19} fill={MARK} />
    <Kotak x={186} y={28} w={36} h={28} /><Tabung x={186} y={100} w={36} h={22} />
  </>,
  // kaca pembesar menemukan baris berbahaya
  "devops/secure-coding-sast": <>
    <Kotak x={36} y={12} w={128} h={126}><Baris rows={[[50, 28, 62], [62, 44, 80], [62, 60, 48], [62, 76, 88, BAD], [62, 92, 56], [50, 108, 30], [50, 122, 46]]} /></Kotak>
    <circle cx="146" cy="78" r="30" fill="#fff" stroke={INK} strokeWidth="3" /><path d="M119 69h54a28 28 0 0 1 0 18h-54a28 28 0 0 1 0-18z" fill={BAD} /><Baris rows={[[124, 74, 44, INK]]} h={8} /><Garis d="M168 100L194 126" w={8} />
  </>,
  // pohon pustaka, satu bermasalah
  "devops/sca-sbom": <>
    <Garis d="M120 40V58M60 72V58H180V72M60 98V112M180 98V108M36 118V112H88V118M156 118V108H206V118" />
    <Kotak x={92} y={12} w={56} h={28} fill={MARK}><Baris rows={[[104, 23, 32, INK]]} /></Kotak>
    <Kotak x={38} y={70} w={44} h={28} /><Kotak x={158} y={70} w={44} h={28} />
    <Kotak x={22} y={116} w={30} h={24} /><Kotak x={73} y={116} w={30} h={24} /><Kotak x={191} y={116} w={30} h={24} />
    <Kotak x={141} y={116} w={30} h={24} fill={BAD}><Salah x={156} y={128} s={.8} /></Kotak>
  </>,
  // paket bersegel
  "devops/secure-build-signing": <>
    <Kotak x={44} y={34} w={122} h={94}><Garis d="M44 58H166M96 34V58M116 34V58" /><Baris rows={[[58, 98, 36], [58, 112, 50]]} /></Kotak>
    <Garis d="M150 112l-8 28 18-8 18 8-8-28" fill="#fff" />
    <circle cx="160" cy="92" r="26" fill={MARK} stroke={INK} strokeWidth="2.5" /><Benar x={160} y={92} s={1.8} />
  </>,
  // diuji dari luar: ada yang tertahan, ada yang tembus
  "devops/dast-api-security": <>
    <Kotak x={112} y={22} w={106} h={106}><Garis d="M112 42H218" /><Baris rows={[[122, 29, 30], [128, 56, 70], [128, 72, 46], [128, 104, 58]]} /></Kotak>
    <Panah x1={22} y1={48} x2={102} y2={48} /><Panah x1={22} y1={112} x2={102} y2={112} />
    <Panah x1={22} y1={82} x2={150} y2={82} /><Titik x={164} y={84} r={11} fill={BAD} />
  </>,
  // aturan dicek, kejadian terdeteksi, orang diberi tahu
  "devops/policy-runtime-insiden": <>
    <Garis d="M18 112H92l10-22 12 38 12-60 12 60 8-16H222" w={3} />
    <Titik x={126} y={66} r={6} fill={BAD} />
    <Garis d="M162 72c8-6 8-14 8-26a16 16 0 0 1 32 0c0 12 0 20 8 26z" fill={MARK} /><Garis d="M179 80a8 8 0 0 0 14 0" />
    <Kotak x={26} y={24} w={66} h={52}><Benar x={42} y={40} s={.9} /><Benar x={42} y={60} s={.9} /><Baris rows={[[54, 37, 28], [54, 57, 22]]} /></Kotak>
  </>,
  // semua bagian tersambung
  "devops/studi-kasus-terpadu": <>
    <Kotak x={12} y={14} w={216} h={78} r={12} dash fill="none" />
    <Garis d="M56 53H72M108 53H128M164 53H180M90 70V104M146 70V104" />
    <Kotak x={24} y={36} w={34} h={34}><Garis d="M24 46H58" /></Kotak>
    <Kotak x={74} y={36} w={34} h={34} fill={MARK} /><Kotak x={129} y={36} w={34} h={34} fill={MARK} /><Tabung x={181} y={42} w={34} h={24} />
    <Kotak x={66} y={104} w={48} h={34}><Baris rows={[[74, 113, 30], [74, 124, 20]]} /></Kotak>
    <Kotak x={122} y={104} w={48} h={34}><Garis d="M130 128l9-8 8 5 14-13" /></Kotak>
  </>,
};
