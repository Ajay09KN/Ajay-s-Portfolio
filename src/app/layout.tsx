import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { AppShell } from "@/components/providers/AppShell";
import { AssetsProvider } from "@/components/providers/AssetsProvider";
import { ThemeProvider, themeInitScript } from "@/components/providers/ThemeProvider";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/site";
import { resolveAssets } from "@/lib/assets";
import "./globals.css";

/* Self-hosted (open-licensed) fonts: no render-blocking third-party requests. */
const anton = localFont({ src: "../fonts/Anton-400.woff2", weight: "400", variable: "--font-anton", display: "swap" });
const bangers = localFont({ src: "../fonts/Bangers-400.woff2", weight: "400", variable: "--font-bangers", display: "swap" });
const barlow = localFont({
  src: [
    { path: "../fonts/Barlow-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Barlow-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/Barlow-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/Barlow-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-barlow",
  display: "swap",
});
const jetbrains = localFont({ src: "../fonts/JetBrainsMono-500.woff2", weight: "500", variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: profile.name }],
  creator: profile.name,
  keywords: [
    "Ajay Kumar Naroliya",
    "AJAYVERSE",
    "developer portfolio",
    "full stack developer",
    "Computer Science Engineering",
    "SVVV Indore",
    "AI",
    "machine learning",
    "React",
    "Next.js",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    locale: "en_IN",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "AJAYVERSE — the Spider-Man developer universe of Ajay Kumar Naroliya" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/images/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  // Runs on the server (at build time): checks which art files exist in /public.
  const assets = resolveAssets();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteConfig.url,
    jobTitle: "Computer Science Engineering Student",
    alumniOf: { "@type": "CollegeOrUniversity", name: profile.education.university },
    knowsAbout: profile.interests,
    sameAs: [profile.socials.github, profile.socials.linkedin].filter(Boolean),
  };

  return (
    // suppressHydrationWarning: the inline script below sets the theme class before React hydrates.
    <html lang="en" className={`${anton.variable} ${bangers.variable} ${barlow.variable} ${jetbrains.variable} dark`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <noscript>
          <style>{`.hide-until-ready{opacity:1!important}#preloader{display:none!important}html.is-loading,html.is-loading body{overflow:auto!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[200] rounded bg-spider-red px-4 py-2 font-display uppercase tracking-wider text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <ThemeProvider>
          <AssetsProvider assets={assets}>
            <AppShell>{children}</AppShell>
          </AssetsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
