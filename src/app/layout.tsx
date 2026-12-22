import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CommandPaletteLoader } from "@/components/command/command-palette-loader";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SITE } from "@/lib/site";
import { THEME_COLOR, THEME_INIT_SCRIPT } from "@/lib/theme";
import { TickerTape } from "@/components/live/ticker-tape";
import { HotkeysProvider } from "@/providers/hotkeys-provider";
import { LiveProvider } from "@/providers/live-provider";
import { MotionProvider } from "@/providers/motion-provider";
import { QueryProvider } from "@/providers/query-provider";
import { StoreHydrator } from "@/providers/store-hydrator";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// Geist Sans for reading, Geist Mono for figures and labels. Which one each class uses is
// decided in globals.css (--font-sans, --font-mono). Both are variable fonts: every weight
// (the display headings use 450) from one file.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: ${SITE.tagline}`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name}: ${SITE.tagline}`,
    description: SITE.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLOR.light },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLOR.dark },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Light is the server-rendered default. The inline script below adds the
    // `dark` class for a saved dark preference before first paint, hence
    // suppressHydrationWarning.
    <html
      lang="en"
      // CSS makes in-page scrolling smooth; this tells Next to still jump to the top
      // instantly on route changes (Next 16 stopped doing that on its own).
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <noscript>
          <style>{`[data-count="idle"]{opacity:1}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-control focus:bg-btn-primary focus:px-3 focus:py-2 focus:text-body-md focus:text-btn-primary-text"
        >
          Skip to content
        </a>
        <MotionProvider>
          <QueryProvider>
            <TooltipProvider>
              <StoreHydrator />
              <CommandPaletteLoader />
              <HotkeysProvider />
              <LiveProvider />
              <Header />
              <TickerTape />
              <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
                {children}
              </main>
              <Footer />
            </TooltipProvider>
          </QueryProvider>
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
