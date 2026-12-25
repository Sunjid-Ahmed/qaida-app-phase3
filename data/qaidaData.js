// All Bangla pronunciation guides and makhraj notes below are a DRAFT.
// Per project rule: nothing here is verified by a qualified qari yet.
// Every lesson/line carries needsReview: true until that review happens.
// Audio: real Quran.com word-by-word qari recordings (audio.qurancdn.com/wbw),
// mapped per line in Dec 2026. No TTS. Where a line is a letter/syllable/rule
// with no isolated recording, audioNoteBn honestly says it is an example word
// containing that sound (needs review by a qualified qari). Phrase lines use
// audioUrls: a sequence of word recordings played in order.
// Lesson 1 contains all 29 Arabic letters (incl. hamza) plus 3 extra
// forms (lam-alif, ta marbuta, alif maqsura), each with initial/medial/
// final shapes (tatweel ـ shows the joining stroke).

export const qaidaLessons = [
  {
    "id": "lesson-1",
    "order": 1,
    "titleBn": "পাঠ ১: হরফ পরিচিতি (সব ২৯টি হরফ)",
    "type": "letters",
    "needsReview": true,
    "lines": [
      {
        "id": "l1-1",
        "arabic": "ا",
        "nameBn": "আলিফ",
        "banglaPronunciation": "আলিফ",
        "makhrajNoteBn": "গলার সবচেয়ে গভীর অংশ থেকে, মুখ খুলে টেনে উচ্চারণ। পরের হরফের সাথে যুক্ত হয় না।",
        "shapes": {
          "initial": "ا",
          "medial": "ـا",
          "final": "ـا"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/002_001_001.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: الٓمٓ (2:1) — Quran.com (needs review)"
      },
      {
        "id": "l1-2",
        "arabic": "ب",
        "nameBn": "বা",
        "banglaPronunciation": "বা",
        "makhrajNoteBn": "দুই ঠোঁট একসাথে চেপে উচ্চারণ।",
        "shapes": {
          "initial": "بـ",
          "medial": "ـبـ",
          "final": "ـب"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/001_001_001.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: بِسْمِ (1:1) — Quran.com (needs review)"
      },
      {
        "id": "l1-3",
        "arabic": "ت",
        "nameBn": "তা",
        "banglaPronunciation": "তা",
        "makhrajNoteBn": "জিহ্বার আগা উপরের দুই সামনের দাঁতের গোড়ায়।",
        "shapes": {
          "initial": "تـ",
          "medial": "ـتـ",
          "final": "ـت"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/089_006_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: تَرَ (89:6) — Quran.com (needs review)"
      },
      {
        "id": "l1-4",
        "arabic": "ث",
        "nameBn": "ছা",
        "banglaPronunciation": "ছা",
        "makhrajNoteBn": "জিহ্বার আগা দাঁতের ডগায় রেখে হালকা বাতাস ছেড়ে।",
        "shapes": {
          "initial": "ثـ",
          "medial": "ـثـ",
          "final": "ـث"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/078_005_001.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: ثُمَّ (78:5) — Quran.com (needs review)"
      },
      {
        "id": "l1-5",
        "arabic": "ج",
        "nameBn": "জীম",
        "banglaPronunciation": "জীম",
        "makhrajNoteBn": "জিহ্বার মধ্যভাগ তালুর মাঝ অংশে চেপে।",
        "shapes": {
          "initial": "جـ",
          "medial": "ـجـ",
          "final": "ـج"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/104_002_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: جَمَعَ (104:2) — Quran.com (needs review)"
      },
      {
        "id": "l1-6",
        "arabic": "ح",
        "nameBn": "হা (ভারী)",
        "banglaPronunciation": "হা (ভারী)",
        "makhrajNoteBn": "গলার মধ্যভাগ থেকে, বাংলা 'হ' থেকে ভারী।",
        "shapes": {
          "initial": "حـ",
          "medial": "ـحـ",
          "final": "ـح"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/002_121_005.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: حَقَّ (2:121) — Quran.com (needs review)"
      },
      {
        "id": "l1-7",
        "arabic": "خ",
        "nameBn": "খ",
        "banglaPronunciation": "খ",
        "makhrajNoteBn": "গলার উপরের অংশ থেকে, ঘর্ষণজনিত শব্দসহ।",
        "shapes": {
          "initial": "خـ",
          "medial": "ـخـ",
          "final": "ـخ"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/002_029_003.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: خَلَقَ (2:29) — Quran.com (needs review)"
      },
      {
        "id": "l1-8",
        "arabic": "د",
        "nameBn": "দাল",
        "banglaPronunciation": "দাল",
        "makhrajNoteBn": "জিহ্বার আগা উপরের দাঁতের গোড়ায় চেপে। পরের হরফের সাথে যুক্ত হয় না।",
        "shapes": {
          "initial": "د",
          "medial": "ـد",
          "final": "ـد"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/098_005_016.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: دِينُ (98:5) — Quran.com (needs review)"
      },
      {
        "id": "l1-9",
        "arabic": "ذ",
        "nameBn": "যাল",
        "banglaPronunciation": "যাল",
        "makhrajNoteBn": "জিহ্বার আগা দাঁতের ডগায়, কম্পনসহ। পরের হরফের সাথে যুক্ত হয় না।",
        "shapes": {
          "initial": "ذ",
          "medial": "ـذ",
          "final": "ـذ"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/090_015_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: ذَا (90:15) — Quran.com (needs review)"
      },
      {
        "id": "l1-10",
        "arabic": "ر",
        "nameBn": "রা",
        "banglaPronunciation": "রা",
        "makhrajNoteBn": "জিহ্বার আগা তালুর সামনের অংশে কম্পনসহ। পরের হরফের সাথে যুক্ত হয় না।",
        "shapes": {
          "initial": "ر",
          "medial": "ـر",
          "final": "ـر"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/001_002_003.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: رَبِّ (1:2) — Quran.com (needs review)"
      },
      {
        "id": "l1-11",
        "arabic": "ز",
        "nameBn": "যা",
        "banglaPronunciation": "যা",
        "makhrajNoteBn": "জিহ্বার আগা নিচের দাঁতের কাছে রেখে শিসধ্বনিসহ। পরের হরফের সাথে যুক্ত হয় না।",
        "shapes": {
          "initial": "ز",
          "medial": "ـز",
          "final": "ـز"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/014_037_009.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: زَرْعٍ (14:37) — Quran.com (needs review)"
      },
      {
        "id": "l1-12",
        "arabic": "س",
        "nameBn": "সীন",
        "banglaPronunciation": "সীন",
        "makhrajNoteBn": "জিহ্বার আগা নিচের দাঁতের কাছে, হালকা শিসধ্বনিসহ।",
        "shapes": {
          "initial": "سـ",
          "medial": "ـسـ",
          "final": "ـس"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/097_005_001.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: سَلَٰمٌ (97:5) — Quran.com (needs review)"
      },
      {
        "id": "l1-13",
        "arabic": "ش",
        "nameBn": "শীন",
        "banglaPronunciation": "শীন",
        "makhrajNoteBn": "জিহ্বার মধ্যভাগ তালুর দিকে তুলে বাতাস ছড়িয়ে।",
        "shapes": {
          "initial": "شـ",
          "medial": "ـشـ",
          "final": "ـش"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/098_006_016.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: شَرُّ (98:6) — Quran.com (needs review)"
      },
      {
        "id": "l1-14",
        "arabic": "ص",
        "nameBn": "সোয়াদ",
        "banglaPronunciation": "সোয়াদ",
        "makhrajNoteBn": "সীনের মতো, তবে ভারী ও মোটা করে (তাফখীম)।",
        "shapes": {
          "initial": "صـ",
          "medial": "ـصـ",
          "final": "ـص"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/038_001_001.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: صٓ (38:1) — Quran.com"
      },
      {
        "id": "l1-15",
        "arabic": "ض",
        "nameBn": "দোয়াদ",
        "banglaPronunciation": "দোয়াদ",
        "makhrajNoteBn": "জিহ্বার পাশ উপরের মাড়ির দাঁতে চেপে, ভারী করে।",
        "shapes": {
          "initial": "ضـ",
          "medial": "ـضـ",
          "final": "ـض"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/002_108_017.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: ضَلَّ (2:108) — Quran.com (needs review)"
      },
      {
        "id": "l1-16",
        "arabic": "ط",
        "nameBn": "ত্বা",
        "banglaPronunciation": "ত্বা",
        "makhrajNoteBn": "তার মতো, তবে ভারী ও মোটা করে (তাফখীম)।",
        "shapes": {
          "initial": "طـ",
          "medial": "ـطـ",
          "final": "ـط"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/020_001_001.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: طه (20:1) — Quran.com (needs review)"
      },
      {
        "id": "l1-17",
        "arabic": "ظ",
        "nameBn": "য্বা",
        "banglaPronunciation": "য্বা",
        "makhrajNoteBn": "যালের মতো, তবে ভারী ও মোটা করে (তাফখীম)।",
        "shapes": {
          "initial": "ظـ",
          "medial": "ـظـ",
          "final": "ـظ"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/084_014_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: ظَنَّ (84:14) — Quran.com (needs review)"
      },
      {
        "id": "l1-18",
        "arabic": "ع",
        "nameBn": "আইন",
        "banglaPronunciation": "আইন",
        "makhrajNoteBn": "গলার মধ্যভাগ চেপে, হা (ح)-এর কাছাকাছি জায়গা থেকে।",
        "shapes": {
          "initial": "عـ",
          "medial": "ـعـ",
          "final": "ـع"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/081_024_003.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: عَلَى (81:24) — Quran.com (needs review)"
      },
      {
        "id": "l1-19",
        "arabic": "غ",
        "nameBn": "গাইন",
        "banglaPronunciation": "গাইন",
        "makhrajNoteBn": "গলার উপরের অংশ থেকে, খ-এর কাছাকাছি জায়গা থেকে ভারী করে।",
        "shapes": {
          "initial": "غـ",
          "medial": "ـغـ",
          "final": "ـغ"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/001_007_005.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: غَيْرِ (1:7) — Quran.com (needs review)"
      },
      {
        "id": "l1-20",
        "arabic": "ف",
        "nameBn": "ফা",
        "banglaPronunciation": "ফা",
        "makhrajNoteBn": "উপরের দাঁত নিচের ঠোঁটের ভিতরের অংশে ছুঁয়ে।",
        "shapes": {
          "initial": "فـ",
          "medial": "ـفـ",
          "final": "ـف"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/078_018_003.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: فِى (78:18) — Quran.com (needs review)"
      },
      {
        "id": "l1-21",
        "arabic": "ق",
        "nameBn": "ক্বাফ",
        "banglaPronunciation": "ক্বাফ",
        "makhrajNoteBn": "জিহ্বার সবচেয়ে পেছনের অংশ তালুর পেছনে চেপে, ভারী করে।",
        "shapes": {
          "initial": "قـ",
          "medial": "ـقـ",
          "final": "ـق"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/050_001_001.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: قٓ (50:1) — Quran.com"
      },
      {
        "id": "l1-22",
        "arabic": "ك",
        "nameBn": "কাফ",
        "banglaPronunciation": "কাফ",
        "makhrajNoteBn": "ক্বাফের চেয়ে একটু সামনে থেকে, হালকা করে।",
        "shapes": {
          "initial": "كـ",
          "medial": "ـكـ",
          "final": "ـك"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/002_117_011.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: كُن (2:117) — Quran.com (needs review)"
      },
      {
        "id": "l1-23",
        "arabic": "ل",
        "nameBn": "লাম",
        "banglaPronunciation": "লাম",
        "makhrajNoteBn": "জিহ্বার আগা উপরের মাড়িতে চেপে।",
        "shapes": {
          "initial": "لـ",
          "medial": "ـلـ",
          "final": "ـل"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/002_002_003.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: لَا (2:2) — Quran.com (needs review)"
      },
      {
        "id": "l1-24",
        "arabic": "م",
        "nameBn": "মীম",
        "banglaPronunciation": "মীম",
        "makhrajNoteBn": "দুই ঠোঁট চেপে, নাক দিয়ে গুন্নাহসহ।",
        "shapes": {
          "initial": "مـ",
          "medial": "ـمـ",
          "final": "ـم"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/078_040_008.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: مَا (78:40) — Quran.com (needs review)"
      },
      {
        "id": "l1-25",
        "arabic": "ن",
        "nameBn": "নূন",
        "banglaPronunciation": "নূন",
        "makhrajNoteBn": "জিহ্বার আগা উপরের মাড়িতে, নাক দিয়ে গুন্নাহসহ।",
        "shapes": {
          "initial": "نـ",
          "medial": "ـنـ",
          "final": "ـن"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/068_001_001.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: نٓ (68:1) — Quran.com"
      },
      {
        "id": "l1-26",
        "arabic": "و",
        "nameBn": "ওয়াও",
        "banglaPronunciation": "ওয়াও",
        "makhrajNoteBn": "ঠোঁট গোল করে সামনে এগিয়ে। পরের হরফের সাথে যুক্ত হয় না।",
        "shapes": {
          "initial": "و",
          "medial": "ـو",
          "final": "ـو"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/081_024_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: هُوَ (81:24) — Quran.com (needs review)"
      },
      {
        "id": "l1-27",
        "arabic": "ه",
        "nameBn": "হা",
        "banglaPronunciation": "হা",
        "makhrajNoteBn": "গলার সবচেয়ে গভীর অংশ থেকে হালকা করে।",
        "shapes": {
          "initial": "هـ",
          "medial": "ـهـ",
          "final": "ـه"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/081_024_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: هُوَ (81:24) — Quran.com (needs review)"
      },
      {
        "id": "l1-28",
        "arabic": "ء",
        "nameBn": "হামযা",
        "banglaPronunciation": "হামযা",
        "makhrajNoteBn": "গলার সবচেয়ে গভীর অংশ থেকে হঠাৎ থামিয়ে। পরের হরফের সাথে যুক্ত হয় না।",
        "shapes": {
          "initial": "ء",
          "medial": "ـئـ",
          "final": "ـئ"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/002_067_019.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: أَنْ (2:67) — Quran.com (needs review)"
      },
      {
        "id": "l1-29",
        "arabic": "ي",
        "nameBn": "ইয়া",
        "banglaPronunciation": "ইয়া",
        "makhrajNoteBn": "জিহ্বার মধ্যভাগ তালুর দিকে তুলে।",
        "shapes": {
          "initial": "يـ",
          "medial": "ـيـ",
          "final": "ـي"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/036_001_001.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: يسٓ (36:1) — Quran.com (needs review)"
      },
      {
        "id": "l1-30",
        "arabic": "لا",
        "nameBn": "লাম-আলিফ (অতিরিক্ত)",
        "banglaPronunciation": "লাম-আলিফ (অতিরিক্ত)",
        "makhrajNoteBn": "লাম ও আলিফ একসাথে যুক্ত রূপ — আলাদা হরফ নয়। পরের হরফের সাথে যুক্ত হয় না।",
        "shapes": {
          "initial": "لا",
          "medial": "ـلا",
          "final": "ـلا"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/002_002_003.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: لَا (2:2) — Quran.com"
      },
      {
        "id": "l1-31",
        "arabic": "ة",
        "nameBn": "তা মারবূতা (অতিরিক্ত)",
        "banglaPronunciation": "তা মারবূতা (অতিরিক্ত)",
        "makhrajNoteBn": "শব্দের শেষে আসে; থামলে 'হা', মিলিয়ে পড়লে 'তা' ধ্বনি হয়। পরের হরফের সাথে যুক্ত হয় না।",
        "shapes": {
          "initial": "ة",
          "medial": "ـة",
          "final": "ـة"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/079_012_004.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: كَرَّةٌ (79:12) — Quran.com (needs review)"
      },
      {
        "id": "l1-32",
        "arabic": "ى",
        "nameBn": "আলিফ মাকসূরা (অতিরিক্ত)",
        "banglaPronunciation": "আলিফ মাকসূরা (অতিরিক্ত)",
        "makhrajNoteBn": "শব্দের শেষে আলিফের ধ্বনি দেয়, রূপ ইয়ার মতো (নুকতা ছাড়া)। পরের হরফের সাথে যুক্ত হয় না।",
        "shapes": {
          "initial": "ى",
          "medial": "ـى",
          "final": "ـى"
        },
        "audioUrl": "https://audio.qurancdn.com/wbw/081_024_003.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: عَلَى (81:24) — Quran.com (needs review)"
      }
    ],
    "quiz": [
      {
        "id": "q1-1",
        "questionBn": "এই হরফটি কোনটি? — ب",
        "options": [
          "আলিফ",
          "বা",
          "তা",
          "জীম"
        ],
        "correctIndex": 1
      },
      {
        "id": "q1-2",
        "questionBn": "'হা (ভারী)' হরফের আরবি রূপ কোনটি?",
        "options": [
          "خ",
          "ح",
          "ه",
          "ك"
        ],
        "correctIndex": 1
      },
      {
        "id": "q1-3",
        "questionBn": "কোন হরফটি পরের হরফের সাথে যুক্ত হয় না?",
        "options": [
          "ب",
          "م",
          "ر",
          "س"
        ],
        "correctIndex": 2
      },
      {
        "id": "q1-4",
        "questionBn": "এই হরফটি কোনটি? — ق",
        "options": [
          "কাফ",
          "ফা",
          "ক্বাফ",
          "গাইন"
        ],
        "correctIndex": 2
      },
      {
        "id": "q1-5",
        "questionBn": "আরবি হরফ মোট কয়টি (হামযাসহ)?",
        "options": [
          "২৭টি",
          "২৮টি",
          "২৯টি",
          "৩০টি"
        ],
        "correctIndex": 2
      }
    ]
  },
  {
    "id": "lesson-2",
    "order": 2,
    "titleBn": "পাঠ ২: হরকত (যবর, যের, পেশ)",
    "type": "harakat",
    "needsReview": true,
    "lines": [
      {
        "id": "l2-1",
        "arabic": "اَ",
        "banglaPronunciation": "আ (যবর/ফাতহা)",
        "makhrajNoteBn": "হরফের উপরে দাগ — ছোট 'আ' ধ্বনি।",
        "audioUrl": "https://audio.qurancdn.com/wbw/079_018_005.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: أَن (79:18) — Quran.com (needs review)"
      },
      {
        "id": "l2-2",
        "arabic": "اِ",
        "banglaPronunciation": "ই (যের/কাসরা)",
        "makhrajNoteBn": "হরফের নিচে দাগ — ছোট 'ই' ধ্বনি।",
        "audioUrl": "https://audio.qurancdn.com/wbw/078_017_001.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: إِنَّ (78:17) — Quran.com (needs review)"
      },
      {
        "id": "l2-3",
        "arabic": "اُ",
        "banglaPronunciation": "উ (পেশ/দাম্মা)",
        "makhrajNoteBn": "হরফের উপরে ছোট 'و' আকৃতির চিহ্ন — ছোট 'উ' ধ্বনি।",
        "audioUrl": "https://audio.qurancdn.com/wbw/003_007_010.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: أُمُّ (3:7) — Quran.com (needs review)"
      },
      {
        "id": "l2-4",
        "arabic": "بَ",
        "banglaPronunciation": "বা",
        "makhrajNoteBn": "ব + ছোট আ।",
        "audioUrl": "https://audio.qurancdn.com/wbw/082_009_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: بَلْ (82:9) — Quran.com (needs review)"
      },
      {
        "id": "l2-5",
        "arabic": "بِ",
        "banglaPronunciation": "বি",
        "makhrajNoteBn": "ব + ছোট ই।",
        "audioUrl": "https://audio.qurancdn.com/wbw/078_015_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: بِهِ (78:15) — Quran.com (needs review)"
      },
      {
        "id": "l2-6",
        "arabic": "بُ",
        "banglaPronunciation": "বু",
        "makhrajNoteBn": "ব + ছোট উ।",
        "audioUrl": "https://audio.qurancdn.com/wbw/002_018_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: بُكْمٌ (2:18) — Quran.com (needs review)"
      },
      {
        "id": "l2-7",
        "arabic": "تَ",
        "banglaPronunciation": "তা",
        "makhrajNoteBn": "ত + ছোট আ।",
        "audioUrl": "https://audio.qurancdn.com/wbw/089_006_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: تَرَ (89:6) — Quran.com (needs review)"
      },
      {
        "id": "l2-8",
        "arabic": "تِ",
        "banglaPronunciation": "তি",
        "makhrajNoteBn": "ত + ছোট ই।",
        "audioUrl": "https://audio.qurancdn.com/wbw/079_012_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: تِلْكَ (79:12) — Quran.com (needs review)"
      },
      {
        "id": "l2-9",
        "arabic": "تُ",
        "banglaPronunciation": "তু",
        "makhrajNoteBn": "ত + ছোট উ।",
        "audioUrl": "https://audio.qurancdn.com/wbw/002_119_008.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: تُسَْٔلُ (2:119) — Quran.com (needs review)"
      },
      {
        "id": "l2-10",
        "arabic": "مَ",
        "banglaPronunciation": "মা",
        "makhrajNoteBn": "ম + ছোট আ।",
        "audioUrl": "https://audio.qurancdn.com/wbw/078_038_010.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: مَنْ (78:38) — Quran.com (needs review)"
      },
      {
        "id": "l2-11",
        "arabic": "مِ",
        "banglaPronunciation": "মি",
        "makhrajNoteBn": "ম + ছোট ই।",
        "audioUrl": "https://audio.qurancdn.com/wbw/078_014_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: مِنَ (78:14) — Quran.com (needs review)"
      },
      {
        "id": "l2-12",
        "arabic": "مُ",
        "banglaPronunciation": "মু",
        "makhrajNoteBn": "ম + ছোট উ।",
        "audioUrl": "https://audio.qurancdn.com/wbw/084_003_003.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: مُدَّتْ (84:3) — Quran.com (needs review)"
      }
    ],
    "quiz": [
      {
        "id": "q2-1",
        "questionBn": "হরফের নিচে দাগ (যের) দিলে কোন ধ্বনি হয়?",
        "options": [
          "আ",
          "ই",
          "উ",
          "অ"
        ],
        "correctIndex": 1
      },
      {
        "id": "q2-2",
        "questionBn": "بُ — এর উচ্চারণ কী?",
        "options": [
          "বা",
          "বি",
          "বু",
          "ব"
        ],
        "correctIndex": 2
      },
      {
        "id": "q2-3",
        "questionBn": "تُ — এর উচ্চারণ কী?",
        "options": [
          "তা",
          "তি",
          "তু",
          "ত"
        ],
        "correctIndex": 2
      }
    ]
  },
  {
    "id": "lesson-3",
    "order": 3,
    "titleBn": "পাঠ ৩: তানবীন (দুই যবর, দুই যের, দুই পেশ)",
    "type": "tanween",
    "needsReview": true,
    "lines": [
      {
        "id": "l3-1",
        "arabic": "اً",
        "banglaPronunciation": "আন (দুই যবর)",
        "makhrajNoteBn": "হরফের উপরে দুই দাগ — শেষে 'ন' ধ্বনি যোগ হয়।",
        "audioUrl": "https://audio.qurancdn.com/wbw/012_078_006.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: أَبًا (12:78) — Quran.com (needs review)"
      },
      {
        "id": "l3-2",
        "arabic": "اٍ",
        "banglaPronunciation": "ইন (দুই যের)",
        "makhrajNoteBn": "হরফের নিচে দুই দাগ — শেষে 'ন' ধ্বনি যোগ হয়।",
        "audioUrl": "https://audio.qurancdn.com/wbw/081_009_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: ذَنبٍ (81:9) — Quran.com (needs review)"
      },
      {
        "id": "l3-3",
        "arabic": "اٌ",
        "banglaPronunciation": "উন (দুই পেশ)",
        "makhrajNoteBn": "হরফের উপরে দুই পেশ — শেষে 'ন' ধ্বনি যোগ হয়।",
        "audioUrl": "https://audio.qurancdn.com/wbw/098_003_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: كُتُبٌ (98:3) — Quran.com (needs review)"
      },
      {
        "id": "l3-4",
        "arabic": "بً",
        "banglaPronunciation": "বান",
        "makhrajNoteBn": "বা + ন ধ্বনি।",
        "audioUrl": "https://audio.qurancdn.com/wbw/012_078_006.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: أَبًا (12:78) — Quran.com (needs review)"
      },
      {
        "id": "l3-5",
        "arabic": "بٍ",
        "banglaPronunciation": "বিন",
        "makhrajNoteBn": "বি + ন ধ্বনি।",
        "audioUrl": "https://audio.qurancdn.com/wbw/081_009_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: ذَنبٍ (81:9) — Quran.com (needs review)"
      },
      {
        "id": "l3-6",
        "arabic": "بٌ",
        "banglaPronunciation": "বুন",
        "makhrajNoteBn": "বু + ন ধ্বনি।",
        "audioUrl": "https://audio.qurancdn.com/wbw/098_003_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: كُتُبٌ (98:3) — Quran.com (needs review)"
      },
      {
        "id": "l3-7",
        "arabic": "تً",
        "banglaPronunciation": "তান",
        "makhrajNoteBn": "তা + ন ধ্বনি।",
        "audioUrl": "https://audio.qurancdn.com/wbw/021_060_003.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: فَتًى (21:60) — Quran.com (needs review)"
      },
      {
        "id": "l3-8",
        "arabic": "تٍ",
        "banglaPronunciation": "তিন",
        "makhrajNoteBn": "তি + ন ধ্বনি।",
        "audioUrl": "https://audio.qurancdn.com/wbw/003_096_003.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: بَيْتٍ (3:96) — Quran.com (needs review)"
      },
      {
        "id": "l3-9",
        "arabic": "تٌ",
        "banglaPronunciation": "তুন",
        "makhrajNoteBn": "তু + ন ধ্বনি।",
        "audioUrl": "https://audio.qurancdn.com/wbw/004_012_067.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: أُخْتٌ (4:12) — Quran.com (needs review)"
      }
    ],
    "quiz": [
      {
        "id": "q3-1",
        "questionBn": "তানবীনে কোন ধ্বনি যোগ হয়?",
        "options": [
          "ম",
          "ন",
          "ল",
          "র"
        ],
        "correctIndex": 1
      },
      {
        "id": "q3-2",
        "questionBn": "بٍ — এর উচ্চারণ কী?",
        "options": [
          "বান",
          "বিন",
          "বুন",
          "বি"
        ],
        "correctIndex": 1
      }
    ]
  },
  {
    "id": "lesson-4",
    "order": 4,
    "titleBn": "পাঠ ৪: সুকূন (জযম)",
    "type": "sukoon",
    "needsReview": true,
    "lines": [
      {
        "id": "l4-1",
        "arabic": "اْ",
        "banglaPronunciation": "সুকূন/জযম চিহ্ন",
        "makhrajNoteBn": "হরফের উপরে ছোট গোল চিহ্ন — হরফটি থামিয়ে, স্বরধ্বনি ছাড়া পড়তে হয়।",
        "audioUrl": "https://audio.qurancdn.com/wbw/087_014_001.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: قَدْ (87:14) — Quran.com (needs review)"
      },
      {
        "id": "l4-2",
        "arabic": "أَبْ",
        "banglaPronunciation": "আব",
        "makhrajNoteBn": "বা থামিয়ে পড়ুন।",
        "audioUrl": "https://audio.qurancdn.com/wbw/006_104_008.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: أَبْصَرَ (6:104) — Quran.com (needs review)"
      },
      {
        "id": "l4-3",
        "arabic": "أَتْ",
        "banglaPronunciation": "আত",
        "makhrajNoteBn": "তা থামিয়ে পড়ুন।",
        "audioUrl": "https://audio.qurancdn.com/wbw/006_151_004.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: أَتْلُ (6:151) — Quran.com (needs review)"
      },
      {
        "id": "l4-4",
        "arabic": "أَسْ",
        "banglaPronunciation": "আস",
        "makhrajNoteBn": "সীন থামিয়ে পড়ুন।",
        "audioUrl": "https://audio.qurancdn.com/wbw/020_077_006.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: أَسْرِ (20:77) — Quran.com (needs review)"
      },
      {
        "id": "l4-5",
        "arabic": "أَمْ",
        "banglaPronunciation": "আম",
        "makhrajNoteBn": "মীম থামিয়ে পড়ুন।",
        "audioUrl": "https://audio.qurancdn.com/wbw/002_006_007.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: أَمْ (2:6) — Quran.com"
      },
      {
        "id": "l4-6",
        "arabic": "أَنْ",
        "banglaPronunciation": "আন",
        "makhrajNoteBn": "নূন থামিয়ে পড়ুন।",
        "audioUrl": "https://audio.qurancdn.com/wbw/002_067_019.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: أَنْ (2:67) — Quran.com"
      }
    ],
    "quiz": [
      {
        "id": "q4-1",
        "questionBn": "সুকূন থাকলে হরফ কীভাবে পড়তে হয়?",
        "options": [
          "টেনে",
          "থামিয়ে, স্বরধ্বনি ছাড়া",
          "দুইবার",
          "নাক দিয়ে"
        ],
        "correctIndex": 1
      },
      {
        "id": "q4-2",
        "questionBn": "أَمْ — এর উচ্চারণ কী?",
        "options": [
          "আমা",
          "আমি",
          "আম",
          "আমু"
        ],
        "correctIndex": 2
      }
    ]
  },
  {
    "id": "lesson-5",
    "order": 5,
    "titleBn": "পাঠ ৫: মাদ্দ (টেনে পড়া)",
    "type": "madd",
    "needsReview": true,
    "lines": [
      {
        "id": "l5-1",
        "arabic": "بَا",
        "banglaPronunciation": "বা— (টেনে)",
        "makhrajNoteBn": "যবরের পর আলিফ থাকলে টেনে পড়তে হয়।",
        "audioUrl": "https://audio.qurancdn.com/wbw/002_173_017.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: بَاغٍ (2:173) — Quran.com (needs review)"
      },
      {
        "id": "l5-2",
        "arabic": "بِي",
        "banglaPronunciation": "বী— (টেনে)",
        "makhrajNoteBn": "যেরের পর ইয়া (সুকূনসহ) থাকলে টেনে পড়তে হয়।",
        "audioUrl": "https://audio.qurancdn.com/wbw/002_186_017.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: بِى (2:186) — Quran.com (needs review)"
      },
      {
        "id": "l5-3",
        "arabic": "بُو",
        "banglaPronunciation": "বূ— (টেনে)",
        "makhrajNoteBn": "পেশের পর ওয়াও (সুকূনসহ) থাকলে টেনে পড়তে হয়।",
        "audioUrl": "https://audio.qurancdn.com/wbw/025_018_021.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: بُورًا (25:18) — Quran.com (needs review)"
      },
      {
        "id": "l5-4",
        "arabic": "تَا",
        "banglaPronunciation": "তা— (টেনে)",
        "makhrajNoteBn": "যবর + আলিফ।",
        "audioUrl": "https://audio.qurancdn.com/wbw/005_039_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: تَابَ (5:39) — Quran.com (needs review)"
      },
      {
        "id": "l5-5",
        "arabic": "تِي",
        "banglaPronunciation": "তী— (টেনে)",
        "makhrajNoteBn": "যের + ইয়া।",
        "audioUrl": "https://audio.qurancdn.com/wbw/050_023_006.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: عَتِيدٌ (50:23) — Quran.com (needs review)"
      },
      {
        "id": "l5-6",
        "arabic": "تُو",
        "banglaPronunciation": "তূ— (টেনে)",
        "makhrajNoteBn": "পেশ + ওয়াও।",
        "audioUrl": "https://audio.qurancdn.com/wbw/003_027_001.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: تُولِجُ (3:27) — Quran.com (needs review)"
      },
      {
        "id": "l5-7",
        "arabic": "مَا",
        "banglaPronunciation": "মা— (টেনে)",
        "makhrajNoteBn": "যবর + আলিফ।",
        "audioUrl": "https://audio.qurancdn.com/wbw/078_040_008.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: مَا (78:40) — Quran.com"
      },
      {
        "id": "l5-8",
        "arabic": "مِي",
        "banglaPronunciation": "মী— (টেনে)",
        "makhrajNoteBn": "যের + ইয়া।",
        "audioUrl": "https://audio.qurancdn.com/wbw/002_083_003.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: مِيثَٰقَ (2:83) — Quran.com (needs review)"
      },
      {
        "id": "l5-9",
        "arabic": "مُو",
        "banglaPronunciation": "মূ— (টেনে)",
        "makhrajNoteBn": "পেশ + ওয়াও।",
        "audioUrl": "https://audio.qurancdn.com/wbw/002_053_003.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: مُوسَى (2:53) — Quran.com (needs review)"
      }
    ],
    "quiz": [
      {
        "id": "q5-1",
        "questionBn": "যবরের পর কোন হরফ থাকলে টেনে পড়তে হয়?",
        "options": [
          "আলিফ",
          "বা",
          "মীম",
          "সীন"
        ],
        "correctIndex": 0
      },
      {
        "id": "q5-2",
        "questionBn": "بُو — এখানে টেনে পড়ার কারণ কী?",
        "options": [
          "যবর + আলিফ",
          "যের + ইয়া",
          "পেশ + ওয়াও",
          "তানবীন"
        ],
        "correctIndex": 2
      }
    ]
  },
  {
    "id": "lesson-6",
    "order": 6,
    "titleBn": "পাঠ ৬: তাশদীদ (শাদ্দা)",
    "type": "tashdeed",
    "needsReview": true,
    "lines": [
      {
        "id": "l6-1",
        "arabic": "بَّ",
        "banglaPronunciation": "ব্বা",
        "makhrajNoteBn": "তাশদীদ থাকলে হরফটি দ্বিগুণ/চেপে পড়তে হয়।",
        "audioUrl": "https://audio.qurancdn.com/wbw/106_003_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: رَبَّ (106:3) — Quran.com (needs review)"
      },
      {
        "id": "l6-2",
        "arabic": "بِّ",
        "banglaPronunciation": "ব্বি",
        "makhrajNoteBn": "চেপে পড়ুন।",
        "audioUrl": "https://audio.qurancdn.com/wbw/001_002_003.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: رَبِّ (1:2) — Quran.com (needs review)"
      },
      {
        "id": "l6-3",
        "arabic": "بُّ",
        "banglaPronunciation": "ব্বু",
        "makhrajNoteBn": "চেপে পড়ুন।",
        "audioUrl": "https://audio.qurancdn.com/wbw/081_029_007.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: رَبُّ (81:29) — Quran.com (needs review)"
      },
      {
        "id": "l6-4",
        "arabic": "تَّ",
        "banglaPronunciation": "ত্তা",
        "makhrajNoteBn": "চেপে পড়ুন।",
        "audioUrl": "https://audio.qurancdn.com/wbw/021_034_009.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: مِّتَّ (21:34) — Quran.com (needs review)"
      },
      {
        "id": "l6-5",
        "arabic": "مَّ",
        "banglaPronunciation": "ম্মা",
        "makhrajNoteBn": "মীমে তাশদীদ হলে গুন্নাহসহ চেপে পড়ুন।",
        "audioUrl": "https://audio.qurancdn.com/wbw/078_001_001.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: عَمَّ (78:1) — Quran.com (needs review)"
      },
      {
        "id": "l6-6",
        "arabic": "نَّ",
        "banglaPronunciation": "ন্না",
        "makhrajNoteBn": "নূনে তাশদীদ হলে গুন্নাহসহ চেপে পড়ুন।",
        "audioUrl": "https://audio.qurancdn.com/wbw/078_017_001.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: إِنَّ (78:17) — Quran.com (needs review)"
      }
    ],
    "quiz": [
      {
        "id": "q6-1",
        "questionBn": "তাশদীদ থাকলে হরফ কীভাবে পড়তে হয়?",
        "options": [
          "হালকা করে",
          "দ্বিগুণ/চেপে",
          "টেনে",
          "থামিয়ে"
        ],
        "correctIndex": 1
      },
      {
        "id": "q6-2",
        "questionBn": "নূন ও মীমে তাশদীদ হলে কী হয়?",
        "options": [
          "কলকলা",
          "গুন্নাহ",
          "মাদ্দ",
          "ওয়াকফ"
        ],
        "correctIndex": 1
      }
    ]
  },
  {
    "id": "lesson-7",
    "order": 7,
    "titleBn": "পাঠ ৭: মৌলিক তাজবীদ (কলকলা ও গুন্নাহ)",
    "type": "tajweed",
    "needsReview": true,
    "lines": [
      {
        "id": "l7-1",
        "arabic": "قْ",
        "banglaPronunciation": "ক্বাফ — কলকলা",
        "makhrajNoteBn": "কলকলার হরফ: ق ط ب ج د — সুকূন থাকলে প্রতিধ্বনিসহ পড়ুন।",
        "audioUrl": "https://audio.qurancdn.com/wbw/044_049_001.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: ذُقْ (44:49) — Quran.com (needs review)"
      },
      {
        "id": "l7-2",
        "arabic": "طْ",
        "banglaPronunciation": "ত্বা — কলকলা",
        "makhrajNoteBn": "সুকূন থাকলে প্রতিধ্বনিসহ পড়ুন।",
        "audioUrl": "https://audio.qurancdn.com/wbw/085_012_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: بَطْشَ (85:12) — Quran.com (needs review)"
      },
      {
        "id": "l7-3",
        "arabic": "بْ",
        "banglaPronunciation": "বা — কলকলা",
        "makhrajNoteBn": "সুকূন থাকলে প্রতিধ্বনিসহ পড়ুন।",
        "audioUrl": "https://audio.qurancdn.com/wbw/003_038_008.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: هَبْ (3:38) — Quran.com (needs review)"
      },
      {
        "id": "l7-4",
        "arabic": "جْ",
        "banglaPronunciation": "জীম — কলকলা",
        "makhrajNoteBn": "সুকূন থাকলে প্রতিধ্বনিসহ পড়ুন।",
        "audioUrl": "https://audio.qurancdn.com/wbw/084_025_007.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: أَجْرٌ (84:25) — Quran.com (needs review)"
      },
      {
        "id": "l7-5",
        "arabic": "دْ",
        "banglaPronunciation": "দাল — কলকলা",
        "makhrajNoteBn": "সুকূন থাকলে প্রতিধ্বনিসহ পড়ুন।",
        "audioUrl": "https://audio.qurancdn.com/wbw/087_014_001.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: قَدْ (87:14) — Quran.com (needs review)"
      },
      {
        "id": "l7-6",
        "arabic": "نّ",
        "banglaPronunciation": "নূন — গুন্নাহ",
        "makhrajNoteBn": "নাক দিয়ে ধ্বনি বের করে পড়ুন।",
        "audioUrl": "https://audio.qurancdn.com/wbw/002_048_007.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: نَّفْسٍ (2:48) — Quran.com (needs review)"
      },
      {
        "id": "l7-7",
        "arabic": "مّ",
        "banglaPronunciation": "মীম — গুন্নাহ",
        "makhrajNoteBn": "নাক দিয়ে ধ্বনি বের করে পড়ুন।",
        "audioUrl": "https://audio.qurancdn.com/wbw/078_036_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: مِّن (78:36) — Quran.com (needs review)"
      }
    ],
    "quiz": [
      {
        "id": "q7-1",
        "questionBn": "কলকলার হরফ কোনগুলো?",
        "options": [
          "ق ط ب ج د",
          "ا و ي",
          "م ن",
          "ح ع"
        ],
        "correctIndex": 0
      },
      {
        "id": "q7-2",
        "questionBn": "গুন্নাহ কোন দুই হরফে হয়?",
        "options": [
          "বা ও তা",
          "নূন ও মীম",
          "সীন ও শীন",
          "কাফ ও লাম"
        ],
        "correctIndex": 1
      }
    ]
  },
{
  "id": "lesson-8",
  "order": 8,
  "titleBn": "পাঠ ৮: যুক্ত হরফ ও শব্দ গঠন",
  "type": "joined",
  "needsReview": true,
  "lines": [
    {
      "id": "l8-1",
      "arabic": "بَتَ",
      "banglaPronunciation": "বাতা",
      "makhrajNoteBn": "বা + তা যুক্ত করে পড়ুন।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_261_010.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: أَنبَتَتْ (2:261) — Quran.com (needs review)"
    },
    {
      "id": "l8-2",
      "arabic": "كَتَبَ",
      "banglaPronunciation": "কাতাবা",
      "makhrajNoteBn": "কাফ-তা-বা যুক্ত রূপ।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_187_031.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: كَتَبَ (2:187) — Quran.com"
    },
    {
      "id": "l8-3",
      "arabic": "مَدْرَسَة",
      "banglaPronunciation": "মাদরাসা",
      "makhrajNoteBn": "অনুশীলন শব্দ: বিদ্যালয়।",
      "audioUrl": "https://audio.qurancdn.com/wbw/006_105_005.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: دَرَسْتَ (6:105) — Quran.com (needs review)"
    },
    {
      "id": "l8-4",
      "arabic": "كِتَاب",
      "banglaPronunciation": "কিতাব",
      "makhrajNoteBn": "অনুশীলন শব্দ: বই।",
      "audioUrl": "https://audio.qurancdn.com/wbw/083_007_003.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: كِتَٰبَ (83:7) — Quran.com"
    },
    {
      "id": "l8-5",
      "arabic": "بَاب",
      "banglaPronunciation": "বাব",
      "makhrajNoteBn": "অনুশীলন শব্দ: দরজা।",
      "audioUrl": "https://audio.qurancdn.com/wbw/012_067_006.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: بَابٍ (12:67) — Quran.com"
    },
    {
      "id": "l8-6",
      "arabic": "نُور",
      "banglaPronunciation": "নূর",
      "makhrajNoteBn": "অনুশীলন শব্দ: আলো।",
      "audioUrl": "https://audio.qurancdn.com/wbw/005_015_022.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: نُورٌ (5:15) — Quran.com"
    },
    {
      "id": "l8-7",
      "arabic": "سَلَام",
      "banglaPronunciation": "সালাম",
      "makhrajNoteBn": "অনুশীলন শব্দ: শান্তি।",
      "audioUrl": "https://audio.qurancdn.com/wbw/097_005_001.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: سَلَٰمٌ (97:5) — Quran.com"
    },
    {
      "id": "l8-8",
      "arabic": "قَلَم",
      "banglaPronunciation": "কলম",
      "makhrajNoteBn": "অনুশীলন শব্দ: কলম।",
      "audioUrl": "https://audio.qurancdn.com/wbw/096_004_003.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: بِٱلْقَلَمِ (96:4) — Quran.com (needs review)"
    }
  ],
  "quiz": [
    {
      "id": "q8-1",
      "questionBn": "كِتَاب — উচ্চারণ কী?",
      "options": [
        "কাতাবা",
        "কিতাব",
        "কুতুব",
        "কিতাবুন"
      ],
      "correctIndex": 1
    },
    {
      "id": "q8-2",
      "questionBn": "কোন হরফ পরের হরফের সাথে যুক্ত হয় না?",
      "options": [
        "ب",
        "ك",
        "ا",
        "م"
      ],
      "correctIndex": 2
    }
  ]
},
{
  "id": "lesson-9",
  "order": 9,
  "titleBn": "পাঠ ৯: ছোট শব্দ পড়া",
  "type": "words",
  "needsReview": true,
  "lines": [
    {
      "id": "l9-1",
      "arabic": "مَنْ",
      "banglaPronunciation": "মান",
      "makhrajNoteBn": "কে — অনুশীলন শব্দ।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_008_003.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: مَن (2:8) — Quran.com"
    },
    {
      "id": "l9-2",
      "arabic": "فِي",
      "banglaPronunciation": "ফী",
      "makhrajNoteBn": "মধ্যে — টেনে পড়ুন।",
      "audioUrl": "https://audio.qurancdn.com/wbw/078_018_003.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: فِى (78:18) — Quran.com"
    },
    {
      "id": "l9-3",
      "arabic": "عَلَى",
      "banglaPronunciation": "আলা",
      "makhrajNoteBn": "উপরে — অনুশীলন শব্দ।",
      "audioUrl": "https://audio.qurancdn.com/wbw/081_024_003.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: عَلَى (81:24) — Quran.com"
    },
    {
      "id": "l9-4",
      "arabic": "إِلَى",
      "banglaPronunciation": "ইলা",
      "makhrajNoteBn": "দিকে — অনুশীলন শব্দ।",
      "audioUrl": "https://audio.qurancdn.com/wbw/088_017_003.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: إِلَى (88:17) — Quran.com"
    },
    {
      "id": "l9-5",
      "arabic": "هُوَ",
      "banglaPronunciation": "হুওয়া",
      "makhrajNoteBn": "সে — অনুশীলন শব্দ।",
      "audioUrl": "https://audio.qurancdn.com/wbw/081_024_002.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: هُوَ (81:24) — Quran.com"
    },
    {
      "id": "l9-6",
      "arabic": "هِيَ",
      "banglaPronunciation": "হিয়া",
      "makhrajNoteBn": "সে (স্ত্রী) — অনুশীলন শব্দ।",
      "audioUrl": "https://audio.qurancdn.com/wbw/079_013_002.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: هِىَ (79:13) — Quran.com"
    },
    {
      "id": "l9-7",
      "arabic": "مَا",
      "banglaPronunciation": "মা",
      "makhrajNoteBn": "কী/না — টেনে পড়ুন।",
      "audioUrl": "https://audio.qurancdn.com/wbw/078_040_008.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: مَا (78:40) — Quran.com"
    },
    {
      "id": "l9-8",
      "arabic": "لَا",
      "banglaPronunciation": "লা",
      "makhrajNoteBn": "না — টেনে পড়ুন।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_002_003.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: لَا (2:2) — Quran.com"
    }
  ],
  "quiz": [
    {
      "id": "q9-1",
      "questionBn": "فِي — উচ্চারণ কী?",
      "options": [
        "ফা",
        "ফী",
        "ফু",
        "ফাই"
      ],
      "correctIndex": 1
    },
    {
      "id": "q9-2",
      "questionBn": "عَلَى — অর্থ কী?",
      "options": [
        "মধ্যে",
        "উপরে",
        "দিকে",
        "কে"
      ],
      "correctIndex": 1
    }
  ]
},
{
  "id": "lesson-10",
  "order": 10,
  "titleBn": "পাঠ ১০: বাক্য পড়া",
  "type": "sentences",
  "needsReview": true,
  "lines": [
    {
      "id": "l10-1",
      "arabic": "هٰذَا كِتَابٌ",
      "banglaPronunciation": "হাযা কিতাবুন",
      "makhrajNoteBn": "এটি একটি বই — অনুশীলন বাক্য।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_025_022.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/002_025_022.mp3", "https://audio.qurancdn.com/wbw/083_007_003.mp3"],
        "audioNoteBn": "শব্দ ধরে ধরে কুরআনের অডিও: هَٰذَا + كِتَٰبَ (2:25, 83:7) — Quran.com"
    },
    {
      "id": "l10-2",
      "arabic": "هُوَ طَالِبٌ",
      "banglaPronunciation": "হুওয়া ত্বালিবুন",
      "makhrajNoteBn": "সে একজন ছাত্র — অনুশীলন বাক্য।",
      "audioUrl": "https://audio.qurancdn.com/wbw/081_024_002.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/081_024_002.mp3", "https://audio.qurancdn.com/wbw/018_041_008.mp3"],
        "audioNoteBn": "শব্দ ধরে অডিও: هُوَ + طَلَبًا (طالب-এর মূল ধ্বনির উদাহরণ, 18:41) — Quran.com (needs review)"
    },
    {
      "id": "l10-3",
      "arabic": "الْبَابُ كَبِيرٌ",
      "banglaPronunciation": "আলবাবু কাবীরুন",
      "makhrajNoteBn": "দরজাটি বড় — অনুশীলন বাক্য।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_058_012.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/002_058_012.mp3", "https://audio.qurancdn.com/wbw/002_217_011.mp3"],
        "audioNoteBn": "শব্দ ধরে ধরে কুরআনের অডিও: ٱلْبَابَ + كَبِيرٌ (2:58, 2:217) — Quran.com"
    },
    {
      "id": "l10-4",
      "arabic": "الْعِلْمُ نُورٌ",
      "banglaPronunciation": "আলইলমু নূরুন",
      "makhrajNoteBn": "জ্ঞান আলো — অনুশীলন বাক্য।",
      "audioUrl": "https://audio.qurancdn.com/wbw/003_019_017.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/003_019_017.mp3", "https://audio.qurancdn.com/wbw/005_015_022.mp3"],
        "audioNoteBn": "শব্দ ধরে ধরে কুরআনের অডিও: ٱلْعِلْمُ + نُورٌ (3:19, 5:15) — Quran.com"
    },
    {
      "id": "l10-5",
      "arabic": "أَنَا طَالِبٌ",
      "banglaPronunciation": "আনা ত্বালিবুন",
      "makhrajNoteBn": "আমি একজন ছাত্র — অনুশীলন বাক্য।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_258_021.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/002_258_021.mp3", "https://audio.qurancdn.com/wbw/018_041_008.mp3"],
        "audioNoteBn": "শব্দ ধরে অডিও: أَنَا + طَلَبًا (طالب-এর মূল ধ্বনির উদাহরণ, 18:41) — Quran.com (needs review)"
    }
  ],
  "quiz": [
    {
      "id": "q10-1",
      "questionBn": "هٰذَا كِتَابٌ — অর্থ কী?",
      "options": [
        "সে ছাত্র",
        "এটি একটি বই",
        "দরজা বড়",
        "জ্ঞান আলো"
      ],
      "correctIndex": 1
    },
    {
      "id": "q10-2",
      "questionBn": "বাক্য পড়ার সময় কী খেয়াল রাখতে হয়?",
      "options": [
        "তাড়াহুড়া",
        "প্রতিটি হরকত স্পষ্ট করা",
        "বাদ দেওয়া",
        "শুধু শেষ শব্দ"
      ],
      "correctIndex": 1
    }
  ]
},
{
  "id": "lesson-11",
  "order": 11,
  "titleBn": "পাঠ ১১: ওয়াকফ চিহ্ন (থামার নিয়ম)",
  "type": "waqf",
  "needsReview": true,
  "lines": [
    {
      "id": "l11-1",
      "arabic": "م",
      "banglaPronunciation": "মীম চিহ্ন",
      "makhrajNoteBn": "এখানে অবশ্যই থামতে হয় (ওয়াকফে লাযিম)।",
      "audioUrl": "https://audio.qurancdn.com/wbw/078_040_008.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: مَا (78:40) — Quran.com (needs review)"
    },
    {
      "id": "l11-2",
      "arabic": "ط",
      "banglaPronunciation": "ত্বা চিহ্ন",
      "makhrajNoteBn": "থামা উত্তম।",
      "audioUrl": "https://audio.qurancdn.com/wbw/020_001_001.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: طه (20:1) — Quran.com (needs review)"
    },
    {
      "id": "l11-3",
      "arabic": "ج",
      "banglaPronunciation": "জীম চিহ্ন",
      "makhrajNoteBn": "থামা বা মিলিয়ে পড়া — দুটোই চলে।",
      "audioUrl": "https://audio.qurancdn.com/wbw/104_002_002.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: جَمَعَ (104:2) — Quran.com (needs review)"
    },
    {
      "id": "l11-4",
      "arabic": "صلى",
      "banglaPronunciation": "সল্লা চিহ্ন",
      "makhrajNoteBn": "মিলিয়ে পড়া উত্তম।",
      "audioUrl": "https://audio.qurancdn.com/wbw/096_010_003.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: صَلَّىٰٓ (96:10) — Quran.com (needs review)"
    },
    {
      "id": "l11-5",
      "arabic": "قلى",
      "banglaPronunciation": "ক্বল্লা চিহ্ন",
      "makhrajNoteBn": "থামা উত্তম।",
      "audioUrl": "https://audio.qurancdn.com/wbw/093_003_005.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: قَلَىٰ (93:3) — Quran.com (needs review)"
    },
    {
      "id": "l11-6",
      "arabic": "لا",
      "banglaPronunciation": "লা চিহ্ন",
      "makhrajNoteBn": "এখানে থামা যাবে না।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_002_003.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: لَا (2:2) — Quran.com"
    },
    {
      "id": "l11-7",
      "arabic": "۞",
      "banglaPronunciation": "রুকূ চিহ্ন",
      "makhrajNoteBn": "বিষয়/অংশ শেষের চিহ্ন।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_001_001.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: الٓمٓ (2:1) — Quran.com (needs review)"
    }
  ],
  "quiz": [
    {
      "id": "q11-1",
      "questionBn": "কোন চিহ্নে অবশ্যই থামতে হয়?",
      "options": [
        "لا",
        "م",
        "ج",
        "صلى"
      ],
      "correctIndex": 1
    },
    {
      "id": "q11-2",
      "questionBn": "لا চিহ্নের অর্থ কী?",
      "options": [
        "থামুন",
        "থামা যাবে না",
        "টেনে পড়ুন",
        "গুন্নাহ"
      ],
      "correctIndex": 1
    }
  ]
},
{
  "id": "lesson-12",
  "order": 12,
  "titleBn": "পাঠ ১২: নূন সাকিন ও তানবীনের নিয়ম",
  "type": "noon-sakin",
  "needsReview": true,
  "lines": [
    {
      "id": "l12-1",
      "arabic": "نْ + ء ه ع ح غ خ",
      "banglaPronunciation": "ইযহার",
      "makhrajNoteBn": "গলার ৬ হরফের আগে নূন স্পষ্ট পড়ুন।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_074_033.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/002_074_033.mp3", "https://audio.qurancdn.com/wbw/002_074_034.mp3"],
        "audioNoteBn": "নিয়মের উদাহরণ অডিও: مِنْ + خَشْيَةِ (2:74) — Quran.com (needs review)"
    },
    {
      "id": "l12-2",
      "arabic": "مِنْ هَادٍ",
      "banglaPronunciation": "মিন হাদিন",
      "makhrajNoteBn": "ইযহারের অনুশীলন উদাহরণ।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_074_033.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/002_074_033.mp3", "https://audio.qurancdn.com/wbw/007_186_005.mp3"],
        "audioNoteBn": "শব্দ ধরে ধরে কুরআনের অডিও: مِنْ + هَادِىَ (2:74, 7:186) — Quran.com"
    },
    {
      "id": "l12-3",
      "arabic": "نْ + ي ر م ل و ن",
      "banglaPronunciation": "ইদগাম",
      "makhrajNoteBn": "নূন পরের হরফে মিশিয়ে পড়ুন (কিছুতে গুন্নাহসহ)।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_008_003.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/002_008_003.mp3", "https://audio.qurancdn.com/wbw/002_008_004.mp3"],
        "audioNoteBn": "নিয়মের উদাহরণ অডিও: مَن + يَقُولُ (2:8, 2:8) — Quran.com (needs review)"
    },
    {
      "id": "l12-4",
      "arabic": "مَنْ يَقُولُ",
      "banglaPronunciation": "মাইঁ ইয়াকূলু",
      "makhrajNoteBn": "ইদগামের অনুশীলন উদাহরণ।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_008_003.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/002_008_003.mp3", "https://audio.qurancdn.com/wbw/002_008_004.mp3"],
        "audioNoteBn": "শব্দ ধরে ধরে কুরআনের অডিও: مَن + يَقُولُ (2:8, 2:8) — Quran.com"
    },
    {
      "id": "l12-5",
      "arabic": "نْ + ب",
      "banglaPronunciation": "ইকলাব",
      "makhrajNoteBn": "বা-এর আগে নূন মীমে বদলে গুন্নাহসহ পড়ুন।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_027_005.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/002_027_005.mp3", "https://audio.qurancdn.com/wbw/002_027_006.mp3"],
        "audioNoteBn": "নিয়মের উদাহরণ অডিও: مِن + بَعْدِ (2:27, 2:27) — Quran.com (needs review)"
    },
    {
      "id": "l12-6",
      "arabic": "مِنْ بَعْدِ",
      "banglaPronunciation": "মিম বা'দি",
      "makhrajNoteBn": "ইকলাবের অনুশীলন উদাহরণ।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_027_005.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/002_027_005.mp3", "https://audio.qurancdn.com/wbw/002_027_006.mp3"],
        "audioNoteBn": "শব্দ ধরে ধরে কুরআনের অডিও: مِن + بَعْدِ (2:27, 2:27) — Quran.com"
    },
    {
      "id": "l12-7",
      "arabic": "نْ + বাকি ১৫ হরফ",
      "banglaPronunciation": "ইখফা",
      "makhrajNoteBn": "নূন লুকিয়ে গুন্নাহসহ পড়ুন।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_025_025.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/002_025_025.mp3", "https://audio.qurancdn.com/wbw/002_025_026.mp3"],
        "audioNoteBn": "নিয়মের উদাহরণ অডিও: مِن + قَبْلُ (2:25, 2:25) — Quran.com (needs review)"
    },
    {
      "id": "l12-8",
      "arabic": "مِنْ قَبْلُ",
      "banglaPronunciation": "মিং ক্বাবলু",
      "makhrajNoteBn": "ইখফার অনুশীলন উদাহরণ।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_025_025.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/002_025_025.mp3", "https://audio.qurancdn.com/wbw/002_025_026.mp3"],
        "audioNoteBn": "শব্দ ধরে ধরে কুরআনের অডিও: مِن + قَبْلُ (2:25, 2:25) — Quran.com"
    }
  ],
  "quiz": [
    {
      "id": "q12-1",
      "questionBn": "বা-এর আগে নূন সাকিন হলে কোন নিয়ম?",
      "options": [
        "ইযহার",
        "ইকলাব",
        "ইখফা",
        "কলকলা"
      ],
      "correctIndex": 1
    },
    {
      "id": "q12-2",
      "questionBn": "গলার হরফের আগে নূন কীভাবে পড়তে হয়?",
      "options": [
        "লুকিয়ে",
        "মিশিয়ে",
        "স্পষ্ট (ইযহার)",
        "বাদ দিয়ে"
      ],
      "correctIndex": 2
    },
    {
      "id": "q12-3",
      "questionBn": "ইখফায় কী থাকে?",
      "options": [
        "গুন্নাহ",
        "কলকলা",
        "মাদ্দ",
        "থামা"
      ],
      "correctIndex": 0
    }
  ]
},
{
  "id": "lesson-13",
  "order": 13,
  "titleBn": "পাঠ ১৩: মীম সাকিনের নিয়ম",
  "type": "meem-sakin",
  "needsReview": true,
  "lines": [
    {
      "id": "l13-1",
      "arabic": "مْ + ب",
      "banglaPronunciation": "ইখফা শাফাবী",
      "makhrajNoteBn": "বা-এর আগে মীম লুকিয়ে গুন্নাহসহ।",
      "audioUrl": "https://audio.qurancdn.com/wbw/028_052_006.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/028_052_006.mp3", "https://audio.qurancdn.com/wbw/028_052_007.mp3"],
        "audioNoteBn": "নিয়মের উদাহরণ অডিও: هُم + بِهِ (28:52, 28:52) — Quran.com (needs review)"
    },
    {
      "id": "l13-2",
      "arabic": "هُمْ بِهِ",
      "banglaPronunciation": "হুম বিহী",
      "makhrajNoteBn": "অনুশীলন উদাহরণ।",
      "audioUrl": "https://audio.qurancdn.com/wbw/028_052_006.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/028_052_006.mp3", "https://audio.qurancdn.com/wbw/028_052_007.mp3"],
        "audioNoteBn": "শব্দ ধরে ধরে কুরআনের অডিও: هُم + بِهِ (28:52, 28:52) — Quran.com"
    },
    {
      "id": "l13-3",
      "arabic": "مْ + م",
      "banglaPronunciation": "ইদগাম মিছলাইন",
      "makhrajNoteBn": "মীমের আগে মীম মিশিয়ে গুন্নাহসহ।",
      "audioUrl": "https://audio.qurancdn.com/wbw/005_036_006.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/005_036_006.mp3", "https://audio.qurancdn.com/wbw/005_036_007.mp3"],
        "audioNoteBn": "নিয়মের উদাহরণ অডিও: لَهُم + مَّا (5:36, 5:36) — Quran.com (needs review)"
    },
    {
      "id": "l13-4",
      "arabic": "لَهُمْ مَا",
      "banglaPronunciation": "লাহুম মা",
      "makhrajNoteBn": "অনুশীলন উদাহরণ।",
      "audioUrl": "https://audio.qurancdn.com/wbw/005_036_006.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/005_036_006.mp3", "https://audio.qurancdn.com/wbw/005_036_007.mp3"],
        "audioNoteBn": "শব্দ ধরে ধরে কুরআনের অডিও: لَهُم + مَّا (5:36, 5:36) — Quran.com"
    },
    {
      "id": "l13-5",
      "arabic": "مْ + বাকি হরফ",
      "banglaPronunciation": "ইযহার শাফাবী",
      "makhrajNoteBn": "মীম স্পষ্ট পড়ুন, বিশেষ করে ওয়াও/ফা-এর আগে সতর্ক থাকুন।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_039_009.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/002_039_009.mp3", "https://audio.qurancdn.com/wbw/002_039_010.mp3"],
        "audioNoteBn": "নিয়মের উদাহরণ অডিও: هُمْ + فِيهَا (2:39, 2:39) — Quran.com (needs review)"
    },
    {
      "id": "l13-6",
      "arabic": "هُمْ فِيهَا",
      "banglaPronunciation": "হুম ফীহা",
      "makhrajNoteBn": "অনুশীলন উদাহরণ।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_039_009.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/002_039_009.mp3", "https://audio.qurancdn.com/wbw/002_039_010.mp3"],
        "audioNoteBn": "শব্দ ধরে ধরে কুরআনের অডিও: هُمْ + فِيهَا (2:39, 2:39) — Quran.com"
    }
  ],
  "quiz": [
    {
      "id": "q13-1",
      "questionBn": "মীম সাকিনের পর মীম এলে কোন নিয়ম?",
      "options": [
        "ইযহার",
        "ইদগাম মিছলাইন",
        "কলকলা",
        "ওয়াকফ"
      ],
      "correctIndex": 1
    },
    {
      "id": "q13-2",
      "questionBn": "বা-এর আগে মীম সাকিনে কী হয়?",
      "options": [
        "ইখফা শাফাবী",
        "ইযহার",
        "মাদ্দ",
        "থামা"
      ],
      "correctIndex": 0
    }
  ]
},
{
  "id": "lesson-14",
  "order": 14,
  "titleBn": "পাঠ ১৪: মাদের প্রকার",
  "type": "madd-types",
  "needsReview": true,
  "lines": [
    {
      "id": "l14-1",
      "arabic": "بَا",
      "banglaPronunciation": "মাদ্দে ত্ববীঈ",
      "makhrajNoteBn": "আলিফ/ওয়াও/ইয়া দিয়ে স্বাভাবিক টান (২ হরকত)।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_173_017.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: بَاغٍ (2:173) — Quran.com (needs review)"
    },
    {
      "id": "l14-2",
      "arabic": "جَآءَ",
      "banglaPronunciation": "মাদ্দে মুত্তাসিল",
      "makhrajNoteBn": "এক শব্দে মাদ্দের পর হামযা — বেশি টান।",
      "audioUrl": "https://audio.qurancdn.com/wbw/110_001_002.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: جَآءَ (110:1) — Quran.com"
    },
    {
      "id": "l14-3",
      "arabic": "فِيٓ أَنْفُسِكُمْ",
      "banglaPronunciation": "মাদ্দে মুনফাসিল",
      "makhrajNoteBn": "মাদ্দের পর পরের শব্দের শুরুতে হামযা।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_235_012.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/002_235_012.mp3", "https://audio.qurancdn.com/wbw/002_235_013.mp3"],
        "audioNoteBn": "শব্দ ধরে ধরে কুরআনের অডিও: فِىٓ + أَنفُسِكُمْ (2:235, 2:235) — Quran.com"
    },
    {
      "id": "l14-4",
      "arabic": "الضَّآلِّينَ",
      "banglaPronunciation": "মাদ্দে লাযিম",
      "makhrajNoteBn": "মাদ্দের পর তাশদীদ/সুকূন — সবচেয়ে লম্বা টান।",
      "audioUrl": "https://audio.qurancdn.com/wbw/001_007_009.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: ٱلضَّآلِّينَ (1:7) — Quran.com"
    },
    {
      "id": "l14-5",
      "arabic": "نَسْتَعِينُ",
      "banglaPronunciation": "মাদ্দে আরিয",
      "makhrajNoteBn": "থামার কারণে শেষে টান বাড়ে।",
      "audioUrl": "https://audio.qurancdn.com/wbw/001_005_004.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: نَسْتَعِينُ (1:5) — Quran.com"
    },
    {
      "id": "l14-6",
      "arabic": "لِين",
      "banglaPronunciation": "মাদ্দে লীন",
      "makhrajNoteBn": "যবরের পর ওয়াও/ইয়া সুকূনসহ থামলে টান।",
      "audioUrl": "https://audio.qurancdn.com/wbw/020_044_004.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: لَّيِّنًا (20:44) — Quran.com (needs review)"
    }
  ],
  "quiz": [
    {
      "id": "q14-1",
      "questionBn": "স্বাভাবিক মাদ্দ কত হরকত?",
      "options": [
        "১",
        "২",
        "৪",
        "৬"
      ],
      "correctIndex": 1
    },
    {
      "id": "q14-2",
      "questionBn": "মাদ্দে লাযিমে মাদ্দের পর কী থাকে?",
      "options": [
        "হামযা",
        "তাশদীদ/সুকূন",
        "তানবীন",
        "কিছু না"
      ],
      "correctIndex": 1
    }
  ]
},
{
  "id": "lesson-15",
  "order": 15,
  "titleBn": "পাঠ ১৫: রা-এর নিয়ম (তাফখীম ও তারকীক)",
  "type": "ra-rules",
  "needsReview": true,
  "lines": [
    {
      "id": "l15-1",
      "arabic": "رَ",
      "banglaPronunciation": "রা ভারী",
      "makhrajNoteBn": "রায় যবর/পেশ থাকলে ভারী (তাফখীম)।",
      "audioUrl": "https://audio.qurancdn.com/wbw/001_002_003.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: رَبِّ (1:2) — Quran.com (needs review)"
    },
    {
      "id": "l15-2",
      "arabic": "رُ",
      "banglaPronunciation": "রা ভারী",
      "makhrajNoteBn": "পেশ থাকলেও ভারী।",
      "audioUrl": "https://audio.qurancdn.com/wbw/003_183_019.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: رُسُلٌ (3:183) — Quran.com (needs review)"
    },
    {
      "id": "l15-3",
      "arabic": "رِ",
      "banglaPronunciation": "রা হালকা",
      "makhrajNoteBn": "রায় যের থাকলে হালকা (তারকীক)।",
      "audioUrl": "https://audio.qurancdn.com/wbw/003_117_009.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: رِيحٍ (3:117) — Quran.com (needs review)"
    },
    {
      "id": "l15-4",
      "arabic": "بِرِّ",
      "banglaPronunciation": "বিররি",
      "makhrajNoteBn": "যেরের কারণে হালকা — অনুশীলন।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_189_013.mp3",
        "audioNoteBn": "উদাহরণ শব্দে এই ধ্বনি শুনুন: ٱلْبِرُّ (2:189) — Quran.com (needs review)"
    },
    {
      "id": "l15-5",
      "arabic": "قُرْآن",
      "banglaPronunciation": "কুরআন",
      "makhrajNoteBn": "আগে পেশ থাকায় সাকিন রা ভারী — অনুশীলন শব্দ।",
      "audioUrl": "https://audio.qurancdn.com/wbw/085_021_003.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: قُرْءَانٌ (85:21) — Quran.com"
    },
    {
      "id": "l15-6",
      "arabic": "فِرْعَوْن",
      "banglaPronunciation": "ফিরআউন",
      "makhrajNoteBn": "আগে যের থাকায় সাকিন রা হালকা — অনুশীলন শব্দ।",
      "audioUrl": "https://audio.qurancdn.com/wbw/079_017_003.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: فِرْعَوْنَ (79:17) — Quran.com"
    }
  ],
  "quiz": [
    {
      "id": "q15-1",
      "questionBn": "রায় যের থাকলে রা কেমন হয়?",
      "options": [
        "ভারী",
        "হালকা",
        "গুন্নাহ",
        "কলকলা"
      ],
      "correctIndex": 1
    },
    {
      "id": "q15-2",
      "questionBn": "রায় যবর থাকলে?",
      "options": [
        "হালকা",
        "ভারী",
        "থামা",
        "মাদ্দ"
      ],
      "correctIndex": 1
    }
  ]
},
{
  "id": "lesson-16",
  "order": 16,
  "titleBn": "পাঠ ১৬: আল্লাহ শব্দের লাম",
  "type": "allah-lam",
  "needsReview": true,
  "lines": [
    {
      "id": "l16-1",
      "arabic": "اللَّه",
      "banglaPronunciation": "আল্লাহ (লাম ভারী)",
      "makhrajNoteBn": "আগে যবর/পেশ থাকলে লাম ভারী।",
      "audioUrl": "https://audio.qurancdn.com/wbw/001_001_002.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: ٱللَّهِ (1:1) — Quran.com"
    },
    {
      "id": "l16-2",
      "arabic": "بِاللَّه",
      "banglaPronunciation": "বিল্লাহ (লাম হালকা)",
      "makhrajNoteBn": "আগে যের থাকলে লাম হালকা।",
      "audioUrl": "https://audio.qurancdn.com/wbw/085_008_007.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: بِٱللَّهِ (85:8) — Quran.com"
    },
    {
      "id": "l16-3",
      "arabic": "لِلَّه",
      "banglaPronunciation": "লিল্লাহ (লাম হালকা)",
      "makhrajNoteBn": "আগে যের — হালকা পড়ুন।",
      "audioUrl": "https://audio.qurancdn.com/wbw/001_002_002.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: لِلَّهِ (1:2) — Quran.com"
    },
    {
      "id": "l16-4",
      "arabic": "نَصْرُ اللَّه",
      "banglaPronunciation": "নাসরুল্লাহ (লাম ভারী)",
      "makhrajNoteBn": "আগে পেশ — ভারী পড়ুন।",
      "audioUrl": "https://audio.qurancdn.com/wbw/002_214_025.mp3",
        "audioUrls": ["https://audio.qurancdn.com/wbw/002_214_025.mp3", "https://audio.qurancdn.com/wbw/002_214_026.mp3"],
        "audioNoteBn": "শব্দ ধরে ধরে কুরআনের অডিও: نَصْرُ + ٱللَّهِ (2:214, 2:214) — Quran.com"
    }
  ],
  "quiz": [
    {
      "id": "q16-1",
      "questionBn": "আগে যের থাকলে আল্লাহ শব্দের লাম?",
      "options": [
        "ভারী",
        "হালকা",
        "গুন্নাহ",
        "কলকলা"
      ],
      "correctIndex": 1
    },
    {
      "id": "q16-2",
      "questionBn": "আগে যবর/পেশ থাকলে লাম?",
      "options": [
        "হালকা",
        "ভারী",
        "বাদ",
        "থামা"
      ],
      "correctIndex": 1
    }
  ]
},
{
  "id": "lesson-17",
  "order": 17,
  "titleBn": "পাঠ ১৭: সূরা ফাতিহা অনুশীলন",
  "type": "practice",
  "needsReview": true,
  "lines": [
    {
      "id": "l17-1",
      "arabic": "الْحَمْدُ",
      "banglaPronunciation": "আলহামদু",
      "makhrajNoteBn": "অনুশীলন শব্দ — পূর্ণ সূরা আম্মা পারা/সম্পূর্ণ কুরআন অংশে অডিওসহ পড়ুন।",
      "audioUrl": "https://audio.qurancdn.com/wbw/001_002_001.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: ٱلْحَمْدُ (1:2) — Quran.com"
    },
    {
      "id": "l17-2",
      "arabic": "الرَّحْمٰن",
      "banglaPronunciation": "আররাহমান",
      "makhrajNoteBn": "তাশদীদ ও মাদ্দ খেয়াল করুন।",
      "audioUrl": "https://audio.qurancdn.com/wbw/001_001_003.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: ٱلرَّحْمَٰنِ (1:1) — Quran.com"
    },
    {
      "id": "l17-3",
      "arabic": "الرَّحِيم",
      "banglaPronunciation": "আররাহীম",
      "makhrajNoteBn": "থামলে মাদ্দে আরিয হবে।",
      "audioUrl": "https://audio.qurancdn.com/wbw/001_001_004.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: ٱلرَّحِيمِ (1:1) — Quran.com"
    },
    {
      "id": "l17-4",
      "arabic": "مَالِك",
      "banglaPronunciation": "মালিক",
      "makhrajNoteBn": "মাদ্দে ত্ববীঈ টানুন।",
      "audioUrl": "https://audio.qurancdn.com/wbw/001_004_001.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: مَٰلِكِ (1:4) — Quran.com"
    },
    {
      "id": "l17-5",
      "arabic": "نَعْبُدُ",
      "banglaPronunciation": "না'বুদু",
      "makhrajNoteBn": "আইন স্পষ্ট করুন।",
      "audioUrl": "https://audio.qurancdn.com/wbw/001_005_002.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: نَعْبُدُ (1:5) — Quran.com"
    },
    {
      "id": "l17-6",
      "arabic": "نَسْتَعِينُ",
      "banglaPronunciation": "নাস্তা'ঈন",
      "makhrajNoteBn": "থামলে শেষে টান বাড়বে।",
      "audioUrl": "https://audio.qurancdn.com/wbw/001_005_004.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: نَسْتَعِينُ (1:5) — Quran.com"
    },
    {
      "id": "l17-7",
      "arabic": "اهْدِنَا",
      "banglaPronunciation": "ইহদিনা",
      "makhrajNoteBn": "দাল স্পষ্ট করুন।",
      "audioUrl": "https://audio.qurancdn.com/wbw/001_006_001.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: ٱهْدِنَا (1:6) — Quran.com"
    },
    {
      "id": "l17-8",
      "arabic": "الصِّرَاط",
      "banglaPronunciation": "আসসিরাত্ব",
      "makhrajNoteBn": "সোয়াদ ও ত্বা ভারী করুন।",
      "audioUrl": "https://audio.qurancdn.com/wbw/001_006_002.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: ٱلصِّرَٰطَ (1:6) — Quran.com"
    },
    {
      "id": "l17-9",
      "arabic": "الْمُسْتَقِيم",
      "banglaPronunciation": "আলমুস্তাক্বীম",
      "makhrajNoteBn": "ক্বাফ ভারী, থামলে টান।",
      "audioUrl": "https://audio.qurancdn.com/wbw/001_006_003.mp3",
        "audioNoteBn": "কুরআনের শব্দের অডিও: ٱلْمُسْتَقِيمَ (1:6) — Quran.com"
    }
  ],
  "quiz": [
    {
      "id": "q17-1",
      "questionBn": "পূর্ণ সূরা ফাতিহা কোথায় অডিওসহ পড়বেন?",
      "options": [
        "কায়দা পাঠে",
        "আম্মা পারা/সম্পূর্ণ কুরআন অংশে",
        "কুইজে",
        "কোথাও না"
      ],
      "correctIndex": 1
    },
    {
      "id": "q17-2",
      "questionBn": "الرَّحِيم থামলে কোন মাদ্দ হয়?",
      "options": [
        "লাযিম",
        "আরিয",
        "লীন",
        "মুত্তাসিল"
      ],
      "correctIndex": 1
    }
  ]
}
];

export function getLessonById(id) {
  return qaidaLessons.find((l) => l.id === id) || null;
}

export function getNextLessonId(currentId) {
  const idx = qaidaLessons.findIndex((l) => l.id === currentId);
  if (idx === -1 || idx === qaidaLessons.length - 1) return null;
  return qaidaLessons[idx + 1].id;
}
