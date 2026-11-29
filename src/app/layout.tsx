import type { Metadata, Viewport } from "next";
import {
  DM_Sans,
  Playfair_Display,
  Scheherazade_New,
} from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

const scheherazade = Scheherazade_New({
  subsets: ["arabic", "latin"],
  weight: ["400"],
  variable: "--font-scheherazade",
  display: "swap",
});

const SITE_TITLE = "Undangan Walimatul Ursy — Mia & Fachrul";
const SITE_DESCRIPTION =
  "Selasa, 8 Desember 2026. Keluarga Bpk. Tatang Hidayat dan Ibu Uun Rukiah mengundang Bapak/Ibu/Saudara/i dalam acara Tasyakuran Walimatul Ursy Mia & Fachrul.";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/images/couple-duo.webp",
        width: 960,
        height: 1280,
        alt: "Mia Siti Saniati dan Fachrul Septian Sutizar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/couple-duo.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFDF9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${playfairDisplay.variable} ${dmSans.variable} ${scheherazade.variable}`}
    >
      <body className="bg-ivory font-sans font-normal text-base text-ink leading-[1.65] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[90] focus:rounded-sm focus:bg-teak focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-pearl"
        >
          Lewati ke isi utama
        </a>
        {children}
      </body>
    </html>
  );
}
