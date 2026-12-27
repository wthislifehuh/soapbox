import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/site/ThemeProvider";
import { HOME_URL } from "@/lib/site";
import "./globals.css";

const bebasNeue = localFont({
  src: "../fonts/bebas-neue/bebas-neue-latin-400.woff2",
  weight: "400",
  variable: "--font-bebas-neue",
  display: "swap",
});
const cormorant = localFont({
  src: "../fonts/cormorant-garamond/cormorant-garamond-latin-var.woff2",
  weight: "400 600",
  variable: "--font-cormorant",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const ibmPlexMono = localFont({
  src: [
    { path: "../fonts/ibm-plex-mono/ibm-plex-mono-latin-400.woff2", weight: "400" },
    { path: "../fonts/ibm-plex-mono/ibm-plex-mono-latin-500.woff2", weight: "500" },
  ],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});
const dmSans = localFont({
  src: "../fonts/dm-sans/dm-sans-latin-var.woff2",
  weight: "400 700",
  variable: "--font-dm-sans",
  display: "swap",
});
const caveat = localFont({
  src: "../fonts/caveat/caveat-latin-var.woff2",
  weight: "400 700",
  variable: "--font-caveat",
  display: "swap",
  preload: false,
});

// Sets [data-theme] before first paint, so the page never flashes the wrong palette: a stored choice, else the OS.
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('joeee-theme');if(t!=='light'&&t!=='dark'){t=(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(HOME_URL),
  icons: {
    icon: [
      { url: "/soapbox/icons/cat-sleeping.ico", sizes: "48x48" },
      { url: "/soapbox/icons/cat-sleeping-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/soapbox/icons/cat-sleeping-apple.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bebasNeue.variable} ${cormorant.variable} ${ibmPlexMono.variable} ${dmSans.variable} ${caveat.variable}`}
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: a constant script, no user input */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
