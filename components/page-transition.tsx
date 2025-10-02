"use client"

import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import type React from "react"

type Props = {
  children: React.ReactNode
}

export default function PageTransition({ children }: Props) {
  const pathname = usePathname()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={pathname}
        role="main"
        // Enter state
        initial={{ opacity: 0 }}
        // Active state
        animate={{ opacity: 1 }}
        // Exit state
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="min-h-screen bg-black"
      >
        {children}
      </motion.main>
    </AnimatePresence>
  )
}
