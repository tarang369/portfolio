import { Bricolage_Grotesque, Manrope } from "next/font/google";

import "./globals.css";

const displayFont = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata = {
  title: "Tarang Jain | Product Engineer",
  description:
    "A cinematic Next.js portfolio for a product engineer focused on business-first product execution, premium interfaces, and high-clarity delivery.",
};

export const viewport = {
  themeColor: "#081018",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
