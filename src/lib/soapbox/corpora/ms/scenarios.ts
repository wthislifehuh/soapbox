/**
 * Senario korporat — Bahasa Melayu: situasi Bentangkan Idea, pendirian
 * Kerusi Panas, dan pembuka Bual Santai. Bual santai ditulis seperti orang
 * sebenarnya bercakap di pejabat, bukan bahasa buku teks.
 */

import type { Scenario } from "../../types";
import { scenarios } from "../scenarios";

const pitch = scenarios("ms", "pitch", {
  1: [
    "easy",
    "Anda rasa laporan mingguan patut diautomasikan. Bentangkan idea ini.",
  ],
  2: [
    "easy",
    "Anda mahu pasukan mencuba Rabu tanpa mesyuarat selama sebulan. Bentangkan.",
  ],
  3: [
    "medium",
    "Pelanggan asyik menelefon bertanya di mana bungkusan mereka. Cadangkan penyelesaian.",
  ],
  4: [
    "medium",
    "Anda mahukan bajet untuk alat yang menjimatkan dua jam seminggu bagi setiap orang. Bentangkan.",
  ],
  5: [
    "hard",
    "Anda mahu mengambil kontraktor untuk menyelesaikan tunggakan kerja yang menjejaskan jualan. Bentangkan.",
  ],
  6: [
    "hard",
    "Anda percaya satu projek dalaman yang popular patut dihentikan. Buktikan hujah anda.",
    { framework: "por" },
  ],
  7: [
    "medium",
    "Anda mahu staf baharu mengikuti pasukan barisan hadapan pada minggu pertama. Bentangkan.",
  ],
  8: [
    "hard",
    "Anda mahu memindahkan satu proses utama daripada hamparan kepada sistem yang betul. Bentangkan.",
    { framework: "scqa" },
  ],
});

const hotseat = scenarios("ms", "hotseat", {
  1: [
    "easy",
    "Hujahkan bahawa mesyuarat mingguan patut diganti dengan laporan bertulis.",
  ],
  2: ["medium", "Hujahkan bahawa syarikat patut berhenti mencetak laporan."],
  3: [
    "medium",
    "Hujahkan bahawa setiap projek patut ada seorang pemilik, bukan jawatankuasa.",
  ],
  4: [
    "hard",
    "Hujahkan bahawa pelancaran patut ditangguhkan sebulan untuk membaiki kualiti.",
  ],
  5: ["hard", "Hujahkan bahawa pejabat patut beralih kepada meja kongsi."],
  6: [
    "easy",
    "Hujahkan bahawa mesyuarat patut bermula lima minit selepas jam genap.",
  ],
  7: [
    "hard",
    "Hujahkan bahawa bonus patut berasaskan pasukan, bukan individu.",
  ],
  8: [
    "medium",
    "Hujahkan bahawa setiap idea baharu patut dicuba selama dua minggu sebelum keputusan dibuat.",
  ],
});

const smalltalk = scenarios("ms", "smalltalk", {
  1: [
    "easy",
    "Hujung minggu okey?",
    { curveballs: ["Oh, selalu buat macam tu?", "Apa yang paling seronok?"] },
  ],
  2: ["easy", "Minggu ni sibuk?"],
  3: ["easy", "Dah lama kerja dengan pasukan ni?"],
  4: [
    "medium",
    "Cuti panjang nanti ada rancangan?",
    {
      curveballs: [
        "Pernah pergi sana sebelum ni?",
        "Balik kampung, atau duduk di bandar saja?",
      ],
    },
  ],
  5: ["medium", "Tengah buat projek apa sekarang?"],
  6: ["medium", "Ada cuba tempat makan sedap sekitar sini?"],
  7: ["hard", "Apa yang awak buat bila tak bekerja?"],
  8: ["easy", "Jalan jem tak pagi tadi?"],
});

export const SCENARIOS_MS: readonly Scenario[] = [
  ...pitch,
  ...hotseat,
  ...smalltalk,
];
