import { Bebas_Neue, Manrope } from "next/font/google";

import "./globals.css";

const displayFont = Bebas_Neue({
  weight: "400",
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
      <head>
        {/* Decide before first paint. Never hide the page if JS or storage is unavailable. */}
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            if (!location.hash && !sessionStorage.getItem('tj:intro') &&
                !matchMedia('(prefers-reduced-motion: reduce)').matches) {
              document.documentElement.dataset.intro = 'loading';
              setTimeout(() => delete document.documentElement.dataset.intro, 7000);
            }
          } catch {}
        ` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
