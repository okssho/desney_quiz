import type { Metadata, Viewport } from "next";
import "./globals.css";
import StarryBackground from "@/components/StarryBackground";

export const metadata: Metadata = {
  title: "ディズニーキャラクタークイズ ✨",
  description: "しょうくんモード（かんたん4択）と はなちゃんモード（激ムズ記述式）で遊べるキャラクタークイズ",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1e2a8a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="font-sans antialiased">
        <StarryBackground />
        <main className="relative z-10 mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 py-6 sm:py-10">
          {children}
        </main>
      </body>
    </html>
  );
}
