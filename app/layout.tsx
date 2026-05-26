import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "周报生成器 - 打工人的 AI 神器",
  description: "30秒搞定周报日报，支持多种模板风格和语气调节，一键复制到飞书钉钉",
  openGraph: {
    title: "AI 周报生成器 - 打工人的周报神器",
    description: "30秒搞定周报日报，4种模板风格 · 3种语气 · 一键复制",
    images: ["/og-image.svg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}<Analytics /></body>
    </html>
  );
}
