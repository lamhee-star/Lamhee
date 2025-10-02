"use client"
import { ShoppingBag, Menu } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useCart } from "@/context/cart-context"
import Nav from "@/components/nav"
import AddToCartPopup from "@/components/add-to-cart-popup"
import { useState } from "react"
import Footer from "@/components/footer"
import AnimatedBuyButton from "@/components/animated-buy-button"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

interface WatchDetailsProps {
  watch: {
    id: string
    name: string
    model: string
    image: string
    price: number
    limitedTo?: string
    limited?: string
    strap: string
    clasp: string
    strapSize: string
    colorScheme?: string
  }
}

export default function WatchDetails({ watch }: WatchDetailsProps) {
  const router = useRouter()
  const { addItem, totalItems } = useCart()
  const [showAddToCartPopup, setShowAddToCartPopup] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { toast } = useToast()

  const getWatchColorScheme = () => {
    const watchName = watch.name.toUpperCase()
    const watchId = watch.id.toLowerCase()

    // Brand-specific color schemes
    if (watchName.includes("PATEK PHILIPPE")) {
      if (watchName.includes("GOLD") || watchId.includes("gold")) {
        return {
          primary: "from-yellow-900 via-amber-950 to-yellow-800",
          secondary: "from-yellow-700/40 via-slate-900/60 to-transparent",
          accent: "from-yellow-600/30 via-slate-800/50 to-transparent",
          button: "bg-yellow-600/70 hover:bg-yellow-500/90 border-yellow-400/30",
          badge: "bg-yellow-700/15 border-yellow-600/40 text-yellow-300",
        }
      } else if (watchName.includes("BLUE") || watchId.includes("blue")) {
        return {
          primary: "from-blue-950 via-slate-900 to-blue-800",
          secondary: "from-blue-700/40 via-slate-900/60 to-transparent",
          accent: "from-blue-600/30 via-slate-800/50 to-transparent",
          button: "bg-blue-600/70 hover:bg-blue-500/90 border-blue-400/30",
          badge: "bg-blue-700/15 border-blue-600/40 text-blue-300",
        }
      } else if (watchName.includes("BLACK") || watchId.includes("black")) {
        return {
          primary: "from-gray-950 via-black to-gray-900",
          secondary: "from-gray-700/40 via-gray-900/60 to-transparent",
          accent: "from-gray-600/30 via-gray-800/50 to-transparent",
          button: "bg-gray-600/70 hover:bg-gray-500/90 border-gray-400/30",
          badge: "bg-gray-700/15 border-gray-600/40 text-gray-300",
        }
      } else {
        return {
          primary: "from-amber-950 via-stone-900 to-amber-800",
          secondary: "from-amber-700/40 via-stone-900/60 to-transparent",
          accent: "from-amber-600/30 via-stone-800/50 to-transparent",
          button: "bg-amber-600/70 hover:bg-amber-500/90 border-amber-400/30",
          badge: "bg-amber-700/15 border-amber-600/40 text-amber-300",
        }
      }
    } else if (watchName.includes("ROLEX")) {
      return {
        primary: "from-slate-950 via-gray-900 to-slate-800",
        secondary: "from-slate-700/40 via-gray-900/60 to-transparent",
        accent: "from-slate-600/30 via-gray-800/50 to-transparent",
        button: "bg-slate-600/70 hover:bg-slate-500/90 border-slate-400/30",
        badge: "bg-slate-700/15 border-slate-600/40 text-slate-300",
      }
    } else if (watchName.includes("HUBLOT")) {
      return {
        primary: "from-orange-950 via-red-900 to-orange-800",
        secondary: "from-orange-700/40 via-red-900/60 to-transparent",
        accent: "from-orange-600/30 via-red-800/50 to-transparent",
        button: "bg-orange-600/70 hover:bg-orange-500/90 border-orange-400/30",
        badge: "bg-orange-700/15 border-orange-600/40 text-orange-300",
      }
    } else if (watchName.includes("MAKLON")) {
      return {
        primary: "from-blue-950 via-indigo-900 to-blue-800",
        secondary: "from-blue-700/40 via-indigo-900/60 to-transparent",
        accent: "from-blue-600/30 via-indigo-800/50 to-transparent",
        button: "bg-blue-600/70 hover:bg-blue-500/90 border-blue-400/30",
        badge: "bg-blue-700/15 border-blue-600/40 text-blue-300",
      }
    } else if (watchName.includes("AURA") || watch.colorScheme === "dark-aura") {
      return {
        primary: "from-gray-950 via-black to-gray-900",
        secondary: "from-gray-700/40 via-gray-900/60 to-transparent",
        accent: "from-gray-600/30 via-gray-800/50 to-transparent",
        button: "bg-gray-600/70 hover:bg-gray-500/90 border-gray-400/30",
        badge: "bg-gray-700/15 border-gray-600/40 text-gray-300",
      }
    } else if (watchName.includes("ICED") || watchName.includes("DIAMOND")) {
      return {
        primary: "from-cyan-950 via-blue-900 to-cyan-800",
        secondary: "from-cyan-700/40 via-blue-900/60 to-transparent",
        accent: "from-cyan-600/30 via-blue-800/50 to-transparent",
        button: "bg-cyan-600/70 hover:bg-cyan-500/90 border-cyan-400/30",
        badge: "bg-cyan-700/15 border-cyan-600/40 text-cyan-300",
      }
    }

    // Default luxury watch theme
    return {
      primary: "from-amber-950 via-stone-900 to-amber-800",
      secondary: "from-amber-700/40 via-stone-900/60 to-transparent",
      accent: "from-amber-600/30 via-stone-800/50 to-transparent",
      button: "bg-amber-600/70 hover:bg-amber-500/90 border-amber-400/30",
      badge: "bg-amber-700/15 border-amber-600/40 text-amber-300",
    }
  }

  const colorScheme = getWatchColorScheme()

  const handleAddToCart = () => {
    addItem({
      id: watch.id,
      name: watch.name,
      model: watch.model,
      image: watch.image,
      price: watch.price,
      limitedTo: watch.limitedTo || watch.limited || "EXCLUSIVE",
      strap: watch.strap,
      clasp: watch.clasp,
      strapSize: watch.strapSize,
    })
    setShowAddToCartPopup(true)
    toast({
      title: "Success!",
      description: "Your watch is under the cart. You can check checkout from there.",
      duration: 4000,
    })
  }

  return (
    <div className="min-h-screen relative overflow-hidden animate-fade-in">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-black transition-all duration-[1500ms] ease-in-out"></div>
        <div
          className={`absolute inset-0 bg-gradient-to-br ${colorScheme.primary} opacity-95 transition-all duration-[1500ms] ease-in-out`}
        ></div>
        <div
          className={`absolute -top-20 md:-top-40 -left-20 md:-left-40 w-48 h-48 md:w-96 md:h-96 bg-gradient-radial ${colorScheme.secondary} opacity-30 blur-3xl transition-all duration-[1500ms] ease-in-out`}
        ></div>
        <div
          className={`absolute top-10 md:top-20 right-10 md:right-20 w-40 h-40 md:w-80 md:h-80 bg-gradient-radial ${colorScheme.accent} opacity-25 blur-2xl transition-all duration-[1500ms] ease-in-out`}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/80 to-black transition-all duration-[1500ms] ease-in-out"></div>
      </div>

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
      <div className="absolute top-14 sm:top-16 md:top-20 lg:top-24 xl:top-32 right-2 sm:right-4 md:right-8 lg:right-16 z-20">
        <div
          className={`${colorScheme.badge} px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 lg:px-5 lg:py-2.5 rounded-full backdrop-blur-md text-[10px] sm:text-xs md:text-sm font-light tracking-[0.1em] border transition-all duration-500`}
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
              {watch.model}
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[4.5rem] font-light leading-[0.9] mb-3 sm:mb-4 md:mb-6 lg:mb-8 text-white">
              {watch.name}
            </h1>
            <div className="text-lg sm:text-xl md:text-2xl font-light text-white/80 mb-4 sm:mb-6 md:mb-8">
              ₨{watch.price.toLocaleString("en-PK")}
            </div>
            <AnimatedBuyButton
              onClick={handleAddToCart}
              className={`${colorScheme.button} text-white px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-full font-light tracking-[0.15em] text-xs sm:text-sm backdrop-blur-sm border transition-all duration-500 hover:scale-105`}
            >
              BUY NOW
            </AnimatedBuyButton>
          </div>

          {/* Center Watch Image */}
          <div className="flex-1 flex justify-center relative order-1 lg:order-2">
            <div className="relative">
              <div className="absolute inset-0 blur-3xl scale-125 opacity-60 bg-gradient-radial from-gray-400/20 via-gray-600/10 to-transparent"></div>
              <Image
                src={watch.image || "/placeholder.svg"}
                alt={`LAMHEE ${watch.name}`}
                width={650}
                height={650}
                className="relative z-10 drop-shadow-2xl w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px] xl:w-[580px] xl:h-[580px] 2xl:w-[650px] 2xl:h-[650px] object-contain"
                priority
              />
            </div>
          </div>

          {/* Right Content - Empty space */}
          <div className="flex-none w-full lg:w-1/3 flex justify-center order-3">{/* Empty space for balance */}</div>
        </div>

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
