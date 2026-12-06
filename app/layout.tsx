import type { Metadata, Viewport } from "next";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/hanken-grotesk";
import "./globals.css";
import { SITE } from "@/lib/site";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: { default: "NEXORA | Online Model United Nations", template: "%s | NEXORA" },
  description: SITE.description,
  keywords: ["NEXORA", "Model United Nations", "online MUN", "MUN India", "MUN organising team"],
  openGraph: { title: "NEXORA | Online Model United Nations", description: SITE.tagline + " Now recruiting our organising team.", siteName: "NEXORA", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image", title: "NEXORA | Online Model United Nations", description: SITE.tagline },
};
export const viewport: Viewport = { themeColor: "#060b1c", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <a href="#about" className="sr-only z-[200] rounded bg-gold px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
