import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import CategoriesNavbar from "@/components/layout/CategoriesNavbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "react-hot-toast";
import CartDrawer from "@/components/cart/CartDrawer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NexShop | Pakistan's #1 Online Shopping Destination",
    template: "%s | NexShop",
  },
  description:
    "Shop millions of products across electronics, fashion, home & living, sports, and more. Best prices, fast delivery, and easy returns across Pakistan.",
  keywords: ["online shopping", "Pakistan", "electronics", "fashion", "deals"],
  openGraph: {
    title: "NexShop — Shop Smart, Shop Big",
    description: "Pakistan's leading B2C ecommerce platform",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-gray-50 text-gray-900 antialiased">
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#fff",
              color: "#111827",
              border: "1px solid #e5e7eb",
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
              borderRadius: "10px",
              fontSize: "14px",
            },
            success: {
              iconTheme: {
                primary: "#f97316",
                secondary: "#fff",
              },
            },
          }}
        />
        <CartDrawer />
        <Header />
        <CategoriesNavbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
