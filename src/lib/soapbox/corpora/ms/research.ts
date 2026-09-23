/**
 * Kajian Mendalam — Bahasa Melayu. Topik yang ada bukti di lebih daripada
 * satu pihak; jawapan yang tajam mengambil pendirian.
 */

import type { Prompt } from "../../types";
import { prompts } from "../define";

const society = prompts("ms", "research", "society", {
  1: [
    "medium",
    "Adakah minggu kerja empat hari meningkatkan produktiviti, atau hanya kesejahteraan?",
  ],
  2: ["medium", "Adakah kerja dari rumah menjadikan bandar kurang penting?"],
  3: [
    "hard",
    "Patutkah platform media sosial mengesahkan umur setiap pengguna?",
  ],
});

const tech = prompts("ms", "research", "tech", {
  1: [
    "medium",
    "Patutkah syarikat menggunakan AI untuk menapis permohonan kerja?",
  ],
  2: [
    "medium",
    "Adakah motosikal elektrik bersedia menggantikan motosikal petrol di Asia Tenggara?",
  ],
  3: [
    "hard",
    "Patutkah kerajaan mengawal selia AI sebelum atau selepas kemudaratan berlaku?",
  ],
});

const economy = prompts("ms", "research", "economy", {
  1: ["medium", "Adakah ekonomi gig baik untuk pekerja?"],
  2: ["medium", "Patutkah gaji minimum sama di semua negeri?"],
  3: [
    "easy",
    "Mengapa sesetengah kedai makan bertahan berpuluh tahun sedangkan kebanyakannya tutup dalam lima tahun?",
  ],
});

const environment = prompts("ms", "research", "environment", {
  1: ["easy", "Adakah caj beg plastik benar-benar mengurangkan sisa plastik?"],
  2: [
    "medium",
    "Adakah tenaga nuklear pilihan yang wajar untuk Asia Tenggara?",
  ],
  3: [
    "hard",
    "Patutkah negara kaya membayar negara lain untuk melindungi hutan mereka?",
  ],
});

const health = prompts("ms", "research", "health", {
  1: ["easy", "Patutkah minuman bergula dikenakan cukai yang lebih tinggi?"],
  2: [
    "medium",
    "Adakah jam tangan kecergasan benar-benar menjadikan kita lebih sihat?",
  ],
  3: ["hard", "Patutkah cuti kesihatan mental diasingkan daripada cuti sakit?"],
});

const education = prompts("ms", "research", "education", {
  1: ["easy", "Patutkah kerja rumah diharamkan di sekolah rendah?"],
  2: ["medium", "Adakah ijazah universiti masih berbaloi dengan kosnya?"],
  3: ["hard", "Patutkah pelajar dibenarkan menggunakan AI dalam peperiksaan?"],
});

export const RESEARCH_MS: readonly Prompt[] = [
  ...society,
  ...tech,
  ...economy,
  ...environment,
  ...health,
  ...education,
];
