// Surah numbers, names and official ayah counts are structural facts about
// the Quran's standard mushaf layout — not translated/generated content.
// Actual ayah text and translation are always fetched live from the
// verified sources in lib/quranApi.js, never written here.

export const juzAmmaSurahs = [
  { number: 1, nameBn: "আল-ফাতিহা", ayahCount: 7 },
  { number: 78, nameBn: "আন-নাবা", ayahCount: 40 },
  { number: 79, nameBn: "আন-নাযি'আত", ayahCount: 46 },
  { number: 80, nameBn: "আবাসা", ayahCount: 42 },
  { number: 81, nameBn: "আত-তাকবীর", ayahCount: 29 },
  { number: 82, nameBn: "আল-ইনফিতার", ayahCount: 19 },
  { number: 83, nameBn: "আল-মুতাফফিফীন", ayahCount: 36 },
  { number: 84, nameBn: "আল-ইনশিকাক", ayahCount: 25 },
  { number: 85, nameBn: "আল-বুরূজ", ayahCount: 22 },
  { number: 86, nameBn: "আত-তারিক", ayahCount: 17 },
  { number: 87, nameBn: "আল-আ'লা", ayahCount: 19 },
  { number: 88, nameBn: "আল-গাশিয়াহ", ayahCount: 26 },
  { number: 89, nameBn: "আল-ফজর", ayahCount: 30 },
  { number: 90, nameBn: "আল-বালাদ", ayahCount: 20 },
  { number: 91, nameBn: "আশ-শামস", ayahCount: 15 },
  { number: 92, nameBn: "আল-লাইল", ayahCount: 21 },
  { number: 93, nameBn: "আদ-দুহা", ayahCount: 11 },
  { number: 94, nameBn: "আশ-শারহ", ayahCount: 8 },
  { number: 95, nameBn: "আত-তীন", ayahCount: 8 },
  { number: 96, nameBn: "আল-আলাক", ayahCount: 19 },
  { number: 97, nameBn: "আল-কদর", ayahCount: 5 },
  { number: 98, nameBn: "আল-বাইয়্যিনাহ", ayahCount: 8 },
  { number: 99, nameBn: "আয-যিলযাল", ayahCount: 8 },
  { number: 100, nameBn: "আল-আদিয়াত", ayahCount: 11 },
  { number: 101, nameBn: "আল-কারি'আহ", ayahCount: 11 },
  { number: 102, nameBn: "আত-তাকাছুর", ayahCount: 8 },
  { number: 103, nameBn: "আল-আসর", ayahCount: 3 },
  { number: 104, nameBn: "আল-হুমাযাহ", ayahCount: 9 },
  { number: 105, nameBn: "আল-ফীল", ayahCount: 5 },
  { number: 106, nameBn: "কুরাইশ", ayahCount: 4 },
  { number: 107, nameBn: "আল-মাঊন", ayahCount: 7 },
  { number: 108, nameBn: "আল-কাওছার", ayahCount: 3 },
  { number: 109, nameBn: "আল-কাফিরূন", ayahCount: 6 },
  { number: 110, nameBn: "আন-নাসর", ayahCount: 3 },
  { number: 111, nameBn: "আল-মাসাদ", ayahCount: 5 },
  { number: 112, nameBn: "আল-ইখলাস", ayahCount: 4 },
  { number: 113, nameBn: "আল-ফালাক", ayahCount: 5 },
  { number: 114, nameBn: "আন-নাস", ayahCount: 6 },
];

export function getSurahMeta(number) {
  return juzAmmaSurahs.find((s) => s.number === Number(number)) || null;
}
