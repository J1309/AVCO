import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: [
    {
      path: "../../public/fonts/inter-latin.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../../public/fonts/inter-italic-latin.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

const oswald = localFont({
  src: "../../public/fonts/oswald-latin.woff2",
  weight: "200 700",
  style: "normal",
  variable: "--font-oswald",
  display: "swap",
});

const tasaOrbiter = localFont({
  src: "../../public/fonts/tasa-orbiter-latin.woff2",
  weight: "400 800",
  style: "normal",
  variable: "--font-tasa-orbiter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "aivideos.co | Commercial-grade AI video production",
  description:
    "Commercial-grade AI video production studio in Rhode Island. Scan once in two minutes for 4K broadcast TV spots, social ads, and brand films delivered in 5-10 business days.",
  openGraph: {
    title: "aivideos.co | Commercial-grade AI video production",
    description:
      "Broadcast quality. AI-native production. On your timeline. 4K ProRes commercial video for ads, explainers, brand films, and campaigns at scale.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${oswald.variable} ${tasaOrbiter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
