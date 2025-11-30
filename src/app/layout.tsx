import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/language-context";
import { defaultLanguage, directions, translations } from "@/lib/i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const defaultTranslation = translations[defaultLanguage];

export const metadata: Metadata = {
  title: defaultTranslation.hero.title,
  description: defaultTranslation.hero.subtitle,
  metadataBase: new URL("https://agentic-b945329f.vercel.app"),
  openGraph: {
    title: defaultTranslation.hero.title,
    description: defaultTranslation.hero.subtitle,
    url: "https://agentic-b945329f.vercel.app",
    siteName: "Oceanic Industries",
    locale: defaultLanguage,
    type: "website",
  },
  alternates: {
    canonical: "https://agentic-b945329f.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={defaultLanguage} dir={directions[defaultLanguage]}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${plexArabic.variable} bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100`}
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
