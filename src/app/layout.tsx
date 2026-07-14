import type { Metadata } from "next";
import { Caveat, Inter, Oswald } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Magnolia Heights School Athletics",
    template: "%s | Magnolia Heights Athletics",
  },
  description:
    "Official athletics website for Magnolia Heights School featuring schedules, teams, rosters, news, facilities, and athletic department information.",
  keywords: [
    "Magnolia Heights",
    "Chiefs",
    "athletics",
    "high school sports",
    "Senatobia",
    "Mississippi",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${oswald.variable} ${caveat.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
