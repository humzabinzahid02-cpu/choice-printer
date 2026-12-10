import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingControls } from "@/components/FloatingControls";
import { ScrollRevealObserver } from "@/components/ScrollRevealObserver";
import { SmoothScroll } from "@/components/SmoothScroll";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Choice Printers | Transforming Thoughts Into Tangible Prints",
  description:
    "Choice Printers is an FSC® and OEKO-TEX® Standard 100 certified printing and packaging house specializing in textile, garment, and pharmaceutical packaging.",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen min-w-0 bg-[#131312] text-white antialiased flex flex-col">
        <SmoothScroll />
        <ScrollRevealObserver />
        <Navbar />
        <main className="flex-1 pt-18">{children}</main>
        <Footer />
        <FloatingControls />
      </body>
    </html>
  );
}
