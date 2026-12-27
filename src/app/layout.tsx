import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { IBM_Plex_Mono } from "next/font/google";
import { MotionProvider } from "@/components/layout/MotionProvider";
import "./globals.css";

// User-supplied botanical fonts from public/fonts/
const rallomy = localFont({
  src: "../../public/fonts/rallomy/Rallomy-Regular.ttf",
  variable: "--font-rallomy",
  display: "swap",
  weight: "400",
});

const mobalys = localFont({
  src: "../../public/fonts/mobalys/Mobalys-Regular.ttf",
  variable: "--font-mobalys",
  display: "swap",
  weight: "400",
});

const munday = localFont({
  src: "../../public/fonts/the-munday-free-version/Themundayfreeversion-Regular.ttf",
  variable: "--font-munday",
  display: "swap",
  weight: "400",
});

// Technical monospace strictly for chemical formulas, SI units, and data tables
const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mycelium — The Hidden World of Plants",
  description:
    "An interactive botanical encyclopedia exploring plant biology, root systems, soil symbiosis, ecological balance, and the living architecture sustaining Earth.",
  keywords: [
    "botany",
    "plant biology",
    "mycorrhiza",
    "rhizosphere",
    "ecology",
    "photosynthesis",
    "interactive botanical encyclopedia",
  ],
};

export const viewport: Viewport = {
  themeColor: "#102d23",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${rallomy.variable} ${mobalys.variable} ${munday.variable} ${ibmMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Official opt-out signals telling Chrome Auto Dark / Dark Reader not to invert our botanical palette */}
        <meta name="darkreader-lock" />
        {/* Synchronously arm the warm-ivory intro shield before first paint so no page glimpse ever flashes */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&window.sessionStorage.getItem('mycelium-intro-seen-v1')!=='1'){document.documentElement.dataset.introPending='1';}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen bg-ivory-100 text-ink-primary antialiased">
        <a
          href="#main-content"
          className="visually-hidden fixed top-4 left-4 z-[100] bg-forest-950 px-4 py-2.5 text-sm font-medium text-ivory-50"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
