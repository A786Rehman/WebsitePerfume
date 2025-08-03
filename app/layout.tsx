import type React from "react";
import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { CartProvider } from "@/context/cart-context"; // Import CartProvider
import HomePage from "./page";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Perfumebox - Exquisite Fragrances",
  description:
    "Discover your signature scent with Perfumebox's exquisite collection.",
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <CartProvider>
            {" "}
            {/* Wrap children with CartProvider */}
            <div className="flex flex-col min-h-screen">
              {" "}
              {/* Ensure full height layout */}
              <Header />
              <main className="flex-1">{children}</main>{" "}
              {/* Main content takes remaining space */}
              <Footer />
            </div>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
