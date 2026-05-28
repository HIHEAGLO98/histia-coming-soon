import type { Metadata } from "next";
import type { LocalesValues } from "intlayer";
import { ComingSoonPage } from "@/components/ComingSoonPage";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return {
    title:
      locale === "fr"
        ? "Stolos - Cette page arrive bientôt"
        : "Stolos - This page is coming soon",
    description:
      locale === "fr"
        ? "Page en construction - Stolos"
        : "Page under construction - Stolos",
  };
}

export default async function ComingSoon({ params }: PageProps) {
  const { locale } = await params;
  return <ComingSoonPage locale={locale as LocalesValues} />;
}
