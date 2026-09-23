/**
 * Persediaan Temu Duga — Bahasa Melayu. Soalan tanpa `roles` sesuai untuk
 * semua jawatan; soalan berjawatan ditambah, bukan menggantikan.
 */

import type { Prompt } from "../../types";
import { prompts } from "../define";

const about = prompts("ms", "interview", "about", {
  1: ["easy", "Ceritakan tentang diri anda."],
  2: ["easy", "Terangkan resume anda dalam dua minit."],
  3: [
    "medium",
    "Apa yang saya patut tahu tentang anda yang tiada dalam resume?",
  ],
  4: ["medium", "Bagaimanakah pasukan lama anda akan menggambarkan anda?"],
});

const behavioural = prompts("ms", "interview", "behavioural", {
  1: ["easy", "Ceritakan saat anda terpaksa mempelajari sesuatu dengan cepat."],
  2: [
    "medium",
    "Ceritakan saat anda bekerja dengan tarikh akhir yang sangat ketat.",
  ],
  3: [
    "hard",
    "Ceritakan saat anda membuat keputusan tanpa maklumat yang mencukupi.",
    {
      curveballs: [
        "Apa yang boleh mengubah keputusan anda?",
        "Bagaimana anda tahu keputusan itu betul selepas itu?",
      ],
    },
  ],
  4: ["medium", "Ceritakan saat anda melakukan lebih daripada yang diminta."],
});

const motivation = prompts("ms", "interview", "motivation", {
  1: ["easy", "Mengapa anda mahukan jawatan ini?"],
  2: ["easy", "Apa yang anda tahu tentang syarikat kami?"],
  3: ["medium", "Mengapa anda mahu meninggalkan jawatan sekarang?"],
  4: [
    "hard",
    "Di manakah anda dalam lima tahun, dan bagaimana jawatan ini membantu?",
  ],
});

const conflict = prompts("ms", "interview", "conflict", {
  1: ["easy", "Ceritakan saat anda tidak bersetuju dengan rakan sekerja."],
  2: [
    "medium",
    "Ceritakan saat anda tidak bersetuju dengan keputusan pengurus.",
  ],
  3: [
    "hard",
    "Ceritakan saat anda terpaksa berkata tidak kepada pihak atasan.",
    {
      curveballs: [
        "Bagaimana reaksi mereka?",
        "Adakah anda akan berkata tidak dengan cara yang sama lagi?",
      ],
    },
  ],
  4: [
    "hard",
    "Ceritakan konflik yang anda tangani dengan kurang baik, dan apa yang anda akan buat sekarang.",
  ],
});

const failure = prompts("ms", "interview", "failure", {
  1: ["easy", "Ceritakan satu kesilapan anda di tempat kerja."],
  2: ["medium", "Ceritakan projek yang tidak berjalan seperti yang dirancang."],
  3: ["medium", "Apakah maklum balas paling sukar yang pernah anda terima?"],
  4: ["hard", "Ceritakan saat anda mengecewakan pasukan anda."],
});

const leadership = prompts("ms", "interview", "leadership", {
  1: ["easy", "Ceritakan saat anda membantu rakan sepasukan berkembang."],
  2: ["medium", "Ceritakan saat anda memimpin tanpa jawatan rasmi."],
  3: ["medium", "Ceritakan saat anda memotivasikan pasukan yang keletihan."],
  4: [
    "hard",
    "Ceritakan saat anda terpaksa memberi maklum balas yang sukar kepada seseorang.",
  ],
});

const product = prompts("ms", "interview", "product", {
  1: [
    "easy",
    "Apakah produk yang anda suka, dan mengapa?",
    { roles: ["product"] },
  ],
  2: [
    "medium",
    "Bagaimana anda akan menambah baik aplikasi yang paling kerap anda guna?",
    { roles: ["product", "engineering"] },
  ],
  3: [
    "medium",
    "Metrik utama jatuh 20% dalam semalam. Bagaimana anda menyiasat?",
    { roles: ["product", "data"] },
  ],
  4: [
    "hard",
    "Bagaimana anda memilih apa yang dibina seterusnya jika hanya ada seorang jurutera?",
    { roles: ["product"] },
  ],
});

const caseQ = prompts("ms", "interview", "case", {
  1: [
    "medium",
    "Anggarkan berapa cawan kopi dijual di Kuala Lumpur dalam sehari.",
  ],
  2: [
    "medium",
    "Anggarkan berapa bungkusan diterima oleh bandar sejuta penduduk dalam seminggu.",
    { roles: ["ops", "data"] },
  ],
  3: [
    "hard",
    "Keuntungan jatuh walaupun hasil meningkat. Bagaimana anda mencari puncanya?",
    { roles: ["data", "sales"] },
  ],
  4: [
    "medium",
    "Bagaimana anda memilih lokasi cawangan baharu untuk rangkaian kafe?",
  ],
});

const technical = prompts("ms", "interview", "technical", {
  1: [
    "easy",
    "Terangkan projek yang paling anda banggakan kepada orang bukan teknikal.",
    { roles: ["engineering", "data"] },
  ],
  2: [
    "medium",
    "Ceritakan pepijat sukar yang pernah anda baiki.",
    { roles: ["engineering"] },
  ],
  3: [
    "medium",
    "Terangkan model atau analisis yang anda bina, dan bagaimana anda tahu ia berkesan.",
    { roles: ["data"] },
  ],
  4: [
    "hard",
    "Bagaimana anda menerangkan gangguan sistem kepada pihak pengurusan?",
    { roles: ["engineering", "ops"] },
  ],
});

const closing = prompts("ms", "interview", "closing", {
  1: ["easy", "Ada apa-apa soalan untuk kami?"],
  2: ["medium", "Berapakah gaji yang anda harapkan?"],
  3: ["medium", "Mengapa kami patut memilih anda berbanding calon lain?"],
  4: ["easy", "Bilakah anda boleh mula bekerja?"],
});

export const INTERVIEW_MS: readonly Prompt[] = [
  ...about,
  ...behavioural,
  ...motivation,
  ...conflict,
  ...failure,
  ...leadership,
  ...product,
  ...caseQ,
  ...technical,
  ...closing,
];
