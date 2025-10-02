import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { CartProvider } from "../context/cart-context"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"
import PageTransition from "@/components/page-transition"

export const metadata: Metadata = {
  title: "Lamhee",
  description: "Luxury watches by Lamhee — Illuminating Timeless Craftsmanship.",
  generator: "Lamhee",
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="flex flex-col min-h-screen font-sans antialiased"
                      style={{ minHeight: "67vh !important" } as React.CSSProperties}>
        {/* <Preloader /> */}
        <CartProvider>
          <PageTransition>{children}</PageTransition>
          <Toaster />
        </CartProvider>
      </body>
    </html>
  )
}
