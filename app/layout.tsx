import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CLUB } from "@/lib/data";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL("https://ritzzz.club"),
  title: {
    default: `${CLUB.name} Run Club | ${CLUB.city}`,
    template: `%s | ${CLUB.name} Run Club`,
  },
  description: CLUB.description,
  openGraph: {
    type: "website",
    siteName: `${CLUB.name} Run Club`,
    title: `${CLUB.name} Run Club | ${CLUB.city}`,
    description: CLUB.description,
    locale: "en_IN",
    images: [{ url: "/logo.png", width: 150, height: 152, alt: "Ritzzz Run Club logo" }],
  },
  icons: { icon: "/logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#743ae4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${anton.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
