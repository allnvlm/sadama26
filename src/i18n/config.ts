// Languages, page addresses per language, and small formatting helpers.
// To add a language: add it to `langs` and `langMeta`, add its addresses to paths.json,
// write src/i18n/<lang>.ts (same shape as en.ts), and add thin pages under src/pages/<lang>/.
import pathMap from './paths.json';

export const langs = ['en', 'fi'] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = 'en';

export const langMeta: Record<Lang, { htmlLang: string; ogLocale: string; switchLabel: string; numberLocale: string }> = {
  en: { htmlLang: 'en', ogLocale: 'en_GB', switchLabel: 'In English', numberLocale: 'en-GB' },
  fi: { htmlLang: 'fi', ogLocale: 'fi_FI', switchLabel: 'Suomeksi', numberLocale: 'fi-FI' },
};

export type PageKey = keyof typeof pathMap;
export const paths: Record<PageKey, Record<Lang, string>> = pathMap;

export const pathFor = (key: PageKey, lang: Lang) => paths[key][lang];

export interface Alternate { lang: Lang; path: string }
export const alternatesFor = (key: PageKey): Alternate[] => langs.map((lang) => ({ lang, path: paths[key][lang] }));

/** 5 → "5.0" in English, "5,0" in Finnish. */
export const num = (lang: Lang, n: number, digits = 1) =>
  new Intl.NumberFormat(langMeta[lang].numberLocale, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);
