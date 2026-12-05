import { en } from "./i18n/en.js";
import { es, serverErrors as esServerErrors } from "./i18n/es.js";
import type { Dict, Message } from "./i18n/types.js";
import { languages, languageByCode, matchBrowserLanguage } from "./i18n/languages.js";

export type Locale = string;

export interface LocaleOption {
  code: Locale;
  /** Native name shown in the language switcher. */
  label: string;
}

// English and Spanish are bundled; every other language is loaded on demand.
export const dictionaries: Record<Locale, Dict> = { en, es };
const lazyLoaders = import.meta.glob<{ dict: Dict; serverErrors?: Record<string, string> }>("./i18n/langs/*.ts");

// Only languages that actually have a dictionary are offered in the switcher.
export const locales: LocaleOption[] = languages
  .filter(({ code }) => dictionaries[code] || lazyLoaders[`./i18n/langs/${code}.ts`])
  .map(({ code, label }) => ({ code, label }));

const STORAGE_KEY = "sw_locale";

function detectLocale(): Locale {
  if (typeof localStorage !== "undefined") {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && languageByCode[stored]) return stored;
  }
  if (typeof navigator !== "undefined") {
    for (const tag of [navigator.language, ...(navigator.languages ?? [])]) {
      const match = tag ? matchBrowserLanguage(tag) : null;
      if (match) return match;
    }
  }
  return "en";
}

const initialLocale = detectLocale();
let locale = $state<Locale>(dictionaries[initialLocale] ? initialLocale : "en");
let requestedLocale: Locale = locale;

function applyDocumentLang(l: Locale) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = l;
  document.documentElement.dir = languageByCode[l]?.dir ?? "ltr";
}
applyDocumentLang(locale);

export function getLocale(): Locale {
  return locale;
}

async function loadDictionary(code: Locale): Promise<boolean> {
  if (dictionaries[code]) return true;
  const loader = lazyLoaders[`./i18n/langs/${code}.ts`];
  if (!loader) return false;
  try {
    const mod = await loader();
    dictionaries[code] = mod.dict;
    if (mod.serverErrors) serverErrorMaps[code] = mod.serverErrors;
    return true;
  } catch (e) {
    console.warn(`Could not load language "${code}":`, e);
    return false;
  }
}

function applyLocale(next: Locale) {
  locale = next;
  if (typeof localStorage !== "undefined") localStorage.setItem(STORAGE_KEY, next);
  applyDocumentLang(next);
}

/**
 * Switch the UI language. Bundled languages switch synchronously; others load
 * their dictionary first (the promise resolves once the switch has happened).
 */
export function setLocale(next: Locale): Promise<void> {
  requestedLocale = next;
  if (dictionaries[next]) {
    applyLocale(next);
    return Promise.resolve();
  }
  return loadDictionary(next).then((ok) => {
    if (ok && requestedLocale === next) applyLocale(next);
  });
}

if (!dictionaries[initialLocale]) void setLocale(initialLocale);

/** Human-readable English language name for a locale code (server prompt use). */
export function localeName(l: Locale): string {
  return languageByCode[l]?.name ?? "English";
}

function interpolate(template: string, params?: Record<string, string | number>): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in params ? String(params[name]) : match
  );
}

function resolveMessage(key: string): Message {
  const dict = dictionaries[locale] ?? en;
  return dict[key] ?? en[key] ?? key;
}

/**
 * Translate a key for the active locale.
 *
 * - Interpolation: `t("welcome", { name: "Ana" })` for `"Welcome {name}"`.
 * - Pluralization: messages stored as `{ one, other }` pick `one` when
 *   `params.count === 1`, `other` otherwise.
 *
 * Reads the reactive `locale` state, so calling it inside a Svelte template,
 * `$derived`, or `$effect` re-runs automatically when the language changes.
 */
export function t(key: string, params?: Record<string, string | number>): string {
  const message = resolveMessage(key);
  if (typeof message === "string") return interpolate(message, params);
  const count = params && params.count !== undefined ? Number(params.count) : 1;
  return interpolate(count === 1 ? message.one : message.other, params);
}

/** Format a number with the active locale's digit grouping and separators. */
export function formatNumber(value: number, decimals = 2): string {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

// Server-originated error messages are English; map them to the active UI
// language before display. Missing entries fall back to the original text.
const serverErrorMaps: Record<Locale, Record<string, string>> = {
  es: esServerErrors,
};

/** Localize a server error message for the active locale, if known. */
export function localizeServerError(message: string): string {
  return serverErrorMaps[locale]?.[message] ?? message;
}
