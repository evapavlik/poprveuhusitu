import type { Metadata } from "next";
import { Jost, Literata } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import NapisteMi from "@/components/NapisteMi";
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin", "latin-ext"],
});

const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
});

const title = "Poprvé u husitů – Církev československá husitská";
const description =
  "Církev československá husitská. Otevřená, moderní církev v tradici Jana Husa a české reformace.";

export const metadata: Metadata = {
  metadataBase: new URL("https://poprveuhusitu.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "cs_CZ",
    siteName: "Poprvé u husitů",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="cs"
      className={`${jost.variable} ${literata.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="antialiased overflow-x-hidden">
        {children}
        <NapisteMi />
        <Analytics />
      </body>
    </html>
  );
}
