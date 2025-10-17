import { getRequestConfig } from "next-intl/server";
import { locales, defaultLocale } from "@/lib/i18n";

export default getRequestConfig(async ({ locale }) => {
  const l =
    (typeof locale === "string" && (locales as readonly string[]).includes(locale))
      ? locale
      : defaultLocale;

  const messages = (await import(`../messages/${l}.json`)).default;

  // >>> clave del error: devolver también 'locale'
  return { locale: l, messages };
});
