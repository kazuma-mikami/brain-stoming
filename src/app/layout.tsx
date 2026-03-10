import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "三部屋ブレインストーミング",
  description: "ディズニーの三部屋クリエイティブ戦略を使ったAIブレインストーミングアプリ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
