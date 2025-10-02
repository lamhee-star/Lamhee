"use client"

import Image from "next/image"
import AnimatedBuyButton from "@/components/animated-buy-button"
import { useCart } from "@/context/cart-context"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import type { CartItem } from "@/types/cart"

interface NewArticleCardProps {
  category: string
  title: string
  description: string
  imageSrc: string
  watchData: Omit<CartItem, "quantity">
}

export default function NewArticleCard({ category, title, description, imageSrc, watchData }: NewArticleCardProps) {
  const { addItem } = useCart()
  const router = useRouter()
  const { toast } = useToast()

  const handleBuyNow = () => {
    addItem(watchData)
    toast({
      title: "Success!",
      description: "Your watch is under the cart. You can check checkout from there.",
      duration: 4000, // 4 seconds auto-dismiss
    })
  }

  const handleImageClick = () => {
    switch (category.toUpperCase()) {
      case "MAKLON":
        router.push("/watch/classics#maklon")
        break
      case "HUBLOT":
        router.push("/watch/classics#hublot")
        break
      case "PATEK PHILIPPE":
        router.push("/watch/classics#patek")
        break
      default:
        // Handle other categories or default behavior
        break
    }
  }

  const getButtonColors = () => {
    switch (category.toUpperCase()) {
      case "MAKLON":
        return "bg-slate-700/80 hover:bg-slate-600/90 border-slate-500/40"
      case "HUBLOT":
        return "bg-slate-700/80 hover:bg-slate-600/90 border-slate-500/40"
      case "PATEK PHILIPPE":
        return "bg-slate-700/80 hover:bg-slate-600/90 border-slate-500/40"
      default:
        return "bg-slate-700/80 hover:bg-slate-600/90 border-slate-500/40"
    }
  }

  return (
    <div className="relative bg-black/20 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/10 p-3 sm:p-4 md:p-6 flex flex-col overflow-hidden group hover:border-white/20 transition-all duration-500">
      <div className="w-full h-32 sm:h-36 md:h-48 rounded-xl overflow-hidden mb-3 sm:mb-4 md:mb-6">
        <button onClick={handleImageClick} className="w-full h-full">
          <Image
            src={imageSrc || "/images/classic.png"}
            alt={title}
            width={320}
            height={192}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 cursor-pointer"
          />
        </button>
      </div>
      <div className="bg-white/15 border border-white/30 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-md backdrop-blur-md text-[10px] sm:text-xs font-light tracking-[0.05em] self-start mb-2 sm:mb-3 md:mb-4">
        {category}
      </div>
      <h3 className="text-base sm:text-lg md:text-xl font-light text-white tracking-wider mb-2 sm:mb-3">{title}</h3>
      <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light mb-3 sm:mb-4 md:mb-6 flex-grow">
        {description}
      </p>
      <div className="text-white text-sm sm:text-base mb-3 sm:mb-4 md:mb-6">Rs {watchData.price.toLocaleString()}</div>
      <div className="flex justify-center w-full">
        <AnimatedBuyButton
          onClick={handleBuyNow}
          className={`${getButtonColors()} text-white px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-full font-light tracking-[0.15em] text-xs sm:text-sm backdrop-blur-sm border transition-all duration-500 hover:scale-105`}
        >
          ADD TO CART
        </AnimatedBuyButton>
      </div>
    </div>
  )
}
