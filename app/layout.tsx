import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DisableInspect } from "./components/DisableInspect";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { VendorAuthProvider } from "./context/VendorAuthContext";
import { VendorProvider } from "./context/VendorContext";
import { WishlistProvider } from "./context/WishlistContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  applicationName: "EcoMart",
  title: "EcoMart \u2014 Sustainable Online Marketplace",
  description:
    "EcoMart is a sustainable e-commerce marketplace for organic groceries, electronics and everyday essentials from trusted vendors.",
  category: "shopping",
  openGraph: {
    title: "EcoMart \u2014 Sustainable Online Marketplace",
    description:
      "Shop organic groceries, electronics and everyday essentials from trusted vendors on EcoMart.",
    siteName: "EcoMart",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "EcoMart \u2014 Sustainable Online Marketplace",
    description:
      "Shop organic groceries, electronics and everyday essentials from trusted vendors on EcoMart.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <DisableInspect />
        <AuthProvider>
          <VendorAuthProvider>
            <CartProvider>
              <WishlistProvider>
                <VendorProvider>{children}</VendorProvider>
              </WishlistProvider>
            </CartProvider>
          </VendorAuthProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
