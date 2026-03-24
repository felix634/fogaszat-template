import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DentArt Fogászat | Prémium Fogászati Kezelések Budapest",
  description:
    "Modern fogászati rendelő Budapesten. Esztétikai fogászat, implantátum, fogfehérítés, láthatatlan fogszabályozás. Tapasztalt fogorvosok, legújabb technológia.",
  keywords:
    "fogászat, fogorvos, Budapest, implantátum, fogfehérítés, esztétikai fogászat, fogszabályozás",
  openGraph: {
    title: "DentArt Fogászat | Prémium Fogászati Kezelések",
    description:
      "Modern fogászati rendelő Budapesten. Tapasztalt fogorvosok, legújabb technológia.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
