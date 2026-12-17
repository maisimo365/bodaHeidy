import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-serif",
});

const kunstlerScript = localFont({
  src: "./fonts/kunstler-script.ttf",
  display: "swap",
  variable: "--font-script",
});

export const metadata: Metadata = {
  title: "Heidy y Edwin",
  description: "Junto con sus familias, están cordialmente invitados a la boda de Heidy y Edwin",
  openGraph: {
    title: "Heidy y Edwin",
    description: "Junto con sus familias, están cordialmente invitados a la boda de Heidy y Edwin",
    locale: "es_ES",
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
      lang="es"
      className={`${inter.variable} ${cormorant.variable} ${kunstlerScript.variable}`}
    >
      <body className="min-h-screen bg-ivory font-sans text-navy antialiased">
        {children}
      </body>
    </html>
  );
}
