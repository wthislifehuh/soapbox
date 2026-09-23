/**
 * Istilah korporat — Bahasa Melayu.
 *
 * Bahasa pejabat di Malaysia: istilah rasmi yang muncul dalam minit dan
 * e-mel (hal-hal berbangkit, untuk makluman), istilah yang sering disebut
 * dalam mesyuarat (turun padang, hala tuju), dan kata popular yang elok
 * dikenali tetapi jarang digunakan. Label laras sama seperti versi Inggeris:
 * alat latihan ini untuk bercakap dengan jelas, bukan untuk kedengaran
 * seperti siaran akhbar.
 *
 * Medan `plainEnglish` di sini membawa "bahasa mudah" dalam bahasa Melayu.
 */

import type { Register, Term } from "../../types";
import { slug } from "../define";

interface IstilahInput {
  register: Register;
  meaning: string;
  plain: string;
  use: string;
  avoid: string;
  example: string;
  scenarios: readonly string[];
  forms?: readonly string[];
  pairs?: readonly string[];
}

function istilah(name: string, t: IstilahInput): Term {
  return {
    kind: "term",
    id: `ms.corp.term.${slug(name)}`,
    lang: "ms",
    term: name,
    forms: [name, ...(t.forms ?? [])],
    register: t.register,
    meaning: t.meaning,
    plainEnglish: t.plain,
    useWhen: t.use,
    avoidWhen: t.avoid,
    example: t.example,
    scenarios: t.scenarios,
    ...(t.pairs ? { pairsWith: t.pairs } : {}),
  };
}

