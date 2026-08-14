import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import dynamic from "next/dynamic";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/header";
import { CategoryBar } from "@/components/category-bar";
import { Footer } from "@/components/footer";
import { CartProvider } from "@/context/CartContext";

// Dynamic Code Splitting for Heavy Overlays & Floating Widgets
const CompareModal = dynamic(
  () => import("@/components/compare-modal").then((mod) => mod.CompareModal),
  { ssr: false }
);
const CartDrawer = dynamic(() => import("@/components/cart-drawer").then((mod) => mod.CartDrawer), {
  ssr: false,
});
const AIStylistWidget = dynamic(() => import("@/components/AIStylistWidget"), { ssr: false });
const MobileBottomDock = dynamic(
  () => import("@/components/MobileBottomDock").then((mod) => mod.MobileBottomDock),
  { ssr: false }
);
const PWAInstallBanner = dynamic(
  () => import("@/components/PWAInstallBanner").then((mod) => mod.PWAInstallBanner),
  { ssr: false }
);

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

export const viewport: Viewport = {
  themeColor: "#D4AF37",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: "SASSTY CLOTHING | Heavyweight Streetwear & Tailored Apparel",
  description:
    "Curated high-fashion menswear apparel, 320 GSM drop-shoulder tees, raw selvedge denim, and luxury tailored collections.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "SASSTY",
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-white text-slate-900 selection:bg-[#D4AF37] selection:text-slate-950`}
      >
        <CartProvider>
          <Providers>
            <div className="flex min-h-screen flex-col pb-16 sm:pb-0">
              <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
                <Header />
                <CategoryBar />
              </div>

              <main className="flex-1 w-full bg-white">{children}</main>

              <Footer />
            </div>

            <MobileBottomDock />
            <PWAInstallBanner />

            <CompareModal />
            <CartDrawer />
            <AIStylistWidget />
          </Providers>
        </CartProvider>
      </body>
    </html>
  );
}
