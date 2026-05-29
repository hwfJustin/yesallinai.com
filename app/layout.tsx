import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getDictionary } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n-server";
import { getCurrentUser } from "@/lib/auth";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://yesallinai.com"),
  title: {
    default: "YesAllInAI - LLM rankings, benchmarks, and model intelligence",
    template: "%s | YesAllInAI"
  },
  description: "Compare leading AI models across benchmarks, pricing, speed, context, arenas, and real-world use cases.",
  openGraph: {
    title: "YesAllInAI",
    description: "Independent AI model rankings, benchmarks, news, and data APIs.",
    url: "https://yesallinai.com",
    siteName: "YesAllInAI",
    type: "website"
  }
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  const user = await getCurrentUser();

  return (
    <html lang={locale}>
      <body className={`${inter.className} min-h-screen bg-paper text-ink antialiased`}>
        <SiteHeader labels={t.nav} signedIn={Boolean(user)} />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
