/**
 * Soalan susulan — Bahasa Melayu. Setiap kumpulan pendengar membawa lensa
 * masing-masing: CFO bertanya tentang wang, jurutera tentang siapa yang
 * menyelenggara, CEO mahukan satu ayat.
 */

import type { Curveball, CurveballPool } from "../../types";
import { pad } from "../define";

function kolam(
  name: CurveballPool,
  key: string,
  texts: readonly string[],
): Curveball[] {
  return texts.map((text, i) => ({
    id: `ms.cb.${key}.${pad(i + 1)}`,
    lang: "ms",
    pool: name,
    text,
  }));
}

// Tambah di hujung sahaja: id soalan ialah kedudukannya.

export const CURVEBALLS_MS: readonly Curveball[] = [
  ...kolam("general", "general", [
    "Boleh beri satu contoh yang spesifik?",
    "Apakah hujah paling kuat yang menentang pendapat anda?",
    "Kalau perlu ringkaskan dalam satu ayat, apa dia?",
    "Apa yang boleh mengubah fikiran anda?",
    "Siapa yang akan tidak bersetuju, dan mengapa?",
    "Apa satu perkara yang anda mahu orang ingat?",
  ]),
  ...kolam("interview", "interview", [
    "Apa yang anda akan buat secara berbeza lain kali?",
    "Apakah peranan anda sendiri, secara spesifik?",
    "Bagaimana anda mengukur hasilnya?",
    "Apa pendapat pengurus anda tentang itu?",
    "Apa yang anda pelajari tentang diri sendiri?",
    "Mengapa itu keutamaan yang betul pada masa itu?",
  ]),
  ...kolam("research", "research", [
    "Dari mana datangnya bukti paling kuat anda?",
    "Apakah bukti terbaik di pihak lawan?",
    "Apa yang boleh membuktikan anda salah?",
    "Siapa yang menanggung kosnya jika anda betul?",
    "Adakah ia terpakai di Malaysia, atau terutamanya di negara lain?",
  ]),
  ...kolam("hotseat", "hotseat", [
    "Maaf, bukankah kita dah cuba tahun lepas?",
    "Sekejap, siapa yang nak bayar?",
    "Boleh saya potong sekejap? Itu nampak macam kerja tambahan untuk pasukan saya.",
    "Apa bezanya dengan cara kita sekarang?",
    "Maaf mencelah, mana buktinya?",
    "Kalau tak menjadi, macam mana?",
    "Pelanggan terbesar kita tak akan suka. Apa kita nak cakap?",
    "Kenapa sekarang? Kita ada masalah yang lebih besar.",
  ]),
  ...kolam("smalltalk", "smalltalk", [
    "Oh ya? Macam mana boleh mula?",
    "Seronoknya. Ada cadangan?",
    "Awak pula, minggu ni okey?",
    "Dekat dengan rumah awak ke?",
    "Apa yang buat awak minat?",
    "Lepas ni apa rancangan?",
  ]),
  ...kolam("audience:manager", "manager", [
    "Kenapa sekarang, dan kerja apa yang akan awak lepaskan?",
    "Berapa banyak masa awak yang akan diambil?",
    "Apa yang awak perlukan daripada saya?",
    "Macam mana saya tahu ia menjadi?",
    "Apa kesannya pada pasukan kalau gagal?",
  ]),
  ...kolam("audience:cfo", "cfo", [
    "Berapa kosnya, dan bila pulangannya?",
    "Apakah versi paling murah?",
    "Kos sekali sahaja atau setiap tahun?",
    "Apa risikonya kalau penjimatan tak menjadi?",
    "Duitnya datang dari mana?",
  ]),
  ...kolam("audience:engineers", "engineers", [
    "Siapa yang selenggara selepas pelancaran?",
    "Apa jadi kalau rosak pukul dua pagi?",
    "Berapa lama sebenarnya nak bina?",
    "Ia bergantung pada apa yang di luar kawalan kita?",
    "Dah semak dengan pasukan keselamatan?",
  ]),
  ...kolam("audience:client", "client", [
    "Apa yang berubah untuk kami pada hari pertama?",
    "Adakah kos kami akan naik?",
    "Apa yang kami perlu buat secara berbeza?",
    "Kalau tak sesuai untuk kami, macam mana?",
    "Bila kami akan nampak bezanya?",
  ]),
  ...kolam("audience:ceo", "ceo", [
    "Dalam satu ayat, kenapa saya perlu peduli?",
    "Satu angka yang membuktikannya?",
    "Apa yang awak perlukan daripada saya hari ini?",
    "Apakah risiko terbesarnya?",
    "Kenapa belum ada orang yang buat?",
  ]),
];
