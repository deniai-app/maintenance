"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getCookie, setCookie } from "cookies-next";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

type LanguageSwitcherProps = {
  languages: { code: string; name: string }[];
};

export function LanguageSwitcher({ languages }: LanguageSwitcherProps) {
  const router = useRouter();
  const [locale, setLocale] = useState<string>("en");

  useEffect(() => {
    const init = async () => {
      const saved = await getCookie("NEXT_LOCALE");
      if (saved) {
        setLocale(saved);
        return;
      }

      const browserLocale = navigator.language.split("-")[0] || "en";
      setCookie("NEXT_LOCALE", browserLocale, { maxAge: COOKIE_MAX_AGE });
      setLocale(browserLocale);
    };
    init();
  }, []);

  const handleLanguageChange = (value: string) => {
    setCookie("NEXT_LOCALE", value, { maxAge: COOKIE_MAX_AGE });
    setLocale(value);
    router.refresh();
  };

  return (
    <Select value={locale} onValueChange={handleLanguageChange}>
      <SelectTrigger className="w-32">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {languages.map((lang) => (
          <SelectItem key={lang.code} value={lang.code}>
            {lang.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
