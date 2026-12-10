import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ScrollProgress } from "@/components/ui/ScrollMotion";
import "@/styles/globals.css";

const bodyFont = localFont({
  src: "./fonts/plus-jakarta.woff2",
  variable: "--font-body",
  weight: "200 800",
  display: "swap",
});

const displayFont = localFont({
  src: [
    { path: "./fonts/cormorant.woff2", weight: "600", style: "normal" },
    { path: "./fonts/cormorant-italic.woff2", weight: "600", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  verification: {
    google: "OAmdSNMR31bDuaCAK6ODLCny6c8hv4MUXG0sMf7vPJ4",
  },
  title: {
    default: "Happiness Kora | Bhutan Tours & Sacred Journeys",
    template: "%s | Happiness Kora",
  },
  description: "Explore Bhutan’s sacred valleys, cultural journeys, monastery koras, and Himalayan treks with Happiness Kora.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bodyFont.variable} ${displayFont.variable}`}
    >
      <body>
        <ScrollProgress />
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
