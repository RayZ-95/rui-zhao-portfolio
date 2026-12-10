import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-VE5NN0K84B";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export const metadata: Metadata = {
  title: {
    default: "Rui Zhao | Academic Portfolio",
    template: "%s | Rui Zhao"
  },
  description:
    "Academic portfolio of Rui Zhao, Ph.D. candidate researching digital fashion marketing, AI in fashion education, and cultural heritage design.",
  metadataBase: new URL("https://rui-zhao-academic-portfolio.local"),
  openGraph: {
    title: "Rui Zhao | Academic Portfolio",
    description:
      "Research, design, teaching, publications, and CV for Rui Zhao, Ph.D. candidate in Textiles, Apparel Design and Merchandising.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');`}
        </Script>
      </body>
    </html>
  );
}
