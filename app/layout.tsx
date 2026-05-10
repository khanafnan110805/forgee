import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Forgee — MVP Studio",
    template: "%s | Forgee",
  },
  description:
    "Forgee is a full-stack design and engineering studio for founders. We take ideas from napkin to live product in weeks, not quarters.",
  keywords: ["MVP studio", "startup development", "product design", "engineering", "Berlin", "Lisbon"],
  authors: [{ name: "Forgee Studio" }],
  openGraph: {
    title: "Forgee — MVP Studio",
    description:
      "We build the product your deck promised. Full-stack design & engineering for founders.",
    url: "https://forgee.studio",
    siteName: "Forgee",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Forgee — MVP Studio",
    description: "We build the product your deck promised.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-[#0a0a0a] text-white antialiased">{children}</body>
    </html>
  );
}
