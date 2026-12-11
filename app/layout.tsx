import type { Metadata } from "next";
import { Chewy, Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const chewy = Chewy({ weight: "400", subsets: ["latin"], variable: "--font-chewy" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Thrift in KTM",
  description: "Pre-loved fashion. Timeless finds. Thrift shopping in Kathmandu.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${chewy.variable} ${playfair.variable} ${inter.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}