import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { ScrollProgress } from "@/components/layout/ScrollProgress";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Akanksha Shirke — Full Stack Developer",
  description:
    "Full Stack Web Developer specializing in React.js, Next.js, FastAPI, scalable backend systems, and AI-powered applications. Crafting modern, scalable & intelligent web experiences.",
  keywords: [
    "Akanksha Shirke",
    "Full Stack Developer",
    "React",
    "Next.js",
    "FastAPI",
    "AI Applications",
    "Web Developer",
    "Portfolio",
  ],
  authors: [{ name: "Akanksha Shirke" }],
  openGraph: {
    title: "Akanksha Shirke — Full Stack Developer",
    description:
      "Crafting modern, scalable & intelligent web experiences.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body>
        <LoadingScreen />
        <CustomCursor />
        <ScrollProgress />
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
