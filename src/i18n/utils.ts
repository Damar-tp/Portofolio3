import { ui, defaultLang, type Lang } from './ui';

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Builds the equivalent path for another locale, e.g. "/rooms" + "id" -> "/id/rooms" */
export function useTranslatedPath(lang: Lang) {
  return function translatePath(path: string, targetLang: Lang = lang) {
    const cleanPath = path === '/' ? '' : path;
    if (targetLang === defaultLang) return cleanPath === '' ? '/' : cleanPath;
    return cleanPath === '' ? `/${targetLang}/` : `/${targetLang}${cleanPath}`;
  };
}
