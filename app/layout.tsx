import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics";
import DocumentLanguage from "@/components/DocumentLanguage";
import { defaultOgImages, defaultTwitterMetadata } from "@/lib/seo";
import { t } from "@/lib/translations";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  display: "swap",
  variable: "--font-inter",
});

const enMeta = t("en");

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("rtt_theme");var isDark=t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",isDark);}catch(e){}})();`;

export const metadata: Metadata = {
  title: enMeta.siteTitle,
  description: enMeta.siteDescription,
  metadataBase: new URL("https://reactiontimetestonline.com"),
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: "Reaction Time Test Online",
    images: defaultOgImages(),
  },
  twitter: defaultTwitterMetadata(enMeta.siteTitle, enMeta.siteDescription),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        className={`${inter.className} font-sans bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 min-h-screen antialiased selection:bg-amber-400/25 selection:text-amber-950 dark:selection:text-amber-200`}
      >
        <DocumentLanguage />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
