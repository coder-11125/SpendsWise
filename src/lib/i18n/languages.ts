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
  L("pcm", "Naijá (Pidgin)", "Nigerian Pidgin"),
  L("mr", "मराठी", "Marathi"),
  L("te", "తెలుగు", "Telugu"),
  L("tr", "Türkçe", "Turkish", "tr"),
  L("ta", "தமிழ்", "Tamil"),
  L("zh-Hant", "繁體中文", "Traditional Chinese", "zh-tw"),
  L("vi", "Tiếng Việt", "Vietnamese", "vn"),
  L("ko", "한국어", "Korean", "ko"),
  L("it", "Italiano", "Italian", "it"),
  L("th", "ไทย", "Thai", "th"),
  L("gu", "ગુજરાતી", "Gujarati"),
  L("fa", "فارسی", "Persian", "fa", "rtl"),
  L("pl", "Polski", "Polish", "pl"),
  L("uk", "Українська", "Ukrainian", "uk"),
  L("kn", "ಕನ್ನಡ", "Kannada"),
  L("ml", "മലയാളം", "Malayalam"),
  L("pa", "ਪੰਜਾਬੀ", "Punjabi", "pa"),
  L("sw", "Kiswahili", "Swahili"),
  L("fil", "Filipino", "Filipino"),
  L("nl", "Nederlands", "Dutch", "nl"),
  L("ro", "Română", "Romanian", "ro"),
  L("ha", "Hausa", "Hausa"),
  L("my", "မြန်မာ", "Burmese", "my"),
  L("ms", "Bahasa Melayu", "Malay", "ms"),
  L("el", "Ελληνικά", "Greek", "gr"),
  L("cs", "Čeština", "Czech", "cs"),
  L("sv", "Svenska", "Swedish", "sv"),
  L("hu", "Magyar", "Hungarian", "hu"),
  L("he", "עברית", "Hebrew", "he", "rtl"),
  L("am", "አማርኛ", "Amharic"),
  L("ne", "नेपाली", "Nepali"),
  L("si", "සිංහල", "Sinhala", "si"),
  L("km", "ខ្មែរ", "Khmer", "km"),
  L("bg", "Български", "Bulgarian", "bg"),
  L("hr", "Hrvatski", "Croatian", "hr"),
  L("da", "Dansk", "Danish", "da"),
  L("fi", "Suomi", "Finnish", "fi"),
];

export const languageByCode: Record<string, LanguageInfo> = Object.fromEntries(languages.map((l) => [l.code, l]));

// Browser language tags that should map onto a differently-coded language.
const BROWSER_ALIASES: Record<string, string> = {
  "zh-tw": "zh-Hant", "zh-hk": "zh-Hant", "zh-mo": "zh-Hant", "zh-hant": "zh-Hant",
  tl: "fil", iw: "he", nb: "da", nn: "da", no: "da", sr: "hr", bs: "hr",
};

/** Map a navigator.language tag (e.g. "pt-BR", "zh-TW") to a supported code, or null. */
export function matchBrowserLanguage(tag: string): string | null {
  const lower = tag.toLowerCase();
  if (BROWSER_ALIASES[lower]) return BROWSER_ALIASES[lower];
  const base = lower.split("-")[0];
  if (BROWSER_ALIASES[base] && base !== "zh") return BROWSER_ALIASES[base];
  const hit = languages.find((l) => l.code.toLowerCase() === base);
  return hit ? hit.code : null;
}
