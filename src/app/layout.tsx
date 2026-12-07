import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: {
    default: "Simon Chikaobi | Full-Stack Web Developer",
    template: "%s | Simon Chikaobi",
  },
  description:
    "Simon Chikaobi is a full-stack web developer building modern business websites and web applications, from customer-facing experiences to custom business tools.",
  applicationName: "Simon Chikaobi Portfolio",
  creator: "Simon Chikaobi",
  openGraph: {
    title: "Simon Chikaobi | Full-Stack Web Developer",
    description:
      "Modern business websites and web applications, thoughtfully designed and built.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
