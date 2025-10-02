"use client"

import { CheckCircle, ShoppingCart } from "lucide-react"
import { useEffect, useState } from "react"

interface AddToCartPopupProps {
  message?: string
  isVisible: boolean
  onClose: () => void
}

export default function AddToCartPopup({ message = "Added to Cart!", isVisible, onClose }: AddToCartPopupProps) {
  const [show, setShow] = useState(isVisible)

  useEffect(() => {
    if (isVisible) {
      setShow(true)
      const hideTimer = setTimeout(() => {
        setShow(false)
        onClose()
      }, 3000)

      return () => {
        clearTimeout(hideTimer)
      }
    } else {
      setShow(false)
    }
  }, [isVisible, onClose])

  if (!show) return null

  return (
    <div className="fixed bottom-4 md:bottom-8 right-4 md:right-8 z-50 animate-in fade-in slide-in-from-right-5 duration-300">
      <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-lg border border-green-400/30 rounded-xl p-3 md:p-4 flex items-center gap-2 md:gap-3 shadow-2xl">
        <div className="relative">
          <ShoppingCart className="w-5 h-5 md:w-6 md:h-6 text-green-400" />
          <div className="absolute -top-1 -right-1">
            <CheckCircle className="w-3 h-3 text-green-300 bg-white rounded-full" />
          </div>
        </div>
        <span className="text-white text-base md:text-lg font-medium tracking-wide">{message}</span>
      </div>
    </div>
  )
}
