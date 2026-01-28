import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Inter as planned
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Emergency Fix Plumbing - Professional Plumbing Services",
  description: "Connect with top-rated plumbing experts instantly.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
