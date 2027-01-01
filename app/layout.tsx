import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import Navbar from "@/components/ui/Navbar";
import Script from "next/script"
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
    <html lang="en" className={cn(inter.variable, satoshi.variable)}>
      <body suppressHydrationWarning>
        {/* <Navbar/>  */}
        {children}
        {
          <Script
            defer
            src="https://cloud.umami.is/script.js"
            data-website-id="3d5d854c-190c-4459-951b-7de747017b54"
            strategy="afterInteractive"
          />
        }
      </body>
    </html>
  );
}
