import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";  // <--- 🚨 THIS LINE IS CRITICAL. DO YOU HAVE IT?

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Academatrix",
  description: "Learn faster.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}