import type { Metadata } from "next";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "The Melbourne Roastery — Specialty Coffee & Kitchen | Salt Lake, Kolkata",
    template: "%s | The Melbourne Roastery",
  },
  description:
    "Discover The Melbourne Roastery at AK-30, Sector 2, Salt Lake, Kolkata. Specialty pour-overs, cold brews, matcha, all-day breakfast, in-house bakes, and calm timber-and-concrete interiors.",
  openGraph: {
    title: "The Melbourne Roastery — Salt Lake, Kolkata",
    description:
      "Mindful brewing, honest plates, and serene daylight at AK-30, Sector 2, Bidhannagar, Kolkata.",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..600;1,9..144,400..500&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-plaster font-sans text-charcoal antialiased">
        <MotionConfig reducedMotion="user">
          <a
            href="#main-content"
            className="visually-hidden fixed left-4 top-4 z-[100] bg-charcoal px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-plaster"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="min-h-[75vh]">
            {children}
          </main>
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
