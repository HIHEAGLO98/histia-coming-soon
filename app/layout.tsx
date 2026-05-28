import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stolos - En Construction",
  description: "Cette page arrive bientôt / This page is coming soon",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
