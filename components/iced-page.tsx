"use client"
import Image from "next/image"
import { ShoppingBag, Menu } from "lucide-react"
import { useCart } from "@/context/cart-context"
import Nav from "@/components/nav"
import AddToCartPopup from "@/components/add-to-cart-popup"
import AnimatedBuyButton from "@/components/animated-buy-button"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Footer from "@/components/footer"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

export default function IcedPage() {
  const { addItem, totalItems } = useCart()
  const [showAddToCartPopup, setShowAddToCartPopup] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  // Combined and interleaved watch data for the ICED page
  const icedWatches = [
    {
      id: "iced-diamond-chronograph",
      model: "CH-ICED-001-DIA",
      name: "ICED DIAMOND CHRONOGRAPH",
      image: "/images/ICED-min.png", // Black and white iced watch
      limited: "25 PIECES",
      price: 5000.0,
      strap: "White Alligator Leather",
      clasp: "Folding Clasp",
      strapSize: "L 19.5 - 23.0 CM",
    },
    {
      id: "iced-franck-muller-gold-blue",
      model: "FM-ICED-GOLD-BLUE",
      name: "FRANCK MULLER ICED GOLD BLUE",
      image: "/images/Iced1-min.png", // Fixed image path to match actual file name
      limited: "10 PIECES",
      price: 5000.0,
      strap: "Blue Alligator Leather",
      clasp: "Folding Clasp",
      strapSize: "L 19.5 - 23.0 CM",
    },
    {
      id: "iced-franck-muller-rose-gold",
      model: "FM-ICED-ROSE-GOLD",
      name: "FRANCK MULLER ICED YACHTING ROSE GOLD",
      image: "/images/Iced2-min.png", // Ensured correct spacing and capitalization
      limited: "15 PIECES",
      price: 5000.0,
      strap: "Black Alligator Leather",
      clasp: "Folding Clasp",
      strapSize: "L 19.5 - 23.0 CM",
    },
    {
      id: "iced-franck-muller-yachting-gold",
      model: "FM-ICED-YACHT-GOLD",
      name: "FRANCK MULLER ICED YACHTING GOLD",
      image: "/images/iced3-min.png", // Ensured correct spacing and lowercase
      limited: "10 PIECES",
      price: 5000.0,
      strap: "Black Alligator Leather",
      clasp: "Folding Clasp",
      strapSize: "L 19.5 - 23.0 CM",
    },
    {
      id: "iced-franck-muller-rose-gold-compass",
      model: "FM-ICED-ROSE-GOLD-COMPASS",
      name: "FRANCK MULLER ICED YACHTING ROSE GOLD COMPASS",
      image: "/images/iced4-min.png", // New image
      limited: "12 PIECES",
      price: 5000.0,
      strap: "Black Alligator Leather",
      clasp: "Folding Clasp",
      strapSize: "L 19.5 - 23.0 CM",
    },
  ]

  const handleAddToCart = (watch: (typeof icedWatches)[0]) => {
    addItem({
      id: watch.id,
      name: watch.name,
      model: watch.model,
      image: watch.image,
      price: watch.price,
      limitedTo: watch.limited,
      strap: watch.strap,
      clasp: watch.clasp,
      strapSize: watch.strapSize,
    })
    setShowAddToCartPopup(true)
    toast({
      title: "Success!",
      description: "Your watch is under the cart. You can check checkout from there.",
      duration: 4000, // 4 seconds auto-dismiss
    })
  }

  const handleCardClick = (watchId: string) => {
    router.push(`/watch/${watchId}`)
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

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
    <div className="min-h-screen relative overflow-hidden animate-fade-in bg-black text-white">
      {/* Background gradients for an icy/diamond theme */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-cyan-800 to-black opacity-80"></div>
      <div className="absolute -top-20 md:-top-40 -left-20 md:-left-40 w-48 h-48 md:w-96 md:h-96 bg-gradient-radial from-blue-400 via-cyan-500 to-transparent opacity-60 blur-3xl"></div>
      <div className="absolute top-10 md:top-20 right-10 md:right-20 w-40 h-40 md:w-80 md:h-80 bg-gradient-radial from-cyan-400 via-blue-700 to-transparent opacity-40 blur-2xl"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/90"></div>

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

      {/* Main Content */}
      <main className="relative z-10 px-2 sm:px-4 md:px-8 lg:px-16 py-4 sm:py-6 md:py-8 lg:py-12">
        {/* ICED COLLECTION Section */}
        <div className="max-w-[1400px] mx-auto mb-12 sm:mb-16 md:mb-20 lg:mb-24">
          <div className="flex flex-col md:flex-row items-center md:items-end justify-between mb-6 sm:mb-8 md:mb-12 gap-3 sm:gap-4 md:gap-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-wider text-center md:text-left">
              ICED COLLECTION
            </h2>
            <div className="flex items-center gap-1 sm:gap-2 text-white/50 text-xs sm:text-sm font-light">
              <span>01</span>
              {Array.from({ length: 4 }, (_, i) => (
                <span key={i} className="w-0.5 sm:w-1 h-2 sm:h-3 md:h-4 bg-white/30 mx-0.5"></span>
              ))}
              <span>{icedWatches.length}</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
            {icedWatches.map((watch) => (
              <div
                key={watch.id}
                onClick={() => handleCardClick(watch.id)}
                className="relative bg-black/20 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/10 p-3 sm:p-4 md:p-6 flex flex-col items-center justify-center overflow-hidden group hover:border-white/20 transition-all duration-500 cursor-pointer"
              >
                <div className="absolute top-3 sm:top-4 md:top-6 left-3 sm:left-4 md:left-6 bg-white/15 border border-white/30 text-white px-2 py-1 sm:px-3 sm:py-1 md:px-4 md:py-1.5 rounded-full backdrop-blur-md text-[10px] sm:text-xs font-light tracking-[0.05em]">
                  LIMITED TO <span className="font-medium">{watch.limited}</span>
                </div>
                <Image
                  src={watch.image || "/placeholder.svg"}
                  alt={watch.name}
                  width={300}
                  height={300}
                  className="object-contain mt-6 sm:mt-8 md:mt-12 mb-4 sm:mb-6 md:mb-8 group-hover:scale-105 transition-transform duration-700 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-72 lg:h-72"
                />
                <div className="text-[10px] sm:text-xs md:text-sm text-white/60 tracking-[0.1em] font-light mb-1 sm:mb-2">
                  {watch.model}
                </div>
                <h3 className="text-sm sm:text-lg md:text-xl font-light text-white text-center tracking-wider mb-3 sm:mb-4 md:mb-6 px-2">
                  {watch.name}
                </h3>
                <div className="text-base sm:text-lg md:text-xl font-light text-white/80 mb-3 sm:mb-4 md:mb-6">
                  {formatPrice(watch.price)}
                </div>
                <AnimatedBuyButton
                  onClick={(e) => {
                    e.stopPropagation()
                    handleAddToCart(watch)
                  }}
                  className="bg-blue-600/70 hover:bg-blue-600/90 text-white px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-full font-light tracking-[0.15em] text-xs sm:text-sm backdrop-blur-sm border border-blue-400/30 transition-all duration-500 hover:scale-105"
                >
                  ADD TO CART
                </AnimatedBuyButton>
              </div>
            ))}
          </div>
        </div>
      </main>
      <AddToCartPopup isVisible={showAddToCartPopup} onClose={() => setShowAddToCartPopup(false)} />
      <Footer />
    </div>
  )
}
