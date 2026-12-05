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
