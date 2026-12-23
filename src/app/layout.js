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
    "Tarang Jain is a Mumbai-based product engineer building configurable SaaS workflows, dashboards and mobile apps with React, Next.js and TypeScript.",
};

export const viewport = {
  themeColor: "#030303",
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
