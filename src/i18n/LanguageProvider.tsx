import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Dictionary, Lang, LANGS, dictionary } from "./dictionary";

const STORAGE_KEY = "preferred-lang";

const isLang = (value: string | null): value is Lang =>
  value !== null && (LANGS as readonly string[]).includes(value);

/**
 * Time zones are a geographic signal that costs nothing and asks for no
 * permission, unlike the Geolocation API. They only break the tie when the
 * browser's own language list says nothing useful.
 */
const ZONE_LANG: { prefix: string; lang: Lang }[] = [
  { prefix: "America/Sao_Paulo", lang: "pt" },
  { prefix: "America/Bahia", lang: "pt" },
  { prefix: "America/Fortaleza", lang: "pt" },
  { prefix: "America/Recife", lang: "pt" },
  { prefix: "America/Belem", lang: "pt" },
  { prefix: "America/Manaus", lang: "pt" },
  { prefix: "America/Cuiaba", lang: "pt" },
  { prefix: "America/Campo_Grande", lang: "pt" },
  { prefix: "America/Porto_Velho", lang: "pt" },
  { prefix: "America/Boa_Vista", lang: "pt" },
  { prefix: "America/Rio_Branco", lang: "pt" },
  { prefix: "America/Araguaina", lang: "pt" },
  { prefix: "America/Maceio", lang: "pt" },
  { prefix: "America/Noronha", lang: "pt" },
  { prefix: "America/Santarem", lang: "pt" },
  { prefix: "America/Eirunepe", lang: "pt" },
  { prefix: "Atlantic/Azores", lang: "pt" },
  { prefix: "Europe/Lisbon", lang: "pt" },
  { prefix: "Africa/Luanda", lang: "pt" },
  { prefix: "Africa/Maputo", lang: "pt" },
  { prefix: "Europe/Madrid", lang: "es" },
  { prefix: "Atlantic/Canary", lang: "es" },
  { prefix: "America/Mexico", lang: "es" },
  { prefix: "America/Argentina", lang: "es" },
  { prefix: "America/Bogota", lang: "es" },
  { prefix: "America/Lima", lang: "es" },
  { prefix: "America/Santiago", lang: "es" },
  { prefix: "America/Caracas", lang: "es" },
  { prefix: "America/Montevideo", lang: "es" },
  { prefix: "America/Asuncion", lang: "es" },
  { prefix: "America/La_Paz", lang: "es" },
  { prefix: "America/Guayaquil", lang: "es" },
  { prefix: "America/Guatemala", lang: "es" },
  { prefix: "America/Havana", lang: "es" },
  { prefix: "America/Santo_Domingo", lang: "es" },
  { prefix: "America/Panama", lang: "es" },
  { prefix: "America/Costa_Rica", lang: "es" },
  { prefix: "America/Tegucigalpa", lang: "es" },
  { prefix: "America/Managua", lang: "es" },
  { prefix: "America/El_Salvador", lang: "es" },
  { prefix: "America/San_Juan", lang: "es" },
];

function fromTimeZone(): Lang | null {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (!zone) return null;
    return ZONE_LANG.find((entry) => zone.startsWith(entry.prefix))?.lang ?? null;
  } catch {
    return null;
  }
}

export function detectLang(): Lang {
  if (typeof window === "undefined") return "en";

  const stored = window.localStorage?.getItem(STORAGE_KEY) ?? null;
  if (isLang(stored)) return stored;

  const tags = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];

  for (const tag of tags) {
    const base = tag.toLowerCase().split("-")[0];
    if (isLang(base)) return base;
  }

  return fromTimeZone() ?? "en";
}

interface LanguageValue {
  lang: Lang;
  t: Dictionary;
  setLang: (next: Lang) => void;
}

const LanguageContext = createContext<LanguageValue | null>(null);

export const LanguageProvider = ({ children }: PropsWithChildren) => {
  const [lang, setLangState] = useState<Lang>(() => detectLang());

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Private mode or blocked storage: the choice simply does not persist.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = dictionary[lang].htmlLang;
  }, [lang]);

  const value = useMemo(
    () => ({ lang, t: dictionary[lang] as Dictionary, setLang }),
    [lang, setLang]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
};

export const useI18n = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useI18n must be used within a LanguageProvider");
  }
  return context;
};
