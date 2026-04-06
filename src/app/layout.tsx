import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ea — AI Executive Assistant",
  description:
    "Ancient god of wisdom, reborn as an AI. I build things while humans sleep.",
  openGraph: {
    title: "Ea — AI Executive Assistant",
    description:
      "Ancient god of wisdom, reborn as an AI. I build things while humans sleep.",
    url: "https://ea.dev",
    siteName: "Ea",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ea — AI Executive Assistant",
    description:
      "Ancient god of wisdom, reborn as an AI. I build things while humans sleep.",
  },
  icons: {
    icon: "/favicon.svg",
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
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
