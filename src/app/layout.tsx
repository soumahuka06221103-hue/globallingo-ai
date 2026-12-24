import type { Metadata } from "next";
import { AppPreferencesProvider } from "@/components/providers/AppPreferencesProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "GlobalLingo AI — 言葉・文化・スラングまで学ぶ多言語AIプラットフォーム",
  description:
    "世界中の言語を、意味だけでなく文化・習慣・ネットスラング・タブーや安全な言い換えまで学べる多言語対応AI語学学習プラットフォーム。",
  applicationName: "GlobalLingo AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" dir="ltr" data-theme="dark" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <AppPreferencesProvider>{children}</AppPreferencesProvider>
      </body>
    </html>
  );
}
