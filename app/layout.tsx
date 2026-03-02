import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fuzzads.com"),

  title: {
    default: "FuzzAds | Your Brand, Our Team",
    template: "%s | FuzzAds",
  },

  description:
    "FuzzAds is a premium digital marketing and web development agency delivering high-converting websites, SEO strategies and performance-driven campaigns.",

  keywords: [
    "FuzzAds",
    "Digital Marketing Agency",
    "Web Development Company",
    "SEO Services",
    "App Development",
    "Social Media Marketing",
    "Website Design India",
  ],

  authors: [{ name: "FuzzAds", url: "https://fuzzads.com" }],

  creator: "FuzzAds",
  publisher: "FuzzAds",

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
    },
  },

  openGraph: {
    title: "FuzzAds | Digital Marketing & Web Development Agency",
    description:
      "We build high-performing websites, powerful SEO strategies and revenue-generating digital campaigns.",
    url: "https://fuzzads.com",
    siteName: "FuzzAds",
    type: "website",
    locale: "en_IN",
  },

  twitter: {
    card: "summary_large_image",
    title: "FuzzAds | Digital Agency",
    description:
      "Web development, SEO & digital marketing solutions that drive real results.",
  },

  alternates: {
    canonical: "https://fuzzads.com",
  },

  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
