// Languages the weekly summaries and AI chat can respond in. Mirrors the
// client's registry (src/lib/i18n/languages.ts); `en` is the default.
export interface ServerLanguage {
  /** English name, used in AI prompts. */
  name: string;
  /** Intl locale used to format currency in the plain-numbers fallback. */
  intl: string;
  /** Plain-numbers fallback recap: `{total}`, `{count}`; `top` adds `{cat}`, `{amount}`. */
  main: string;
  top: string;
}

export const LANGUAGES: Record<string, ServerLanguage> = {
  en: { name: "English", intl: "en-US", main: "This week you spent {total} across {count} transaction(s)", top: ", with {cat} as your largest category at {amount}" },
  es: { name: "Spanish", intl: "es-ES", main: "Esta semana gastaste {total} en {count} transacción(es)", top: ", siendo {cat} tu categoría más grande con {amount}" },
  zh: { name: "Simplified Chinese", intl: "zh-CN", main: "本周你共花费 {total}，共 {count} 笔交易", top: "，其中 {cat} 是最大的类别，为 {amount}" },
  "zh-Hant": { name: "Traditional Chinese", intl: "zh-TW", main: "本週你共花費 {total}，共 {count} 筆交易", top: "，其中 {cat} 是最大的類別，為 {amount}" },
  hi: { name: "Hindi", intl: "hi-IN", main: "इस हफ़्ते आपने {count} लेन-देन में {total} खर्च किए", top: ", जिसमें {cat} सबसे बड़ी श्रेणी रही ({amount})" },
  fr: { name: "French", intl: "fr-FR", main: "Cette semaine, vous avez dépensé {total} sur {count} transaction(s)", top: ", {cat} étant votre plus grande catégorie avec {amount}" },
  ar: { name: "Arabic", intl: "ar", main: "أنفقت هذا الأسبوع {total} في {count} معاملة", top: "، وكانت {cat} أكبر فئة بمبلغ {amount}" },
  bn: { name: "Bengali", intl: "bn-BD", main: "এই সপ্তাহে আপনি {count}টি লেনদেনে {total} খরচ করেছেন", top: ", যার মধ্যে {cat} সবচেয়ে বড় বিভাগ ({amount})" },
  pt: { name: "Brazilian Portuguese", intl: "pt-BR", main: "Esta semana você gastou {total} em {count} transação(ões)", top: ", sendo {cat} sua maior categoria, com {amount}" },
  ru: { name: "Russian", intl: "ru-RU", main: "На этой неделе вы потратили {total} в {count} транзакциях", top: ", самая большая категория — {cat}: {amount}" },
  ur: { name: "Urdu", intl: "ur-PK", main: "اس ہفتے آپ نے {count} لین دین میں {total} خرچ کیے", top: "، جن میں {cat} سب سے بڑی زمرہ رہی ({amount})" },
  id: { name: "Indonesian", intl: "id-ID", main: "Minggu ini Anda menghabiskan {total} dalam {count} transaksi", top: ", dengan {cat} sebagai kategori terbesar sebesar {amount}" },
  de: { name: "German", intl: "de-DE", main: "Diese Woche haben Sie {total} in {count} Transaktion(en) ausgegeben", top: ", wobei {cat} mit {amount} Ihre größte Kategorie war" },
  ja: { name: "Japanese", intl: "ja-JP", main: "今週は {count} 件の取引で合計 {total} を支出しました", top: "。最も多いカテゴリは {cat}（{amount}）です" },
  pcm: { name: "Nigerian Pidgin", intl: "en-NG", main: "This week you don spend {total} for {count} transaction(s)", top: ", {cat} na your biggest category with {amount}" },
  mr: { name: "Marathi", intl: "mr-IN", main: "या आठवड्यात तुम्ही {count} व्यवहारांमध्ये {total} खर्च केले", top: ", त्यात {cat} ही सर्वात मोठी श्रेणी होती ({amount})" },
  te: { name: "Telugu", intl: "te-IN", main: "ఈ వారం మీరు {count} లావాదేవీల్లో {total} ఖర్చు చేశారు", top: ", వాటిలో {cat} అతిపెద్ద వర్గం ({amount})" },
  tr: { name: "Turkish", intl: "tr-TR", main: "Bu hafta {count} işlemde {total} harcadınız", top: ", en büyük kategori {amount} ile {cat} oldu" },
  ta: { name: "Tamil", intl: "ta-IN", main: "இந்த வாரம் நீங்கள் {count} பரிவர்த்தனைகளில் {total} செலவிட்டீர்கள்", top: ", அதில் {cat} மிகப் பெரிய வகை ({amount})" },
  vi: { name: "Vietnamese", intl: "vi-VN", main: "Tuần này bạn đã chi {total} qua {count} giao dịch", top: ", trong đó {cat} là danh mục lớn nhất với {amount}" },
  ko: { name: "Korean", intl: "ko-KR", main: "이번 주에는 {count}건의 거래로 {total}을(를) 지출했습니다", top: ". 가장 큰 카테고리는 {cat}({amount})입니다" },
  it: { name: "Italian", intl: "it-IT", main: "Questa settimana hai speso {total} in {count} transazione/i", top: ", con {cat} come categoria più grande a {amount}" },
  th: { name: "Thai", intl: "th-TH", main: "สัปดาห์นี้คุณใช้จ่าย {total} จาก {count} รายการ", top: " โดยหมวด {cat} ใช้มากที่สุดที่ {amount}" },
  gu: { name: "Gujarati", intl: "gu-IN", main: "આ અઠવાડિયે તમે {count} વ્યવહારોમાં {total} ખર્ચ્યા", top: ", જેમાં {cat} સૌથી મોટી શ્રેણી રહી ({amount})" },
  fa: { name: "Persian", intl: "fa-IR", main: "این هفته شما {total} را در {count} تراکنش خرج کردید", top: "، که {cat} بزرگ‌ترین دسته با {amount} بود" },
  pl: { name: "Polish", intl: "pl-PL", main: "W tym tygodniu wydano {total} w {count} transakcjach", top: ", a największą kategorią było {cat} ({amount})" },
  uk: { name: "Ukrainian", intl: "uk-UA", main: "Цього тижня ви витратили {total} у {count} транзакціях", top: ", найбільша категорія — {cat}: {amount}" },
  kn: { name: "Kannada", intl: "kn-IN", main: "ಈ ವಾರ ನೀವು {count} ವಹಿವಾಟುಗಳಲ್ಲಿ {total} ಖರ್ಚು ಮಾಡಿದ್ದೀರಿ", top: ", ಅದರಲ್ಲಿ {cat} ಅತಿ ದೊಡ್ಡ ವರ್ಗ ({amount})" },
  ml: { name: "Malayalam", intl: "ml-IN", main: "ഈ ആഴ്ച നിങ്ങൾ {count} ഇടപാടുകളിൽ {total} ചെലവഴിച്ചു", top: ", അതിൽ {cat} ആണ് ഏറ്റവും വലിയ വിഭാഗം ({amount})" },
  pa: { name: "Punjabi", intl: "pa-IN", main: "ਇਸ ਹਫ਼ਤੇ ਤੁਸੀਂ {count} ਲੈਣ-ਦੇਣ ਵਿੱਚ {total} ਖਰਚ ਕੀਤੇ", top: ", ਜਿਨ੍ਹਾਂ ਵਿੱਚ {cat} ਸਭ ਤੋਂ ਵੱਡੀ ਸ਼੍ਰੇਣੀ ਰਹੀ ({amount})" },
  sw: { name: "Swahili", intl: "sw-KE", main: "Wiki hii ulitumia {total} katika miamala {count}", top: ", ambapo {cat} ilikuwa kategoria kubwa zaidi kwa {amount}" },
  fil: { name: "Filipino", intl: "fil-PH", main: "Ngayong linggo, gumastos ka ng {total} sa {count} transaksyon", top: ", at ang {cat} ang pinakamalaking kategorya sa {amount}" },
  nl: { name: "Dutch", intl: "nl-NL", main: "Deze week gaf je {total} uit over {count} transactie(s)", top: ", met {cat} als grootste categorie van {amount}" },
  ro: { name: "Romanian", intl: "ro-RO", main: "Săptămâna aceasta ai cheltuit {total} în {count} tranzacție(ii)", top: ", {cat} fiind cea mai mare categorie, cu {amount}" },
  ha: { name: "Hausa", intl: "ha-NG", main: "A wannan mako kun kashe {total} a cikin mu'amaloli {count}", top: ", inda {cat} ta fi girma a rukuni da {amount}" },
  my: { name: "Burmese", intl: "my-MM", main: "ဤအပတ်တွင် သင်သည် ငွေလွှဲမှု {count} ခုဖြင့် {total} သုံးစွဲခဲ့သည်", top: "၊ အကြီးဆုံးအမျိုးအစားမှာ {cat} ({amount}) ဖြစ်သည်" },
  ms: { name: "Malay", intl: "ms-MY", main: "Minggu ini anda membelanjakan {total} dalam {count} transaksi", top: ", dengan {cat} sebagai kategori terbesar sebanyak {amount}" },
  el: { name: "Greek", intl: "el-GR", main: "Αυτή την εβδομάδα ξοδέψατε {total} σε {count} συναλλαγή(ές)", top: ", με μεγαλύτερη κατηγορία το {cat} ({amount})" },
  cs: { name: "Czech", intl: "cs-CZ", main: "Tento týden jste utratili {total} v {count} transakcích", top: ", největší kategorií byla {cat} ({amount})" },
  sv: { name: "Swedish", intl: "sv-SE", main: "Den här veckan spenderade du {total} på {count} transaktion(er)", top: ", där {cat} var din största kategori på {amount}" },
  hu: { name: "Hungarian", intl: "hu-HU", main: "Ezen a héten {total} összeget költöttél {count} tranzakcióban", top: ", a legnagyobb kategória a(z) {cat} volt: {amount}" },
  he: { name: "Hebrew", intl: "he-IL", main: "השבוע הוצאת {total} ב-{count} עסקאות", top: ", כאשר {cat} הייתה הקטגוריה הגדולה ביותר עם {amount}" },
  am: { name: "Amharic", intl: "am-ET", main: "በዚህ ሳምንት በ{count} ግብይቶች {total} አውጥተዋል", top: "፣ ትልቁ ምድብ {cat} ({amount}) ነበር" },
  ne: { name: "Nepali", intl: "ne-NP", main: "यस हप्ता तपाईंले {count} कारोबारमा {total} खर्च गर्नुभयो", top: ", जसमा {cat} सबैभन्दा ठूलो वर्ग ({amount}) रह्यो" },
  si: { name: "Sinhala", intl: "si-LK", main: "මේ සතියේ ඔබ ගනුදෙනු {count}කින් {total} වියදම් කළා", top: ", ඉන් {cat} විශාලතම ප්‍රවර්ගය ({amount}) විය" },
  km: { name: "Khmer", intl: "km-KH", main: "សប្តាហ៍នេះអ្នកបានចំណាយ {total} លើប្រតិបត្តិការ {count}", top: " ដោយ {cat} ជាប្រភេទធំបំផុតចំនួន {amount}" },
  bg: { name: "Bulgarian", intl: "bg-BG", main: "Тази седмица похарчихте {total} в {count} транзакции", top: ", като най-голямата категория беше {cat} ({amount})" },
  hr: { name: "Croatian", intl: "hr-HR", main: "Ovaj tjedan potrošili ste {total} u {count} transakcija", top: ", a najveća kategorija bila je {cat} ({amount})" },
  da: { name: "Danish", intl: "da-DK", main: "I denne uge brugte du {total} fordelt på {count} transaktion(er)", top: ", hvor {cat} var din største kategori på {amount}" },
  fi: { name: "Finnish", intl: "fi-FI", main: "Tällä viikolla käytit {total} yhteensä {count} tapahtumaan", top: ", ja suurin luokka oli {cat} ({amount})" },
};

/** Normalize a user-supplied language code to a supported one (default `en`). */
export function resolveLang(input: unknown): string {
  return typeof input === "string" && Object.prototype.hasOwnProperty.call(LANGUAGES, input) ? input : "en";
}

export function languageName(code: string): string {
  return LANGUAGES[code]?.name ?? "English";
}

export function fillTemplate(template: string, params: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (k in params ? String(params[k]) : m));
}