const biasa: Term[] = [
  istilah("tindakan susulan", {
    register: "workhorse",
    meaning: "Langkah seterusnya yang perlu diambil selepas perbincangan.",
    plain: "apa yang perlu dibuat selepas ini",
    use: "Menutup perbincangan: sebut tindakan, siapa, dan bila.",
    avoid:
      "Tiada nama atau tarikh. Tindakan susulan tanpa pemilik hanyalah harapan.",
    example:
      "Tindakan susulan: saya akan hantar sebut harga baharu sebelum Khamis.",
    forms: ["susulan", "membuat susulan"],
    scenarios: [
      "Mesyuarat hampir tamat dan belum ada sesiapa yang ditugaskan.",
    ],
    pairs: ["tarikh akhir", "minit mesyuarat"],
  }),
  istilah("pihak berkepentingan", {
    register: "workhorse",
    meaning:
      "Orang yang terkesan atau yang membuat keputusan tentang sesuatu kerja.",
    plain: "orang yang ambil peduli tentang perkara ini",
    use: "Menamakan siapa yang perlu bersetuju atau memberi input.",
    avoid: "Anda boleh terus sebut siapa. “Jabatan Kewangan” lebih jelas.",
    example:
      "Sebelum kita setuju, pihak berkepentingan mana yang perlu lihat dahulu?",
    scenarios: [
      "Projek baharu akan bermula dan tiada siapa bertanya siapa lagi yang perlu bersetuju.",
    ],
    pairs: ["penyelarasan"],
  }),
  istilah("tarikh akhir", {
    register: "workhorse",
    meaning: "Tarikh sesuatu kerja mesti siap.",
    plain: "bila mesti siap",
    use: "Memberi tarikh yang jelas, bukan “secepat mungkin”.",
    avoid: "Ia hanya anggaran. Sebut “anggaran”, bukan tarikh akhir.",
    example: "Tarikh akhir untuk draf ialah Jumaat ini, jam lima petang.",
    scenarios: [
      "Pelanggan bertanya bila mereka akan menerima cadangan yang disemak.",
    ],
    pairs: ["tindakan susulan"],
  }),
  istilah("keutamaan", {
    register: "workhorse",
    meaning: "Perkara yang paling penting untuk dibuat dahulu.",
    plain: "apa yang paling penting",
    use: "Memilih antara beberapa tugas yang bersaing.",
    avoid: "Semua perkara dijadikan keutamaan. Itu bermakna tiada keutamaan.",
    example: "Keutamaan kita minggu ini ialah masalah pembayaran.",
    forms: ["mengutamakan", "diutamakan"],
    scenarios: [
      "Pengurus meminta tiga perkara dan anda hanya sempat buat satu.",
    ],
  }),
  istilah("maklum balas", {
    register: "workhorse",
    meaning: "Pendapat tentang kerja seseorang supaya ia boleh diperbaiki.",
    plain: "pendapat tentang hasil kerja",
    use: "Meminta atau memberi pendapat yang khusus.",
    avoid: "Ia digunakan untuk kritikan yang kabur tanpa contoh.",
    example: "Boleh beri maklum balas tentang slaid ketiga sebelum petang ini?",
    scenarios: ["Anda baru siap draf pertama dan mahu pendapat rakan sekerja."],
  }),
  istilah("kelulusan", {
    register: "workhorse",
    meaning: "Kebenaran rasmi untuk meneruskan sesuatu.",
    plain: "kebenaran",
    use: "Menyebut siapa yang perlu meluluskan dan bila.",
    avoid: "Tiada sesiapa yang benar-benar perlu meluluskannya.",
    example: "Kita perlukan kelulusan kewangan sebelum membuat pesanan.",
    forms: ["meluluskan", "diluluskan", "lulus"],
    scenarios: ["Anda sedia membeli peralatan baharu tetapi belum diluluskan."],
  }),
  istilah("hal-hal berbangkit", {
    register: "workhorse",
    meaning: "Perkara daripada mesyuarat lepas yang perlu disemak semula.",
    plain: "apa khabar perkara minggu lepas",
    use: "Membuka mesyuarat dengan menyemak tindakan dari minit lepas.",
    avoid: "Ia menjadi sesi mengulang semua perbincangan lama.",
    example: "Mari kita mulakan dengan hal-hal berbangkit dari minggu lepas.",
    forms: ["perkara berbangkit"],
    scenarios: [
      "Anda mempengerusikan mesyuarat bulanan dan ada tiga tindakan dari minggu lepas.",
    ],
    pairs: ["minit mesyuarat"],
  }),
  istilah("untuk makluman", {
    register: "workhorse",
    meaning: "Maklumat yang dikongsi, tanpa perlu tindakan.",
    plain: "sekadar memberitahu",
    use: "Berkongsi berita yang tidak memerlukan keputusan.",
    avoid: "Anda sebenarnya perlukan tindakan. Minta terus.",
    example: "Untuk makluman, penghantaran mungkin lewat seminggu.",
    forms: ["untuk makluman tuan", "untuk makluman puan"],
    scenarios: [
      "Anda baru dapat tahu penghantaran mungkin lewat dan pengurus belum tahu.",
    ],
  }),
  istilah("minit mesyuarat", {
    register: "workhorse",
    meaning: "Catatan rasmi tentang apa yang diputuskan dalam mesyuarat.",
    plain: "catatan mesyuarat",
    use: "Merujuk kepada keputusan yang sudah direkodkan.",
    avoid: "Minit hanya mencatat perbualan, tanpa keputusan dan tindakan.",
    example: "Saya akan edarkan minit mesyuarat sebelum esok pagi.",
    forms: ["minit"],
    scenarios: [
      "Mesyuarat penting baru tamat dan semua orang ada ingatan yang berbeza.",
    ],
    pairs: ["hal-hal berbangkit"],
  }),
  istilah("sasaran", {
    register: "workhorse",
    meaning: "Angka atau hasil yang ingin dicapai.",
    plain: "matlamat dalam angka",
    use: "Menyebut angka yang ingin digerakkan oleh sesuatu idea.",
    avoid: "Sasaran tanpa angka. Sebut angkanya.",
    example: "Sasaran kita ialah mengurangkan aduan sebanyak separuh.",
    forms: ["menyasarkan", "disasarkan"],
    scenarios: ["Pengurus bertanya bagaimana anda tahu idea anda berjaya."],
  }),
  istilah("cadangan", {
    register: "workhorse",
    meaning: "Idea atau pilihan yang dikemukakan untuk dipertimbangkan.",
    plain: "idea yang saya bawa",
    use: "Membuka pembentangan dengan apa yang anda mahu dilakukan.",
    avoid: "Cadangan disorok di hujung selepas latar belakang panjang.",
    example: "Cadangan saya ialah kita tukar pembekal bulan depan.",
    forms: ["mencadangkan", "dicadangkan"],
    scenarios: [
      "Anda ada dua minit dalam mesyuarat mingguan untuk mencadangkan perubahan.",
    ],
  }),
  istilah("perkara lain-lain", {
    register: "workhorse",
    meaning: "Bahagian akhir mesyuarat untuk isu yang tiada dalam agenda.",
    plain: "ada apa-apa lagi?",
    use: "Membangkitkan isu kecil yang tidak perlukan slot khas.",
    avoid: "Isu besar dibawa di saat akhir tanpa amaran.",
    example:
      "Saya ada satu perkara lain-lain tentang tempahan bilik mesyuarat.",
    scenarios: [
      "Mesyuarat hampir tamat dan anda ada satu isu kecil yang tiada dalam agenda.",
    ],
  }),
];

