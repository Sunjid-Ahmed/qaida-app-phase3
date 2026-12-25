// All Bangla pronunciation guides and makhraj notes below are a DRAFT.
// Per project rule: nothing here is verified by a qualified qari yet.
// Every lesson/line carries needsReview: true until that review happens.
// audioUrl is null until a licensed qari recording is uploaded for that line.

export const qaidaLessons = [
  {
    id: "lesson-1",
    order: 1,
    titleBn: "পাঠ ১: হরফ পরিচিতি (১-১০)",
    type: "letters",
    needsReview: true,
    lines: [
      { id: "l1-1", arabic: "ا", banglaPronunciation: "আলিফ", makhrajNoteBn: "গলার সবচেয়ে গভীর অংশ থেকে, মুখ খুলে টেনে উচ্চারণ।", audioUrl: null },
      { id: "l1-2", arabic: "ب", banglaPronunciation: "বা", makhrajNoteBn: "দুই ঠোঁট একসাথে চেপে উচ্চারণ।", audioUrl: null },
      { id: "l1-3", arabic: "ت", banglaPronunciation: "তা", makhrajNoteBn: "জিহ্বার আগা উপরের দুই সামনের দাঁতের গোড়ায়।", audioUrl: null },
      { id: "l1-4", arabic: "ث", banglaPronunciation: "ছা", makhrajNoteBn: "জিহ্বার আগা দাঁতের ডগায় রেখে হালকা বাতাস ছেড়ে।", audioUrl: null },
      { id: "l1-5", arabic: "ج", banglaPronunciation: "জীম", makhrajNoteBn: "জিহ্বার মধ্যভাগ তালুর মাঝ অংশে চেপে।", audioUrl: null },
      { id: "l1-6", arabic: "ح", banglaPronunciation: "হা (ভারী)", makhrajNoteBn: "গলার মধ্যভাগ থেকে, বাংলা 'হ' থেকে ভারী।", audioUrl: null },
      { id: "l1-7", arabic: "خ", banglaPronunciation: "খ", makhrajNoteBn: "গলার উপরের অংশ থেকে, ঘর্ষণজনিত শব্দসহ।", audioUrl: null },
      { id: "l1-8", arabic: "د", banglaPronunciation: "দাল", makhrajNoteBn: "জিহ্বার আগা উপরের দাঁতের গোড়ায় চেপে।", audioUrl: null },
      { id: "l1-9", arabic: "ذ", banglaPronunciation: "যাল", makhrajNoteBn: "জিহ্বার আগা দাঁতের ডগায়, কম্পনসহ।", audioUrl: null },
      { id: "l1-10", arabic: "ر", banglaPronunciation: "রা", makhrajNoteBn: "জিহ্বার আগা তালুর সামনের অংশে কম্পনসহ।", audioUrl: null },
    ],
    quiz: [
      {
        id: "q1-1",
        questionBn: "এই হরফটি কোনটি? — ب",
        options: ["আলিফ", "বা", "তা", "জীম"],
        correctIndex: 1,
      },
      {
        id: "q1-2",
        questionBn: "'হা (ভারী)' হরফের আরবি রূপ কোনটি?",
        options: ["خ", "ح", "ه", "ك"],
        correctIndex: 1,
      },
      {
        id: "q1-3",
        questionBn: "কম্পন (lightly vibrating) দিয়ে উচ্চারিত হয় কোন হরফ?",
        options: ["দাল", "যাল", "তা", "বা"],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lesson-2",
    order: 2,
    titleBn: "পাঠ ২: হরকত (যবর, যের, পেশ)",
    type: "harakat",
    needsReview: true,
    lines: [
      { id: "l2-1", arabic: "اَ", banglaPronunciation: "আ (যবর/ফাতহা)", makhrajNoteBn: "হরফের উপরে দাগ — ছোট 'আ' ধ্বনি।", audioUrl: null },
      { id: "l2-2", arabic: "اِ", banglaPronunciation: "ই (যের/কাসরা)", makhrajNoteBn: "হরফের নিচে দাগ — ছোট 'ই' ধ্বনি।", audioUrl: null },
      { id: "l2-3", arabic: "اُ", banglaPronunciation: "উ (পেশ/দাম্মা)", makhrajNoteBn: "হরফের উপরে ছোট 'و' আকৃতির চিহ্ন — ছোট 'উ' ধ্বনি।", audioUrl: null },
      { id: "l2-4", arabic: "بَ", banglaPronunciation: "বা", makhrajNoteBn: "ব + ছোট আ।", audioUrl: null },
      { id: "l2-5", arabic: "بِ", banglaPronunciation: "বি", makhrajNoteBn: "ব + ছোট ই।", audioUrl: null },
      { id: "l2-6", arabic: "بُ", banglaPronunciation: "বু", makhrajNoteBn: "ব + ছোট উ।", audioUrl: null },
      { id: "l2-7", arabic: "تَ", banglaPronunciation: "তা", makhrajNoteBn: "ত + ছোট আ।", audioUrl: null },
      { id: "l2-8", arabic: "تِ", banglaPronunciation: "তি", makhrajNoteBn: "ত + ছোট ই।", audioUrl: null },
    ],
    quiz: [
      {
        id: "q2-1",
        questionBn: "হরফের নিচে দাগ (যের) দিলে কোন ধ্বনি হয়?",
        options: ["আ", "ই", "উ", "অ"],
        correctIndex: 1,
      },
      {
        id: "q2-2",
        questionBn: "بُ — এর উচ্চারণ কী?",
        options: ["বা", "বি", "বু", "ব"],
        correctIndex: 2,
      },
    ],
  },
];

export function getLessonById(id) {
  return qaidaLessons.find((l) => l.id === id) || null;
}

export function getNextLessonId(currentId) {
  const idx = qaidaLessons.findIndex((l) => l.id === currentId);
  if (idx === -1 || idx === qaidaLessons.length - 1) return null;
  return qaidaLessons[idx + 1].id;
}
