import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AgriMind AI — Smart Decisions. Better Harvests.",
  description:
    "Intelligent crop recommendation platform powered by real machine learning soil and environmental analysis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-[#F6F7F1] text-[#0F1F0D] antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
