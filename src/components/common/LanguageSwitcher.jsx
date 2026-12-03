
import { useTranslation } from "react-i18next";
import { FiGlobe } from "react-icons/fi";

const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "ta", label: "தமிழ்" },
  { code: "ml", label: "മലയാളം" }
];

function LanguageSwitcher() {
  const { i18n, t } = useTranslation();

  const currentLanguage = (
    i18n.resolvedLanguage ||
    i18n.language ||
    "en"
  ).split("-")[0];

  const handleLanguageChange = (event) => {
    i18n.changeLanguage(event.target.value);
  };

  return (
    <div
      className="flex w-full sm:w-auto items-center gap-2 rounded-md border px-2.5 py-2"
      style={{
        backgroundColor: "var(--bg-card)",
        borderColor: "var(--border-color)"
      }}
    >
      <FiGlobe
        size={16}
        className="shrink-0"
        style={{ color: "var(--accent-color)" }}
      />

      <select
        value={currentLanguage}
        onChange={handleLanguageChange}
        aria-label={t("header.selectLanguage")}
        className="w-full sm:w-[105px] min-w-0 cursor-pointer bg-transparent text-sm font-semibold outline-none"
        style={{ color: "var(--text-primary)" }}
      >
        {languages.map((language) => (
          <option
            key={language.code}
            value={language.code}
            style={{
              backgroundColor: "var(--bg-card)",
              color: "var(--text-primary)"
            }}
          >
            {language.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default LanguageSwitcher;