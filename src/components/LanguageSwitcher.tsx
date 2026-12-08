import { LANGS, LANG_LABELS } from "../i18n/dictionary";
import { useI18n } from "../i18n/LanguageProvider";
import "./styles/LanguageSwitcher.css";

const LanguageSwitcher = () => {
  const { lang, setLang } = useI18n();

  return (
    <div className="lang-switch" role="group" aria-label="Language">
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={code === lang}
          className={`lang-switch-btn${code === lang ? " is-active" : ""}`}
          data-cursor="disable"
          onClick={() => setLang(code)}
        >
          {LANG_LABELS[code]}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
