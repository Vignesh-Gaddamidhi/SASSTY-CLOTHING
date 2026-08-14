"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { MotionConfig } from "framer-motion";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <MotionConfig transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
        {children}
      </MotionConfig>
    </NextThemesProvider>
  );
}
