import "./globals.css";
import React from "react";
import { Providers } from "../components/providers";

export const metadata = {
  title: "SASSTY | High-Luxury Menswear",
  description: "Bespoke & French Terry Luxury Collection",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased min-h-screen bg-white text-black">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}