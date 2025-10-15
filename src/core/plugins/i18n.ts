import { createI18n } from "vue-i18n";
import en from '@/locales/en.json';
import ptBr from '@/locales/pt_BR.json';

const messages = {
  en,
  ptBr
};

const camelCase = (str: string): string => {
  return str.toLowerCase().replace(/\W+(.)/g, (match, chr) => {
    return chr.toUpperCase();
  });
};

const userLang = camelCase(navigator.language);

const hasLang = (lang: string): boolean => {
  return Object.keys(messages).includes(lang);
};

const urlParams = new URLSearchParams(window.location.search);
const langParam = urlParams.get('lang');

const defaultLang = (): string => {
  if (langParam && hasLang(langParam)) {
    return (langParam as string);
  }

  if (localStorage.getItem("lang")) {
    return (localStorage.getItem("lang") as string);
  }

  if (hasLang(userLang)) {
    return userLang;
  }

  return "en";
};

const i18n = createI18n({
  legacy: false,
  locale: defaultLang(),
  globalInjection: true,
  messages,
});

export default i18n;
