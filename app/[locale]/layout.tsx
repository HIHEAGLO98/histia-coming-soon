import type { Metadata } from "next";
import { IntlayerServerProvider } from "next-intlayer/server";
import type { LocalesValues } from "intlayer";

export const metadata: Metadata = {
  title: "Stolos - En Construction",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <IntlayerServerProvider locale={locale as LocalesValues}>
      {children}
    </IntlayerServerProvider>
  );
}
