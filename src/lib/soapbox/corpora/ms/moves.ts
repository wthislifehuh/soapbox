/**
 * Gerak Mesyuarat — Bahasa Melayu.
 *
 * Id setiap gerak menyamai versi Inggerisnya dengan awalan `ms.`
 * (`ms.corp.move.disagree-well`), supaya latihan yang menetapkan satu gerak
 * tertentu menemui versi yang betul dalam kedua-dua bahasa.
 */

import type { Move } from "../../types";

function gerak(
  id: string,
  name: string,
  phrasings: Move["phrasings"],
  mistake: string,
  scenarios: readonly string[],
): Move {
  return {
    kind: "move",
    id: `ms.corp.move.${id}`,
    lang: "ms",
    name,
    phrasings,
    mistake,
    scenarios,
  };
}

export const MOVES_MS: readonly Move[] = [
  gerak(
    "open-with-the-point",
    "Mulakan dengan poin",
    {
      firm: "Cadangan saya ialah kita tukar pembekal. Ini sebabnya.",
      neutral: "Ringkasnya: saya rasa kita patut tukar pembekal.",
      soft: "Saya ingin mencadangkan kita pertimbangkan pembekal lain, dan saya akan terangkan sebabnya.",
    },
    "Bermula dengan latar belakang panjang, sehingga poin sampai selepas orang berhenti mendengar.",
    [
      "Anda ada dua minit dalam mesyuarat mingguan untuk mencadangkan perubahan.",
      "Pengarah bertanya, “Jadi, apa pendapat awak?”",
    ],
  ),
  gerak(
    "signpost",
    "Beri petunjuk arah",
    {
      firm: "Dua perkara. Pertama, kos. Kedua, jadual.",
      neutral:
        "Saya akan sentuh tiga perkara: kedudukan sekarang, risiko, dan apa yang saya perlukan.",
      soft: "Ada beberapa perkara yang saya ingin kongsi, bermula dengan kos.",
    },
    "Berkata “ada beberapa perkara” lalu menyampaikan lima, tanpa tanda di mana anda berada.",
    ["Anda memberi laporan status yang ada beberapa bahagian."],
  ),
  gerak(
    "buy-time",
    "Minta masa berfikir",
    {
      firm: "Beri saya sesaat untuk berfikir.",
      neutral:
        "Soalan yang baik. Izinkan saya fikir sekejap supaya jawapannya tepat.",
      soft: "Itu soalan yang wajar. Boleh saya ambil masa sebentar sebelum menjawab?",
    },
    "Mengisi senyap dengan “err, jadi, sebenarnya” sambil mencari jawapan.",
    [
      "Pengurus kanan bertanya soalan yang anda tidak jangka.",
      "Pelanggan meminta angka yang perlu dikira dahulu.",
    ],
  ),
  gerak(
    "disagree-well",
    "Tidak bersetuju dengan baik",
    {
      firm: "Saya melihatnya secara berbeza, dan ini sebabnya.",
      neutral: "Boleh saya beri satu sudut pandangan lain?",
      soft: "Mungkin saya terlepas sesuatu, tetapi saya ada kebimbangan tentang pendekatan itu.",
    },
    "Bermula dengan “Tak, tapi…”, yang membuatkan orang mempertahankan diri dan bukan mendengar.",
    [
      "Rakan sekerja mencadangkan pelan yang anda rasa akan gagal.",
      "Pengurus membuat keputusan yang anda rasa salah.",
    ],
  ),
  gerak(
    "build-on-someone",
    "Sambung idea orang lain",
    {
      firm: "Menyambung poin Aisyah, kita boleh pergi lebih jauh dan buang langkah itu terus.",
      neutral:
        "Menambah kepada apa yang Ravi sebut, perkara sama berlaku di gudang.",
      soft: "Saya suka idea Mei, dan saya terfikir kalau kita boleh cuba dengan pembekal juga.",
    },
    "Mengulang idea orang lain seolah-olah idea sendiri.",
    [
      "Rakan sepasukan baru menyebut poin yang baik dan anda mahu mengembangkannya.",
    ],
  ),
  gerak(
    "interrupt-politely",
    "Mencelah dengan sopan",
    {
      firm: "Maaf mencelah, tetapi tarikh itu tidak sesuai untuk kami.",
      neutral: "Boleh saya masuk sekejap tentang perkara itu?",
      soft: "Sebelum kita beralih, boleh saya tambah satu perkara ringkas?",
    },
    "Menunggu terlalu lama sehingga topik sudah berubah dan poin anda tidak lagi sesuai.",
    ["Mesyuarat hampir bersetuju tentang sesuatu yang anda tahu salah."],
  ),
  gerak(
    "reclaim-the-floor",
    "Ambil semula giliran",
    {
      firm: "Izinkan saya habiskan fikiran ini dahulu.",
      neutral: "Saya akan jawab sebentar lagi. Untuk menghabiskan poin saya…",
      soft: "Boleh kita kembali kepada itu? Saya mahu habiskan poin ini sekejap.",
    },
    "Berhenti di tengah ayat dan tidak kembali kepada poin anda.",
    ["Seseorang mencelah semasa anda separuh jalan membentangkan cadangan."],
  ),
  gerak(
    "say-i-don-t-know",
    "Mengaku “saya tidak tahu”",
    {
      firm: "Saya tiada angka itu. Saya akan hantar sebelum Khamis.",
      neutral:
        "Saya tidak pasti, dan saya tidak mahu meneka. Biar saya semak dan maklumkan semula.",
      soft: "Soalan yang baik, dan saya belum ada jawapannya. Saya akan dapatkan.",
    },
    "Meneka, kemudian tekaan itu dirujuk semula sebagai janji.",
    [
      "Ketua kewangan meminta angka yang anda tiada.",
      "Pelanggan bertanya soalan teknikal di luar bidang anda.",
    ],
  ),
  gerak(
    "push-back-on-scope",
    "Tolak skop tambahan",
    {
      firm: "Boleh, kalau kita gugurkan ciri laporan. Yang mana lebih penting?",
      neutral: "Boleh ditambah. Tarikhnya akan lewat dua minggu. Setuju?",
      soft: "Saya mahu ini berjaya. Boleh kita lihat apa yang perlu dianjak untuk memuatkannya?",
    },
    "Bersetuju dengan semuanya, kemudian terlepas tarikh akhir untuk semuanya.",
    [
      "Pihak berkepentingan menambah keperluan baharu seminggu sebelum pelancaran.",
    ],
  ),
  gerak(
    "deliver-bad-news",
    "Sampaikan berita buruk",
    {
      firm: "Intipatinya dahulu: kita akan terlepas 15 haribulan. Tarikh baharu 29 haribulan, dan ini sebabnya.",
      neutral:
        "Saya ada berita kurang baik, dan satu pelan. Kita akan lewat dua minggu.",
      soft: "Saya mahu maklumkan awal: ada masalah yang akan menjejaskan tarikh.",
    },
    "Menyorok berita buruk di hujung laporan yang panjang dan ceria.",
    [
      "Projek anda akan lewat dan pengurus belum tahu.",
      "Penghantaran kepada pelanggan tidak akan sampai tepat masa.",
    ],
  ),
  gerak(
    "summarise",
    "Rumuskan",
    {
      firm: "Jadi kita sudah setuju tiga perkara: tarikh, bajet, dan siapa pemiliknya.",
      neutral: "Biar saya ulang semula. Apa yang saya dengar ialah…",
      soft: "Untuk pastikan saya faham, adakah adil untuk kata…",
    },
    "Merumuskan pendapat sendiri seolah-olah keputusan kumpulan.",
    [
      "Perbincangan panjang hampir tamat dan tiada siapa menyebut apa yang diputuskan.",
    ],
  ),
  gerak(
    "make-the-ask",
    "Buat permintaan",
    {
      firm: "Apa yang saya perlukan daripada kumpulan ini ialah keputusan tentang bajet hari ini.",
      neutral: "Permintaan saya: dua orang tambahan selama enam minggu.",
      soft: "Adakah tuan selesa meluluskan satu percubaan kecil?",
    },
    "Mengakhiri dengan “Ada pandangan?”, yang mengundang perbincangan dan bukan keputusan.",
    [
      "Anda sudah membentangkan idea dan perlukan kelulusan sebelum keluar bilik.",
    ],
  ),
  gerak(
    "commit",
    "Beri komitmen",
    {
      firm: "Saya akan uruskan, dan tuan akan terima laporan sebelum Jumaat petang.",
      neutral: "Serahkan kepada saya. Saya akan hantar ringkasan esok pagi.",
      soft: "Saya boleh ambil tugas itu dan maklumkan semula minggu ini.",
    },
    "Berkata “nanti saya tengok”, tanpa tarikh dan tanpa pemilik.",
    ["Satu masalah dibangkitkan dalam mesyuarat dan perlu ada pemiliknya."],
  ),
  gerak(
    "close-the-loop",
    "Maklumkan kembali",
    {
      firm: "Susulan minggu lepas: sudah siap, dan pemulangan turun 12%.",
      neutral:
        "Kemas kini ringkas tentang perkara lepas: kami baiki pada hari Selasa.",
      soft: "Saya ingin menjawab soalan yang tuan tanya minggu lepas.",
    },
    "Menganggap orang ingat apa yang anda janjikan dan perasan anda sudah melakukannya.",
    [
      "Anda sudah siapkan sesuatu yang dijanjikan dalam mesyuarat minggu lepas.",
    ],
  ),
];
