"use client"
import { ShoppingBag, Menu } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useCart } from "@/context/cart-context"
import Nav from "@/components/nav"
import AddToCartPopup from "@/components/add-to-cart-popup"
import { useState, useEffect } from "react"
import Footer from "@/components/footer" // Import Footer
import AnimatedBuyButton from "@/components/animated-buy-button"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

export default function AuraPage() {
  const router = useRouter()
  const { addItem, totalItems } = useCart()
  const [showAddToCartPopup, setShowAddToCartPopup] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { toast } = useToast()

  const skeltecWatch = {
    id: "aura-black-watch",
    name: "AURA BLACK WATCH",
    model: "CH-3715R-BK",
    image: "/images/aura-watch.png",
    price: 1500.0, // Updated to Rs 1500
    limitedTo: "50 PIECES",
    strap: "Louisiana Alligator Leather, Hand-Sewn",
    clasp: "Folding Clasp",
    strapSize: "M 17 - 20 CM",
    colorScheme: "dark-aura",
  }

  const handleAddToCart = () => {
    addItem(skeltecWatch)
    setShowAddToCartPopup(true)
    toast({
      title: "Success!",
      description: "Your watch is under the cart. You can check checkout from there.",
      duration: 4000, // 4 seconds auto-dismiss
    })
  }

  // Dynamic background classes based on color scheme
  const getBackgroundClasses = () => {
    const baseTransition = "transition-all duration-[1500ms] ease-in-out"
    if (skeltecWatch.colorScheme === "dark-aura") {
      return (
        <>
          <div className={`absolute inset-0 bg-black ${baseTransition}`}></div>
          <div
            className={`absolute -top-20 md:-top-40 -left-20 md:-left-40 w-48 h-48 md:w-96 md:h-96 bg-gradient-radial from-gray-700 via-gray-900 to-transparent opacity-60 blur-3xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-10 md:top-20 left-10 md:left-20 w-40 h-40 md:w-80 md:h-80 bg-gradient-radial from-gray-800 via-black to-transparent opacity-40 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-16 md:top-32 left-16 md:left-32 w-16 h-16 md:w-32 md:h-32 bg-gradient-radial from-white/10 via-gray-500/10 to-transparent opacity-25 blur-xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/2 left-10 md:left-20 w-12 h-12 md:w-24 md:h-24 bg-gradient-radial from-white/5 via-gray-300/5 to-transparent opacity-15 blur-lg ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/3 right-1/4 w-32 h-32 md:w-64 md:h-64 bg-gradient-radial from-gray-600 via-gray-800 to-transparent opacity-30 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-br from-transparent via-black/40 to-black/80 ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-b from-gray-900/10 via-transparent to-black/90 ${baseTransition}`}
          ></div>
        </>
      )
    }
    // Fallback or other color schemes if needed in the future
    return null
  }

  // Dynamic badge colors based on color scheme
  const getBadgeColors = () => {
    if (skeltecWatch.colorScheme === "dark-aura") {
      return {
        limited: "bg-gray-700/15 border-gray-600/40 text-gray-400",
        available: "bg-gray-800/15 border-gray-700/40 text-gray-500",
      }
    }
    return { limited: "", available: "" } // Default empty
  }

  // Dynamic button colors based on color scheme
  const getButtonColors = () => {
    if (skeltecWatch.colorScheme === "dark-aura") {
      return "bg-gray-700/70 hover:bg-gray-700/90 border-gray-600/30"
    }
    return "" // Default empty
  }

  const badgeColors = getBadgeColors()
  const buttonColors = getButtonColors()

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isMobileMenuOpen])

  return (
    <div className="min-h-screen relative overflow-hidden animate-fade-in">
      {/* Dynamic Background */}
      <div className="absolute inset-0">{getBackgroundClasses()}</div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-2 sm:px-4 md:px-8 lg:px-16 py-3 sm:py-4 md:py-6 lg:py-8">
        <div className="flex items-center gap-3 sm:gap-4 md:gap-8">
          <div className="text-base sm:text-lg md:text-xl lg:text-2xl font-normal tracking-[0.15em] text-white">
            LAMHEE
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden">
            <Menu className="w-4 h-4 sm:w-5 sm:h-5 text-white/80" />
          </button>
        </div>
        <div className="hidden md:block">
          <Nav />
        </div>
        <div className="flex items-center gap-3 sm:gap-4 md:gap-6">
          <Link
            href="/cart"
            aria-label="Open cart"
            className="relative focus:outline-none focus:ring-2 focus:ring-white/50 rounded-full"
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white/70 cursor-pointer hover:text-white transition-colors" />
            <span className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-white text-black text-xs rounded-full w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 flex items-center justify-center font-medium text-[10px] sm:text-xs">
              {totalItems}
            </span>
          </Link>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-lg md:hidden">
          <div className="flex flex-col items-center justify-center min-h-screen gap-12 text-white">
            <button onClick={() => setIsMobileMenuOpen(false)} className="absolute top-6 right-6">
              <div className="w-6 h-6 relative">
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white rotate-45 transform -translate-y-1/2"></div>
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white -rotate-45 transform -translate-y-1/2"></div>
              </div>
            </button>
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-light tracking-wider">
              HOME
            </Link>
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-light tracking-wider">
              WATCHES
            </Link>
            <Link
              href="/cart"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-light tracking-wider"
            >
              CART
            </Link>
          </div>
        </div>
      )}

      {/* Badges */}
      <div className="absolute top-14 sm:top-16 md:top-20 lg:top-24 xl:top-32 left-2 sm:left-4 md:left-8 lg:left-16 z-20"></div>
      <div className="absolute top-14 sm:top-16 md:top-20 lg:top-24 xl:top-32 right-2 sm:right-4 md:right-8 lg:right-16 z-20">
        <div
          className={`${badgeColors.available} px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 lg:px-5 lg:py-2.5 rounded-full backdrop-blur-md text-[10px] sm:text-xs md:text-sm font-light tracking-[0.1em]`}
        >
          AVAILABLE
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 px-2 sm:px-4 md:px-8 lg:px-16 py-6 sm:py-8 md:py-12 lg:py-20">
        <div className="flex flex-col lg:flex-row items-center justify-center max-w-[1400px] mx-auto gap-6 sm:gap-8 lg:gap-0">
          {/* Left Content */}
          <div className="flex-none w-full lg:w-1/3 max-w-md text-center lg:text-left order-2 lg:order-1 px-2 sm:px-0">
            <div className="text-[10px] sm:text-xs md:text-sm text-white/50 mb-3 sm:mb-4 md:mb-6 lg:mb-8 tracking-[0.2em] font-light">
              {skeltecWatch.model}
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[4.5rem] font-light leading-[0.9] mb-3 sm:mb-4 md:mb-6 lg:mb-8 text-white">
              {skeltecWatch.name}
            </h1>
            <div className="text-lg sm:text-xl md:text-2xl font-light text-white/80 mb-4 sm:mb-6 md:mb-8">
              ₨{skeltecWatch.price.toLocaleString("en-PK")}
            </div>
            <AnimatedBuyButton
              onClick={handleAddToCart}
              className={`${buttonColors} text-white px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-full font-light tracking-[0.15em] text-xs sm:text-sm backdrop-blur-sm border transition-all duration-500 hover:scale-105`}
            >
              ADD TO CART
            </AnimatedBuyButton>
          </div>

          {/* Center Watch Image */}
          <div className="flex-1 flex justify-center relative order-1 lg:order-2">
            <div className="relative">
              <div className="absolute inset-0 blur-3xl scale-125 opacity-60 bg-gradient-radial from-gray-400/20 via-gray-600/10 to-transparent"></div>
              <Image
                src={skeltecWatch.image || "/placeholder.svg"}
                alt={`LAMHEE ${skeltecWatch.name}`}
                width={650}
                height={650}
                className="relative z-10 drop-shadow-2xl w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px] xl:w-[580px] xl:h-[580px] 2xl:w-[650px] 2xl:h-[650px] object-contain"
                priority
              />
            </div>
          </div>

          {/* Right Content - Empty space where icons used to be */}
          <div className="flex-none w-full lg:w-1/3 flex justify-center order-3">
            {/* Empty space where icons used to be */}
          </div>
        </div>

        {/* Bottom Navigation */}

        {/* Product Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 max-w-[1400px] mx-auto mt-16 md:mt-20 lg:mt-24">
          <div></div>
        </div>
      </main>
      <AddToCartPopup isVisible={showAddToCartPopup} onClose={() => setShowAddToCartPopup(false)} />
      <Footer />
    </div>
  )
}
