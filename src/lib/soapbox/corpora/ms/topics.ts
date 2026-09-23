/**
 * Topik Rawak — Bahasa Melayu. Ditulis untuk penutur Malaysia, bukan
 * diterjemah daripada senarai Inggeris; banyak topik berbeza sama sekali.
 *
 * Topik "kutuk" mengutuk benda, tabiat dan trend, tidak sekali-kali orang
 * atau kumpulan.
 */

import type { Prompt } from "../../types";
import { prompts } from "../define";

const general = prompts("ms", "random", "general", {
  1: [
    "easy",
    "Apakah kemahiran paling berguna yang anda pelajari di luar sekolah?",
  ],
  2: ["easy", "Lebih baik bangun awal atau tidur lewat?"],
  3: [
    "medium",
    "Patutkah semua orang pandai memasak lima hidangan sebelum umur 25 tahun?",
  ],
  4: ["medium", "Apakah yang menjadikan sesuatu tempat terasa seperti rumah?"],
  5: ["hard", "Sibuk itu tanda berjaya, atau tanda perancangan yang lemah?"],
});

const hot = prompts("ms", "random", "hot", {
  1: ["easy", "Mesyuarat patut dihadkan kepada 25 minit sahaja."],
  2: ["easy", "Nota suara lebih seminit patut diharamkan."],
  3: [
    "medium",
    "Kerja dari rumah lebih baik untuk semua orang kecuali pengurus.",
  ],
  4: ["medium", "Budaya memberi tip tidak patut berkembang di Malaysia."],
  5: [
    "hard",
    "Pandai menerangkan kerja lebih penting daripada pandai membuat kerja.",
  ],
});

const worst = prompts("ms", "random", "worst", {
  1: [
    "easy",
    "Pertahankan pendapat ini: nanas sesuai di atas semua jenis piza.",
  ],
  2: [
    "medium",
    "Pertahankan pendapat ini: “balas semua” patut menjadi pilihan asal setiap e-mel.",
  ],
  3: [
    "medium",
    "Pertahankan pendapat ini: tiada siapa patut mengambil cuti tahunan.",
  ],
  4: [
    "hard",
    "Pertahankan pendapat ini: mesyuarat tanpa agenda paling kreatif.",
  ],
  5: [
    "easy",
    "Pertahankan pendapat ini: stokin dengan selipar ialah fesyen terbaik.",
  ],
});

const eli5 = prompts("ms", "random", "eli5", {
  1: [
    "easy",
    "Terangkan kepada budak lima tahun bagaimana internet masuk ke dalam telefon.",
  ],
  2: [
    "medium",
    "Terangkan kepada budak lima tahun mengapa harga barang semakin naik.",
  ],
  3: [
    "medium",
    "Terangkan kepada budak lima tahun apa yang bank buat dengan duit kita.",
  ],
  4: [
    "hard",
    "Terangkan kepada budak lima tahun apa itu kecerdasan buatan, dan apa yang bukan.",
  ],
  5: [
    "easy",
    "Terangkan kepada budak lima tahun bagaimana bungkusan sampai dari kedai ke rumah.",
  ],
});

const roast = prompts("ms", "random", "roast", {
  1: ["easy", "Kutuk kumpulan WhatsApp keluarga."],
  2: ["easy", "Kutuk pejabat pelan terbuka."],
  3: ["medium", "Kutuk “panggilan sekejap” yang makan masa sejam."],
  4: ["medium", "Kutuk harga makanan di lapangan terbang."],
  5: ["hard", "Kutuk budaya “hustle” di media sosial."],
});

const pitch = prompts("ms", "random", "pitch", {
  1: [
    "easy",
    "Bentangkan aplikasi yang mencari barisan paling pendek di mana-mana.",
  ],
  2: ["medium", "Bentangkan kafe yang menunya berubah mengikut cuaca."],
  3: [
    "medium",
    "Bentangkan alat yang membantu kawan-kawan berkongsi bil tanpa rasa janggal.",
  ],
  4: [
    "hard",
    "Bentangkan perkhidmatan yang memendekkan mesyuarat, dan cara mengenakan bayaran.",
  ],
  5: ["easy", "Bentangkan perisa ais krim baharu dan sebab ia akan laku."],
});

