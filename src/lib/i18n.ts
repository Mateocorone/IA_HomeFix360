export const locales = ["es","en","it","fr","de"] as const; export type Locale = typeof locales[number]; export const defaultLocale: Locale = "es";