const berguna: Term[] = [
  istilah("turun padang", {
    register: "handy",
    meaning: "Pergi melihat sendiri keadaan sebenar di lapangan.",
    plain: "pergi tengok sendiri",
    use: "Mencadangkan untuk melihat masalah dengan mata sendiri.",
    avoid: "Ia hanya lawatan bergambar tanpa tindakan.",
    example: "Sebelum membuat keputusan, mari kita turun padang ke gudang.",
    forms: ["turun ke padang"],
    scenarios: [
      "Aduan dari gudang meningkat dan pasukan pengurusan belum pernah ke sana.",
    ],
  }),
  istilah("hala tuju", {
    register: "handy",
    meaning: "Matlamat besar yang menentukan arah semua keputusan.",
    plain: "ke mana kita mahu pergi",
    use: "Menyelesaikan perbahasan dengan merujuk matlamat bersama.",
    avoid: "Setiap projek ada tiga hala tuju yang berbeza.",
    example:
      "Hala tuju kita ialah penghantaran tepat masa; nilai kedua-dua pilihan berdasarkan itu.",
    scenarios: [
      "Pasukan bertelagah tentang ciri-ciri dan terlupa matlamat asal.",
    ],
  }),
  istilah("penyelarasan", {
    register: "handy",
    meaning: "Memastikan semua pihak bersetuju tentang matlamat dan rancangan.",
    plain: "semua orang sependapat",
    use: "Menamakan keperluan untuk bersetuju sebelum kerja bermula.",
    avoid: "Ia menjadi mesyuarat untuk merancang mesyuarat.",
    example:
      "Kita perlukan penyelarasan dengan pemasaran sebelum tarikh pelancaran diumumkan.",
    forms: ["menyelaraskan", "diselaraskan", "selaras"],
    scenarios: [
      "Dua jabatan merancang tarikh pelancaran yang berbeza untuk produk yang sama.",
    ],
    pairs: ["pihak berkepentingan"],
  }),
  istilah("menang-menang", {
    register: "handy",
    meaning: "Baik untuk kedua-dua pihak.",
    plain: "untung sama untung",
    use: "Membingkai cadangan dari sudut manfaat pihak lain.",
    avoid: "Ia sebenarnya hanya menguntungkan anda.",
    example:
      "Ini menang-menang: anda dapat penghantaran lebih cepat, kami dapat penuhkan lori.",
    forms: ["menang menang"],
    scenarios: ["Anda mencadangkan kerjasama kepada syarikat rakan."],
  }),
  istilah("gambaran besar", {
    register: "handy",
    meaning: "Keadaan keseluruhan, bukan butiran kecil.",
    plain: "pandangan keseluruhan",
    use: "Menarik perbincangan yang terlalu teknikal kembali kepada apa yang penting.",
    avoid: "Ia digunakan untuk menolak butiran yang sebenarnya penting.",
    example:
      "Kalau lihat gambaran besar, ini menjimatkan sehari setiap minggu.",
    scenarios: [
      "Perbincangan tenggelam dalam butiran dan keputusan perlu dibuat.",
    ],
  }),
];