const money = prompts("ms", "random", "money", {
  1: ["easy", "Simpan untuk bercuti atau untuk kecemasan dahulu?"],
  2: ["medium", "Patutkah kita meminjamkan duit kepada kawan?"],
  3: [
    "medium",
    "Beli sekarang, bayar kemudian: alat yang berguna atau perangkap?",
  ],
  4: [
    "hard",
    "Adakah membeli rumah masih matlamat yang baik untuk orang muda?",
  ],
  5: ["easy", "Tunai atau kad: yang mana patut menang?"],
});

const tech = prompts("ms", "random", "tech", {
  1: ["easy", "Aplikasi mana yang anda akan padam selama-lamanya?"],
  2: [
    "medium",
    "Patutkah kanak-kanak memiliki telefon pintar sebelum umur 12 tahun?",
  ],
  3: [
    "medium",
    "Adakah AI akan menjadikan kerja lebih menarik atau lebih membosankan?",
  ],
  4: [
    "hard",
    "Siapa patut bertanggungjawab apabila algoritma membuat keputusan yang merugikan?",
  ],
  5: ["easy", "Beranikah anda menaiki kereta tanpa pemandu?"],
});

const wyr = prompts("ms", "random", "wyr", {
  1: [
    "easy",
    "Mana satu: empat hari kerja yang panjang atau enam hari yang pendek?",
  ],
  2: [
    "easy",
    "Mana satu: tidak minum kopi lagi atau tidak makan pencuci mulut lagi?",
  ],
  3: [
    "medium",
    "Mana satu: terbaik dalam pasukan kecil atau biasa-biasa dalam pasukan terkenal?",
  ],
  4: [
    "medium",
    "Mana satu: bos yang baik dengan kerja membosankan, atau bos yang teruk dengan kerja menarik?",
  ],
  5: [
    "hard",
    "Mana satu: kaya tetapi tidak dikenali, atau terkenal dengan pendapatan biasa?",
  ],
});

const hypo = prompts("ms", "random", "hypo", {
  1: ["easy", "Kalau boleh menambah satu cuti umum, apa yang akan disambut?"],
  2: [
    "medium",
    "Kalau anda mentadbir bandar anda selama setahun, apa yang anda ubah dahulu?",
  ],
  3: [
    "medium",
    "Kalau semua kerja dibayar sama rata, kerja apa yang anda pilih?",
  ],
  4: [
    "hard",
    "Kalau tiada siapa boleh menipu lagi, adakah dunia lebih baik atau lebih buruk?",
  ],
  5: [
    "easy",
    "Kalau boleh menguasai satu kemahiran dalam semalam, apa pilihan anda?",
  ],
});

const makan = prompts("ms", "random", "makan", {
  1: [
    "easy",
    "Nasi lemak atau roti canai: yang mana sarapan kebangsaan sebenar?",
  ],
  2: ["easy", "Mamak itu tempat makan atau gaya hidup?"],
  3: ["medium", "Teh tarik atau kopi: pertahankan satu."],
  4: ["medium", "Adilkah menilai gerai berdasarkan panjang barisannya?"],
  5: ["hard", "Adakah penghantaran makanan sedang membunuh kopitiam?"],
});

const story = prompts("ms", "random", "story", {
  1: ["easy", "Ceritakan saat rancangan anda gagal pada saat akhir."],
  2: [
    "easy",
    "Ceritakan perjalanan balik kampung yang paling tidak dapat dilupakan.",
  ],
  3: ["medium", "Ceritakan kali pertama anda dibayar untuk bekerja."],
  4: ["medium", "Ceritakan detik anda rasa langsung tidak bersedia."],
  5: [
    "hard",
    "Ceritakan kali anda terpaksa menyampaikan berita yang tiada siapa mahu dengar.",
  ],
});

export const TOPICS_MS: readonly Prompt[] = [
  ...general,
  ...hot,
  ...worst,
  ...eli5,
  ...roast,
  ...pitch,
  ...money,
  ...tech,
  ...wyr,
  ...hypo,
  ...makan,
  ...story,
];
