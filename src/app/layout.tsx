import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CARTAVIVA",
  description: "Instagram text card generator",
  applicationName: "CARTAVIVA",
  // iOS 홈 화면 추가 시 standalone으로 열리도록
  appleWebApp: { capable: true, title: "CARTAVIVA", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e0b16",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  );
}
