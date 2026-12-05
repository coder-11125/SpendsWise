import { getLocale } from './i18n.svelte.js';
import { languageByCode } from './i18n/languages.js';
import type { CustomLocale } from 'flatpickr/dist/types/locale';
import type { FlatpickrFn } from 'flatpickr/dist/types/instance';

type FlatpickrFactory = Pick<FlatpickrFn, 'l10ns'>;
type ModuleLoader = (flatpickrCode: string) => Promise<unknown>;

/**
 * Resolve the flatpickr locale object for the active UI language.
 *
 * flatpickr's core bundle only ships English; every other locale lives in a
 * separate `flatpickr/dist/l10n/<code>.js` module, loaded lazily and cached.
 * Languages flatpickr has no module for (and load failures) fall back to the
 * English locale.
 */
export async function getFlatpickrLocale(
  fp: FlatpickrFactory,
  loadModule: ModuleLoader = loadFlatpickrModule
): Promise<CustomLocale | undefined> {
  const locale = getLocale();
  const code = languageByCode[locale]?.flatpickr;
  if (!code) return fp.l10ns.default;
  const cached = localeCache.get(code);
  if (cached) return cached;
  try {
    const found = pickLocale(await loadModule(code));
    if (found) {
      localeCache.set(code, found);
      return found;
    }
  } catch {
    // fall through to English
  }
  return fp.l10ns.default;
}

const localeCache = new Map<string, CustomLocale>();

function isLocale(v: unknown): v is CustomLocale {
  return !!v && typeof v === 'object' && 'months' in (v as object);
}

// Locale modules export a named locale object and a `default` map of them.
function pickLocale(mod: unknown): CustomLocale | undefined {
  const m = mod as Record<string, unknown> | undefined;
  if (!m) return undefined;
  const fromDefault = m.default && typeof m.default === 'object' ? Object.values(m.default as object).find(isLocale) : undefined;
  return fromDefault ?? Object.values(m).find(isLocale);
}

const flatpickrModules: Record<string, () => Promise<unknown>> = {
  es: () => import('flatpickr/dist/l10n/es.js'),
  zh: () => import('flatpickr/dist/l10n/zh.js'),
  'zh-tw': () => import('flatpickr/dist/l10n/zh-tw.js'),
  hi: () => import('flatpickr/dist/l10n/hi.js'),
  fr: () => import('flatpickr/dist/l10n/fr.js'),
  ar: () => import('flatpickr/dist/l10n/ar.js'),
  bn: () => import('flatpickr/dist/l10n/bn.js'),
  pt: () => import('flatpickr/dist/l10n/pt.js'),
  ru: () => import('flatpickr/dist/l10n/ru.js'),
  id: () => import('flatpickr/dist/l10n/id.js'),
  de: () => import('flatpickr/dist/l10n/de.js'),
  ja: () => import('flatpickr/dist/l10n/ja.js'),
  tr: () => import('flatpickr/dist/l10n/tr.js'),
  vn: () => import('flatpickr/dist/l10n/vn.js'),
  ko: () => import('flatpickr/dist/l10n/ko.js'),
  it: () => import('flatpickr/dist/l10n/it.js'),
  th: () => import('flatpickr/dist/l10n/th.js'),
  fa: () => import('flatpickr/dist/l10n/fa.js'),
  pl: () => import('flatpickr/dist/l10n/pl.js'),
  uk: () => import('flatpickr/dist/l10n/uk.js'),
  pa: () => import('flatpickr/dist/l10n/pa.js'),
  nl: () => import('flatpickr/dist/l10n/nl.js'),
  ro: () => import('flatpickr/dist/l10n/ro.js'),
  my: () => import('flatpickr/dist/l10n/my.js'),
  ms: () => import('flatpickr/dist/l10n/ms.js'),
  gr: () => import('flatpickr/dist/l10n/gr.js'),
  cs: () => import('flatpickr/dist/l10n/cs.js'),
  sv: () => import('flatpickr/dist/l10n/sv.js'),
  hu: () => import('flatpickr/dist/l10n/hu.js'),
  he: () => import('flatpickr/dist/l10n/he.js'),
  si: () => import('flatpickr/dist/l10n/si.js'),
  km: () => import('flatpickr/dist/l10n/km.js'),
  bg: () => import('flatpickr/dist/l10n/bg.js'),
  hr: () => import('flatpickr/dist/l10n/hr.js'),
  da: () => import('flatpickr/dist/l10n/da.js'),
  fi: () => import('flatpickr/dist/l10n/fi.js'),
};

function loadFlatpickrModule(code: string): Promise<unknown> {
  const load = flatpickrModules[code];
  return load ? load() : Promise.reject(new Error(`No flatpickr locale for ${code}`));
}

/** @internal Test hook: forget cached locales. */
export function _clearFlatpickrLocaleCache(): void {
  localeCache.clear();
}