const popular: Term[] = [
  istilah("sinergi", {
    register: "buzzword",
    meaning: "Dua perkara yang lebih berkesan apabila digabungkan.",
    plain: "bekerjasama dengan baik",
    use: "Jarang. Sebut manfaat sebenar.",
    avoid: "Hampir selalu. Selalunya tiada maksud yang khusus.",
    example: "Sinergi di sini mudah: pemandu mereka, gudang kita.",
    scenarios: ["Anda menerangkan mengapa dua pasukan patut berkongsi sumber."],
  }),
  istilah("holistik", {
    register: "buzzword",
    meaning: "Melihat semua bahagian sekali gus.",
    plain: "menyeluruh",
    use: "Jarang, dan hanya jika anda boleh senaraikan bahagiannya.",
    avoid: "Ia menggantikan pelan sebenar.",
    example: "Kita perlukan pendekatan holistik untuk latihan staf baharu.",
    scenarios: ["Anda mencadangkan perubahan kepada program latihan staf."],
  }),
  istilah("transformasi", {
    register: "buzzword",
    meaning: "Perubahan besar dalam cara sesuatu dilakukan.",
    plain: "perubahan besar",
    use: "Apabila benar-benar berubah secara menyeluruh, dengan bukti.",
    avoid: "Ia sebenarnya penambahbaikan kecil.",
    example:
      "Sistem baharu ini satu transformasi untuk pasukan khidmat pelanggan.",
    forms: ["mentransformasikan"],
    scenarios: [
      "Syarikat anda menukar sepenuhnya cara pelanggan mendapat bantuan.",
    ],
  }),
  istilah("nilai tambah", {
    register: "buzzword",
    meaning: "Manfaat tambahan.",
    plain: "kelebihan yang berguna",
    use: "Jarang. Sebut manfaatnya terus.",
    avoid: "Ia menyorok hakikat bahawa manfaatnya belum dinamakan.",
    example:
      "Nilai tambah pelan ini: pelanggan boleh menukar tarikh tanpa menelefon.",
    scenarios: [
      "Pelanggan bertanya apa yang mereka dapat daripada pelan premium.",
    ],
  }),
];

const janggal: Term[] = [
  istilah("berfikir di luar kotak", {
    register: "cringe",
    meaning: "Mencari idea yang luar biasa.",
    plain: "idea baharu",
    use: "Jangan. Ia membayangkan idea itu tidak akan diambil serius.",
    avoid: "Selalu. Sebut “tiada idea yang salah untuk sepuluh minit”.",
    example: "Kita perlu berfikir di luar kotak untuk kempen tahun depan.",
    forms: ["pemikiran di luar kotak"],
    scenarios: ["Anda membuka sesi perancangan dan mahukan idea yang berani."],
  }),
  istilah("anjakan paradigma", {
    register: "cringe",
    meaning: "Perubahan asas dalam cara berfikir.",
    plain: "cara berfikir yang baharu",
    use: "Jangan dalam mesyuarat biasa.",
    avoid: "Selalu. Terangkan apa yang berubah.",
    example:
      "Layan diri ialah satu anjakan paradigma untuk pasukan sokongan kita.",
    scenarios: [
      "Syarikat anda beralih kepada sistem layan diri untuk pelanggan.",
    ],
  }),
];

export const TERMS_MS: readonly Term[] = [
  ...biasa,
  ...berguna,
  ...popular,
  ...janggal,
];
