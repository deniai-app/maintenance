import { routing } from "@/i18n/routing";
import { LanguageSwitcher } from "./language-switcher";

const languageNames: Record<string, string> = {
  en: "English",
  ja: "日本語",
};

const languages = routing.locales.map((code) => ({
  code,
  name: languageNames[code] ?? code,
}));

export function LanguageSwitcherBase() {
  return <LanguageSwitcher languages={languages} />;
}
