import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { salon } from "@/data/salonData";
import "./globals.css";

// Instrument Serif only ships one weight, so display text never uses bold.
const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const description =
  "Hair Edge Salon in I-10 Markaz, Islamabad. Precision cuts, sculpted beards, soft perms, facials and hair treatments, with easy online booking.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${salon.name} Salon — Cuts, Beards & Grooming in I-10 Markaz, Islamabad`,
    template: `%s | ${salon.name} Salon`,
  },
  description,
  openGraph: {
    type: "website",
    siteName: `${salon.name} Salon`,
    title: `${salon.name} Salon — I-10 Markaz, Islamabad`,
    description,
    locale: "en_PK",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0a09",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
