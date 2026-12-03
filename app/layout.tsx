import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const satoshi = localFont({
  src: "./fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
});

export const metadata: Metadata = {
  title:
    "E-Cell GCOEA | Entrepreneurship Cell of Government College of Engineering, Amravati",
  description:
    "Official website of E-Cell GCOEA – The Entrepreneurship Cell of Government College of Engineering, Amravati. Established in 2022, we empower students to innovate, build startups, and become job creators through events, workshops, mentorship & community.",
  keywords: [
    "E-Cell GCOEA",
    "ECell GCOEA",
    "Entrepreneurship Cell GCOEA",
    "GCOEA E-Cell",
    "Government College of Engineering Amravati",
    "Startup",
    "Entrepreneurship",
    "E-Sammelan",
    "Pitch",
    "Innovation",
    "Amravati",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${satoshi.variable}`}> 
      <body>{children}</body>
    </html>
  );
}
