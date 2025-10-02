"use client"

import type React from "react"

import Link from "next/link"
import { Instagram, Mail, Phone } from "lucide-react"

export default function Footer() {
  const handleWatchesClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const pathname = window.location.pathname
    if (pathname === "/") {
      // If already on home page, just scroll
      const categoriesSection = document.getElementById("categories")
      if (categoriesSection) {
        categoriesSection.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    } else {
      sessionStorage.setItem("scrollToCategories", "true")
      window.location.href = "/"
    }
  }

  return (
    <footer className="relative z-50 bg-black/30 backdrop-blur-sm border-t border-white/10 mt-12 sm:mt-16 md:mt-20 lg:mt-24 py-8 sm:py-12 md:py-16 lg:py-20 text-white/80 pointer-events-auto">
      {/* Subtle background gradients for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none"></div>
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-gradient-radial from-blue-500/10 via-transparent to-transparent blur-3xl pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-2 sm:px-4 md:px-8 lg:px-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-12 lg:gap-16 relative z-10">
        {/* Brand Info */}
        <div className="col-span-1 sm:col-span-2 lg:col-span-1 flex flex-col items-center sm:items-start text-center sm:text-left">
          <div className="text-xl sm:text-2xl font-normal tracking-[0.15em] text-white mb-3 sm:mb-4">LAMHEE</div>
          <p className="text-xs sm:text-sm font-light leading-relaxed text-white/60">
            Crafting timepieces of unparalleled precision and timeless elegance.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="col-span-1 flex flex-col items-center sm:items-start text-center sm:text-left">
          <h3 className="text-base sm:text-lg font-medium text-white mb-3 sm:mb-4 tracking-wider">NAVIGATE</h3>
          <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm font-light text-white/70">
            <li>
              <Link href="/" className="block py-1 hover:text-white transition-colors cursor-pointer">
                Home
              </Link>
            </li>
            <li>
              <a
                href="/"
                onClick={handleWatchesClick}
                className="block py-1 hover:text-white transition-colors cursor-pointer"
              >
                Watches
              </a>
            </li>
            <li>
              <Link href="/cart" className="block py-1 hover:text-white transition-colors cursor-pointer">
                Cart
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="col-span-1 flex flex-col items-center sm:items-start text-center sm:text-left">
          <h3 className="text-base sm:text-lg font-medium text-white mb-3 sm:mb-4 tracking-wider">CONTACT</h3>
          <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm font-light text-white/70">
            <li className="flex items-center justify-center sm:justify-start gap-2">
              <Mail className="w-3 h-3 sm:w-4 sm:h-4 text-white/60" />
              <span>lamheewatches@gmail.com</span>
            </li>
            <li className="flex items-center justify-center sm:justify-start gap-2">
              <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-white/60" />
              <span>+92 3703347321</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="col-span-1 flex flex-col items-center sm:items-start text-center sm:text-left">
          <h3 className="text-base sm:text-lg font-medium text-white mb-3 sm:mb-4 tracking-wider">FOLLOW US</h3>
          <div className="flex gap-3 sm:gap-4">
            <Link
              href="https://www.instagram.com/lamhee_store?igsh=dTczczUwYXJxOXN4&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="block p-2 text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
            </Link>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-8 sm:mt-12 md:mt-16 pt-6 sm:pt-8 border-t border-white/10 text-center text-xs sm:text-sm font-light text-white/50 relative z-10">
        &copy; {new Date().getFullYear()} Lamhee. All rights reserved.
      </div>
    </footer>
  )
}
