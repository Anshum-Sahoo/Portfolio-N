import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import clsx from "clsx";
import { CursorFollower } from "@/components/cursor-follower";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anshum Sahoo — Data Analyst & Software Developer Portfolio",
  description:
    "Data analytics case studies in SQL and Power BI, financial underwriting platforms, and applied computer vision systems by Anshum Sahoo.",
  keywords: [
    "Data Analyst",
    "Power BI",
    "SQL",
    "Python",
    "FastAPI",
    "Data Analytics Portfolio",
    "Anshum Sahoo",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className="dark" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={clsx(
          inter.variable,
          manrope.variable,
          "min-h-screen bg-[#111110] text-[#f1eee8] antialiased selection:bg-[#d8ff63]/20 selection:text-[#f1eee8]"
        )}
      >
        <CursorFollower />
        <main className="relative flex flex-col min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
