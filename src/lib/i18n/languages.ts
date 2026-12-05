// Registry of every UI language. `en` and `es` ship in the main bundle; the
// rest live in `./langs/<code>.ts` and are loaded on demand.
export interface LanguageInfo {
  /** BCP 47-style code, also the file name in ./langs (except en/es). */
  code: string;
  /** Native name shown in the language switcher. */
  label: string;
  /** English name, used in server-side AI prompts. */
  name: string;
  dir: "ltr" | "rtl";
  /** flatpickr l10n module name, when flatpickr ships one for this language. */
  flatpickr?: string;
}

const L = (code: string, label: string, name: string, flatpickr?: string, dir: "ltr" | "rtl" = "ltr"): LanguageInfo => ({
  code, label, name, dir, ...(flatpickr ? { flatpickr } : {}),
});

export const languages: LanguageInfo[] = [
  L("en", "English", "English"),
  L("es", "Español", "Spanish", "es"),
  L("zh", "简体中文", "Simplified Chinese", "zh"),
  L("hi", "हिन्दी", "Hindi", "hi"),
  L("fr", "Français", "French", "fr"),
  L("ar", "العربية", "Arabic", "ar", "rtl"),
  L("bn", "বাংলা", "Bengali", "bn"),
  L("pt", "Português (Brasil)", "Brazilian Portuguese", "pt"),
  L("ru", "Русский", "Russian", "ru"),
  L("ur", "اردو", "Urdu", undefined, "rtl"),
  L("id", "Bahasa Indonesia", "Indonesian", "id"),
  L("de", "Deutsch", "German", "de"),
  L("ja", "日本語", "Japanese", "ja"),
];

export const languageByCode: Record<string, LanguageInfo> = Object.fromEntries(languages.map((l) => [l.code, l]));

// Browser language tags that should map onto a differently-coded language.
const BROWSER_ALIASES: Record<string, string> = {
  "zh-tw": "zh", "zh-hk": "zh", "zh-mo": "zh", "zh-hant": "zh",
};

/** Map a navigator.language tag (e.g. "pt-BR", "zh-TW") to a supported code, or null. */
export function matchBrowserLanguage(tag: string): string | null {
  const lower = tag.toLowerCase();
  if (BROWSER_ALIASES[lower]) return BROWSER_ALIASES[lower];
  const base = lower.split("-")[0];
  const hit = languages.find((l) => l.code.toLowerCase() === base);
  return hit ? hit.code : null;
}
