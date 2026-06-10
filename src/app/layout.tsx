import type { Metadata } from "next";
import { Varela_Round } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { defaultLocale, dirForLocale, isLocale, type Locale } from "@/i18n/dictionaries";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Playful rounded font with native Hebrew + Latin support.
const varela = Varela_Round({
  weight: "400",
  subsets: ["hebrew", "latin"],
  variable: "--font-varela",
  display: "swap",
});

export const metadata: Metadata = {
  title: 'גמ"ח צעצועים',
  description: 'ניהול גמ"ח צעצועים — קטלוג, מלאי וניהול',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Next.js 16: cookies() is async and must be awaited.
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get("locale")?.value;
  const locale: Locale = isLocale(cookieLocale) ? cookieLocale : defaultLocale;

  return (
    <html
      lang={locale}
      dir={dirForLocale(locale)}
      className={`${varela.variable} h-full`}
    >
      <body className="flex min-h-full flex-col antialiased">
        <LanguageProvider locale={locale}>
          <Header />
          <main className="flex flex-1 flex-col">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
