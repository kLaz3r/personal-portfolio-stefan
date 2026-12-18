import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ScrollProgressBar from "../components/ScrollProgressBar";
import { ThemeProvider } from "../contexts/ThemeContext";
import { SITE_URL, profile } from "../data/profile";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat-next",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#141414" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Stefan Nasturas — Full-Stack Developer",
    template: "%s | Stefan Nasturas",
  },
  description:
    "Portfolio of Stefan Nasturas, a full-stack developer building web applications with Next.js, TypeScript, PostgreSQL, and modern cloud tooling.",
  keywords: [
    "Stefan Nasturas",
    "full-stack developer",
    "software engineer",
    "React",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Drizzle ORM",
    "Node.js",
    "portfolio",
    "Romania",
  ],
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Stefan Nasturas",
    title: "Stefan Nasturas — Full-Stack Developer",
    description:
      "Full-stack developer building web applications with Next.js, TypeScript, PostgreSQL, and modern cloud tooling.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Stefan Nasturas — Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stefan Nasturas — Full-Stack Developer",
    description:
      "Full-stack developer building web applications with Next.js, TypeScript, PostgreSQL, and modern cloud tooling.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="apple-mobile-web-app-title" content="Stefan Nasturas" />
        <Script id="theme-initializer" strategy="beforeInteractive">
          {`
            (function() {
              try {
                var stored = window.localStorage.getItem('theme');
                var mql = window.matchMedia('(prefers-color-scheme: dark)');
                var theme = stored === 'light' || stored === 'dark'
                  ? stored
                  : (mql.matches ? 'dark' : 'light');
                var root = document.documentElement;
                root.classList.remove('light', 'dark');
                root.classList.add(theme);
                root.style.colorScheme = theme;
              } catch (error) {
                document.documentElement.classList.add('light');
              }
            })();
          `}
        </Script>
        {/* Matomo analytics (existing site tracking) */}
        <Script id="matomo-tracking" strategy="afterInteractive">
          {`
             var _paq = window._paq = window._paq || [];
  _paq.push(['trackPageView']);
  _paq.push(['enableLinkTracking']);
  (function() {
    var u="//matomo.stefann.duckdns.org/";
    _paq.push(['setTrackerUrl', u+'matomo.php']);
    _paq.push(['setSiteId', '1']);
    var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
    g.async=true; g.src=u+'matomo.js'; s.parentNode.insertBefore(g,s);
  })();
          `}
        </Script>
        <noscript>
          <p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              referrerPolicy="no-referrer-when-downgrade"
              src="//matomo.stefann.duckdns.org/matomo.php?idsite=1&rec=1"
              style={{ border: 0 }}
              alt=""
            />
          </p>
        </noscript>
        {/* End Matomo */}
      </head>
      <body className={`${montserrat.variable} font-sans antialiased`}>
        <a
          href="#main-content"
          className="no-print sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-primary focus:px-4 focus:py-2 focus:font-montserrat focus:text-sm focus:font-bold focus:text-[#141414]"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <ScrollProgressBar />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
