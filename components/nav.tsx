"use client"

import type React from "react"
import { useEffect } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"

export default function Nav() {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // Check if we need to scroll to categories after navigation
    const shouldScrollToCategories = sessionStorage.getItem("scrollToCategories")
    if (shouldScrollToCategories === "true" && pathname === "/") {
      sessionStorage.removeItem("scrollToCategories")
      // Wait for the page to fully render
      setTimeout(() => {
        const categoriesSection = document.getElementById("categories")
        if (categoriesSection) {
          categoriesSection.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      }, 500)
    }
  }, [pathname])

  const handleWatchesClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    if (pathname === "/") {
      // If already on home page, just scroll
      const categoriesSection = document.getElementById("categories")
      if (categoriesSection) {
        categoriesSection.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    } else {
      sessionStorage.setItem("scrollToCategories", "true")
      router.push("/")
    }
  }

  return (
    <nav className="flex justify-center items-center gap-8 lg:gap-12 text-sm text-white/70">
      <Link href="/" className="hover:text-white transition-colors tracking-wider font-light">
        HOME
      </Link>
      <a
        onClick={handleWatchesClick}
        className="hover:text-white transition-colors tracking-wider font-light cursor-pointer"
      >
        WATCHES
      </a>
      <Link href="/cart" className="hover:text-white transition-colors tracking-wider font-light">
        CART
      </Link>
    </nav>
  )
}
