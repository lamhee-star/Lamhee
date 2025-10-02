"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

interface AnimatedBuyButtonProps {
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void
  className?: string
  children?: React.ReactNode
}

export default function AnimatedBuyButton({
  onClick,
  className = "",
  children = "ADD TO CART",
}: AnimatedBuyButtonProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setIsAnimating(true)
    onClick(event)

    setTimeout(() => {
      setIsAnimating(false)
    }, 1500)
  }

  return (
    <Button onClick={handleClick} className={`relative overflow-hidden ${className}`} disabled={isAnimating}>
      {/* Normal text state */}
      <span className={`transition-all duration-300 ${isAnimating ? "opacity-0 scale-75" : "opacity-100 scale-100"}`}>
        {children}
      </span>

      <div
        className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
          isAnimating ? "opacity-100 scale-100" : "opacity-0 scale-0"
        }`}
      >
        <div className="flex items-center justify-center w-8 h-8 bg-green-500 rounded-full">
          <Check className="w-5 h-5 text-white" />
        </div>
      </div>
    </Button>
  )
}
