// /src/app/[locale]/layout.tsx
import {NextIntlClientProvider} from "next-intl";
import {getMessages, setRequestLocale} from "next-intl/server";

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  // en Next 15, params es una Promise en dev
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;     // ← aquí el “await” que pedía
  setRequestLocale(locale);            // informa a next-intl del locale
  const messages = await getMessages(); // servidor: sin hooks, sin drama

  return <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>;
}
