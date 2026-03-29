import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import AudioPlayer from "@/components/AudioPlayer";
import JsonLd from "@/components/JsonLd";
import GrainOverlay from "@/components/GrainOverlay";
import CustomCursor from "@/components/CustomCursor";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mehnikah.com"),
  title: {
    default: "Mehnikah | Wedding Photography Services",
    template: "%s | Mehnikah",
  },
  description: "Guratan memori antara dua hati. Premium wedding, pre-wedding, and engagement photography services in Malaysia.",
  keywords: ["wedding photography", "pre-wedding", "engagement", "malaysia wedding photographer"],
  authors: [{ name: "Mehnikah Team" }],
  creator: "Mehnikah",
  publisher: "Mehnikah",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_MY",
    url: "https://mehnikah.com",
    siteName: "Mehnikah",
    title: "Mehnikah | Wedding Photography Services",
    description: "Guratan memori antara dua hati. Capturing your most precious moments.",
    images: [
      {
        url: "/images/og-main.jpg",
        width: 1200,
        height: 630,
        alt: "Mehnikah Wedding Photography Showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mehnikah | Wedding Photography Services",
    description: "Guratan memori antara dua hati. Premium photography for sweet couples.",
    images: ["/images/og-main.jpg"],
    creator: "@mehnikah",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className={inter.className}>
        <CustomCursor />
        <GrainOverlay />
        <JsonLd />
        <SmoothScroll>
          <AudioPlayer />
          <main>{children}</main>
        </SmoothScroll>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
