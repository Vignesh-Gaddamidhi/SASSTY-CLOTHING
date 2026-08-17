import "./globals.css";
import React from "react";

export const metadata = {
  title: "SASSTY Admin Studio",
  description: "Enterprise Operations & Management Console",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-[#0b1120] text-slate-100">
        {children}
      </body>
    </html>
  );
}