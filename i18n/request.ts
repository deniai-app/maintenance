import { getRequestConfig } from "next-intl/server";
import { cookies, headers } from "next/headers";
import { routing } from "./routing";

const { locales, defaultLocale } = routing;

function isValidLocale(value: string): value is (typeof locales)[number] {
  return (locales as readonly string[]).includes(value);
}

export default getRequestConfig(async () => {
  const cookieLocale = (await cookies()).get("NEXT_LOCALE")?.value;
  if (cookieLocale && isValidLocale(cookieLocale)) {
    return {
      locale: cookieLocale,
      messages: (await import(`@/messages/${cookieLocale}.json`)).default,
    };
  }

  const browserLang = (await headers())
    .get("accept-language")
    ?.split(",")[0]
    ?.split("-")[0];

  const locale =
    browserLang && isValidLocale(browserLang) ? browserLang : defaultLocale;

  return {
    locale,
    messages: (await import(`@/messages/${locale}.json`)).default,
  };
});
