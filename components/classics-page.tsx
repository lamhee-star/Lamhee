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

export default function ClassicsPage() {
  const { addItem, totalItems } = useCart()
  const [showAddToCartPopup, setShowAddToCartPopup] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const watchData = [
    {
      id: "patek-philippe-nautilus-brown",
      model: "PP-5711/1R-001",
      name: "PATEK PHILIPPE NAUTILUS BROWN",
      image: "/images/patek.png",
      limited: "EXCLUSIVE",
      price: 3950.0,
      strap: "Brown Alligator Leather",
      clasp: "Folding Clasp",
      strapSize: "L 19.5 - 23.0 CM",
    },
    {
      id: "patek-philippe-nautilus-gold",
      model: "PP-5711/1A-010",
      name: "PATEK PHILIPPE NAUTILUS GOLD",
      image: "/images/ppyellow.png",
      limited: "EXCLUSIVE",
      price: 3950.0,
      strap: "Brown Alligator Leather",
      clasp: "Folding Clasp",
      strapSize: "L 19.5 - 23.0 CM",
    },
    {
      id: "patek-philippe-blue-strap",
      model: "PP-5711/1A-014",
      name: "PATEK PHILIPPE NAUTILUS BLUE STRAP",
      image: "/images/patek-philippe-steel-blue.png",
      limited: "50 PIECES",
      price: 3950.0,
      strap: "Black Alligator Leather",
      clasp: "Folding Clasp",
      strapSize: "L 19.5 - 23.0 CM",
    },
    {
      id: "patek-philippe-nautilus-black-strap",
      model: "PP-5711/1A-015",
      name: "PATEK PHILIPPE NAUTILUS BLACK STRAP",
      image: "/images/patek-black-strap.png",
      limited: "EXCLUSIVE",
      price: 3950.0,
      strap: "Black Alligator Leather",
      clasp: "Folding Clasp",
      strapSize: "L 19.5 - 23.0 CM",
    },
  ]

  const chainWatchData = [
    {
      id: "patek-philippe-nautilus-chain-gold",
      model: "PP-5711/1A-014",
      name: "PATEK PHILIPPE NAUTILUS CHAIN GOLD",
      image: "/images/pp-blue-chain-min.png",
      limited: "EXCLUSIVE",
      price: 3450.0,
      strap: "Steel Chain Bracelet",
      clasp: "Folding Clasp",
      strapSize: "Adjustable",
    },
    {
      id: "patek-philippe-nautilus-chain-steel",
      model: "PP-5711/1A-010",
      name: "PATEK PHILIPPE NAUTILUS CHAIN STEEL",
      image: "/images/pp-black-min.png",
      limited: "EXCLUSIVE",
      price: 3450.0,
      strap: "Steel Chain Bracelet",
      clasp: "Folding Clasp",
      strapSize: "Adjustable",
    },
    {
      id: "patek-philippe-nautilus-chain-rose-gold",
      model: "PP-5711/1R-014",
      name: "PATEK PHILIPPE NAUTILUS CHAIN ROSE GOLD",
      image: "/images/patek-philippe-nautilus.png",
      limited: "EXCLUSIVE",
      price: 3450.0,
      strap: "Rose Gold Chain Bracelet",
      clasp: "Folding Clasp",
      strapSize: "Adjustable",
    },
  ]

  const rolexWatchData = [
    {
      id: "rolex-submariner-black",
      model: "RLX-116610LN",
      name: "ROLEX SUBMARINER BLACK",
      image: "/images/classic-watch.png",
      limited: "EXCLUSIVE",
      price: 4450.0,
      strap: "Oyster Steel Bracelet",
      clasp: "Oysterlock Safety Clasp",
      strapSize: "Adjustable",
    },
    {
      id: "rolex-datejust-diamond",
      model: "RLX-126334",
      name: "ROLEX DATEJUST DIAMOND",
      image: "/images/rolex-black-diamond-min.png",
      limited: "EXCLUSIVE",
      price: 4450.0,
      strap: "Jubilee Steel Bracelet",
      clasp: "Oysterlock Safety Clasp",
      strapSize: "Adjustable",
    },
  ]

  const hublotWatchData = [
    {
      id: "hublot-spirit-big-bang-chronograph",
      model: "HUB-601.OX.0183.LR",
      name: "HUBLOT SPIRIT OF BIG BANG CHRONOGRAPH",
      image: "/images/hublot-spirit-chronograph.png",
      limited: "EXCLUSIVE",
      price: 5000.0,
      strap: "Black Alligator Leather",
      clasp: "Deployant Buckle",
      strapSize: "L 19.5 - 23.0 CM",
    },
  ]

  const maklonWatchData = [
    {
      id: "maklon-digital-futura",
      model: "MKL-001-DIG",
      name: "MAKLON DIGITAL FUTURA",
      image: "/images/maklon-digital-watch-new.png",
      limited: "EXCLUSIVE",
      price: 3850.0,
      strap: "Stainless Steel Bracelet",
      clasp: "Folding Clasp",
      strapSize: "Adjustable",
    },
  ]

  const handleAddToCart = (
    watch:
      | (typeof watchData)[0]
      | (typeof chainWatchData)[0]
      | (typeof rolexWatchData)[0]
      | (typeof hublotWatchData)[0]
      | (typeof maklonWatchData)[0],
  ) => {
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

  const BLUR_DATA_URL =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMB/ZZB4nUAAAAASUVORK5CYII="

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
      <div className="absolute inset-0 bg-gradient-to-br from-amber-950 via-black to-stone-900 opacity-95"></div>
      <div className="absolute -top-20 md:-top-40 -left-20 md:-left-40 w-48 h-48 md:w-96 md:h-96 bg-gradient-radial from-amber-800/40 via-stone-900/60 to-transparent opacity-30 blur-3xl"></div>
      <div className="absolute top-10 md:top-20 right-10 md:right-20 w-40 h-40 md:w-80 md:h-80 bg-gradient-radial from-yellow-700/30 via-amber-900/50 to-transparent opacity-25 blur-2xl"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/80 to-black"></div>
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
        {/* Patek Philippe Strap Section */}
        <div id="patek" className="max-w-[1400px] mx-auto mb-12 sm:mb-16 md:mb-20 lg:mb-24">
          <div className="flex flex-col md:flex-row items-center md:items-end justify-between mb-6 sm:mb-8 md:mb-12 gap-3 sm:gap-4 md:gap-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-wider text-center md:text-left">
              PATEK PHILIPPE STRAP
            </h2>
            <div className="flex items-center gap-1 sm:gap-2 text-white/50 text-xs sm:text-sm font-light">
              <span>01</span>
              {Array.from({ length: 3 }, (_, i) => (
                <span key={i} className="w-0.5 sm:w-1 h-2 sm:h-3 md:h-4 bg-white/30 mx-0.5"></span>
              ))}
              <span>04</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
            {watchData.map((watch) => (
              <div
                key={watch.id}
                onClick={() => handleCardClick(watch.id)}
                className="relative bg-black/20 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/10 p-3 sm:p-4 md:p-6 flex flex-col items-center justify-center overflow-hidden group hover:border-white/20 transition-all duration-500 cursor-pointer"
              >
                <div className="absolute top-3 sm:top-4 md:top-6 left-3 sm:left-4 md:left-6 bg-white/15 border border-white/30 text-white px-2 py-1 sm:px-3 sm:py-1 md:px-4 md:py-1.5 rounded-full backdrop-blur-md text-[10px] sm:text-xs font-light tracking-[0.05em]">
                  LIMITED TO <span className="font-medium">{watch.limited}</span>
                </div>
                <Image
                  src={watch.image || "/placeholder.svg?height=300&width=300&query=watch%20image%20fallback"}
                  alt={watch.name}
                  width={300}
                  height={300}
                  quality={60}
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  sizes="(max-width: 640px) 8rem, (max-width: 768px) 12rem, (max-width: 1024px) 16rem, 18rem"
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
                  className="bg-amber-700/70 hover:bg-amber-600/90 text-white px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-full font-light tracking-[0.15em] text-xs sm:text-sm backdrop-blur-sm border border-amber-500/30 transition-all duration-500 hover:scale-105"
                >
                  ADD TO CART
                </AnimatedBuyButton>
              </div>
            ))}
          </div>
        </div>

        {/* Patek Philippe Chain Section */}
        <div className="max-w-[1400px] mx-auto mb-12 sm:mb-16 md:mb-20 lg:mb-24">
          <div className="flex flex-col md:flex-row items-center md:items-end justify-between mb-6 sm:mb-8 md:mb-12 gap-3 sm:gap-4 md:gap-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-wider text-center md:text-left">
              PATEK PHILIPPE CHAIN
            </h2>
            <div className="flex items-center gap-1 sm:gap-2 text-white/50 text-xs sm:text-sm font-light">
              <span>01</span>
              {Array.from({ length: 4 }, (_, i) => (
                <span key={i} className="w-0.5 sm:w-1 h-2 sm:h-3 md:h-4 bg-white/30 mx-0.5"></span>
              ))}
              <span>03</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
            {chainWatchData.map((watch) => (
              <div
                key={watch.id}
                onClick={() => handleCardClick(watch.id)}
                className="relative bg-black/20 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/10 p-3 sm:p-4 md:p-6 flex flex-col items-center justify-center overflow-hidden group hover:border-white/20 transition-all duration-500 cursor-pointer"
              >
                <div className="absolute top-3 sm:top-4 md:top-6 left-3 sm:left-4 md:left-6 bg-white/15 border border-white/30 text-white px-2 py-1 sm:px-3 sm:py-1 md:px-4 md:py-1.5 rounded-full backdrop-blur-md text-[10px] sm:text-xs font-light tracking-[0.05em]">
                  LIMITED TO <span className="font-medium">{watch.limited}</span>
                </div>
                <Image
                  src={watch.image || "/placeholder.svg?height=300&width=300&query=watch%20image%20fallback"}
                  alt={watch.name}
                  width={300}
                  height={300}
                  quality={60}
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  sizes="(max-width: 640px) 8rem, (max-width: 768px) 12rem, (max-width: 1024px) 16rem, 18rem"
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
                  className="bg-yellow-600/70 hover:bg-yellow-500/90 text-white px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-full font-light tracking-[0.15em] text-xs sm:text-sm backdrop-blur-sm border border-yellow-400/30 transition-all duration-500 hover:scale-105"
                >
                  ADD TO CART
                </AnimatedBuyButton>
              </div>
            ))}
          </div>
        </div>

        {/* Rolex Section */}
        <div className="max-w-[1400px] mx-auto mb-12 sm:mb-16 md:mb-20 lg:mb-24">
          <div className="flex flex-col md:flex-row items-center md:items-end justify-between mb-6 sm:mb-8 md:mb-12 gap-3 sm:gap-4 md:gap-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-wider text-center md:text-left">
              ROLEX
            </h2>
            <div className="flex items-center gap-1 sm:gap-2 text-white/50 text-xs sm:text-sm font-light">
              <span>01</span>
              {Array.from({ length: 4 }, (_, i) => (
                <span key={i} className="w-0.5 sm:w-1 h-2 sm:h-3 md:h-4 bg-white/30 mx-0.5"></span>
              ))}
              <span>02</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
            {rolexWatchData.map((watch) => (
              <div
                key={watch.id}
                onClick={() => handleCardClick(watch.id)}
                className="relative bg-black/20 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/10 p-3 sm:p-4 md:p-6 flex flex-col items-center justify-center overflow-hidden group hover:border-white/20 transition-all duration-500 cursor-pointer"
              >
                <div className="absolute top-3 sm:top-4 md:top-6 left-3 sm:left-4 md:left-6 bg-white/15 border border-white/30 text-white px-2 py-1 sm:px-3 sm:py-1 md:px-4 md:py-1.5 rounded-full backdrop-blur-md text-[10px] sm:text-xs font-light tracking-[0.05em]">
                  LIMITED TO <span className="font-medium">{watch.limited}</span>
                </div>
                <Image
                  src={watch.image || "/placeholder.svg?height=300&width=300&query=watch%20image%20fallback"}
                  alt={watch.name}
                  width={300}
                  height={300}
                  quality={60}
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  sizes="(max-width: 640px) 8rem, (max-width: 768px) 12rem, (max-width: 1024px) 16rem, 18rem"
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
                  className="bg-slate-600/70 hover:bg-slate-500/90 text-white px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-full font-light tracking-[0.15em] text-xs sm:text-sm backdrop-blur-sm border border-slate-400/30 transition-all duration-500 hover:scale-105"
                >
                  ADD TO CART
                </AnimatedBuyButton>
              </div>
            ))}
          </div>
        </div>

        {/* Hublot Section */}
        <div id="hublot" className="max-w-[1400px] mx-auto mb-12 sm:mb-16 md:mb-20 lg:mb-24">
          <div className="flex flex-col md:flex-row items-center md:items-end justify-between mb-6 sm:mb-8 md:mb-12 gap-3 sm:gap-4 md:gap-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-wider text-center md:text-left">
              HUBLOT
            </h2>
            <div className="flex items-center gap-1 sm:gap-2 text-white/50 text-xs sm:text-sm font-light">
              <span>01</span>
              {Array.from({ length: 4 }, (_, i) => (
                <span key={i} className="w-0.5 sm:w-1 h-2 sm:h-3 md:h-4 bg-white/30 mx-0.5"></span>
              ))}
              <span>01</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
            {hublotWatchData.map((watch) => (
              <div
                key={watch.id}
                onClick={() => handleCardClick(watch.id)}
                className="relative bg-black/20 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/10 p-3 sm:p-4 md:p-6 flex flex-col items-center justify-center overflow-hidden group hover:border-white/20 transition-all duration-500 cursor-pointer"
              >
                <div className="absolute top-3 sm:top-4 md:top-6 left-3 sm:left-4 md:left-6 bg-white/15 border border-white/30 text-white px-2 py-1 sm:px-3 sm:py-1 md:px-4 md:py-1.5 rounded-full backdrop-blur-md text-[10px] sm:text-xs font-light tracking-[0.05em]">
                  LIMITED TO <span className="font-medium">{watch.limited}</span>
                </div>
                <Image
                  src={watch.image || "/placeholder.svg?height=300&width=300&query=watch%20image%20fallback"}
                  alt={watch.name}
                  width={300}
                  height={300}
                  quality={60}
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  sizes="(max-width: 640px) 8rem, (max-width: 768px) 12rem, (max-width: 1024px) 16rem, 18rem"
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
                  className="bg-orange-700/70 hover:bg-orange-600/90 text-white px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-full font-light tracking-[0.15em] text-xs sm:text-sm backdrop-blur-sm border border-orange-500/30 transition-all duration-500 hover:scale-105"
                >
                  ADD TO CART
                </AnimatedBuyButton>
              </div>
            ))}
          </div>
        </div>

        {/* Maklon Section */}
        <div id="maklon" className="max-w-[1400px] mx-auto mb-12 sm:mb-16 md:mb-20 lg:mb-24">
          <div className="flex flex-col md:flex-row items-center md:items-end justify-between mb-6 sm:mb-8 md:mb-12 gap-3 sm:gap-4 md:gap-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-wider text-center md:text-left">
              MAKLON
            </h2>
            <div className="flex items-center gap-1 sm:gap-2 text-white/50 text-xs sm:text-sm font-light">
              <span>01</span>
              {Array.from({ length: 4 }, (_, i) => (
                <span key={i} className="w-0.5 sm:w-1 h-2 sm:h-3 md:h-4 bg-white/30 mx-0.5"></span>
              ))}
              <span>01</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
            {maklonWatchData.map((watch) => (
              <div
                key={watch.id}
                onClick={() => handleCardClick(watch.id)}
                className="relative bg-black/20 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/10 p-3 sm:p-4 md:p-6 flex flex-col items-center justify-center overflow-hidden group hover:border-white/20 transition-all duration-500 cursor-pointer"
              >
                <div className="absolute top-3 sm:top-4 md:top-6 left-3 sm:left-4 md:left-6 bg-white/15 border border-white/30 text-white px-2 py-1 sm:px-3 sm:py-1 md:px-4 md:py-1.5 rounded-full backdrop-blur-md text-[10px] sm:text-xs font-light tracking-[0.05em]">
                  LIMITED TO <span className="font-medium">{watch.limited}</span>
                </div>
                <Image
                  src={watch.image || "/placeholder.svg?height=300&width=300&query=watch%20image%20fallback"}
                  alt={watch.name}
                  width={300}
                  height={300}
                  quality={60}
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  sizes="(max-width: 640px) 8rem, (max-width: 768px) 12rem, (max-width: 1024px) 16rem, 18rem"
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
                  className="bg-blue-700/70 hover:bg-blue-600/90 text-white px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-full font-light tracking-[0.15em] text-xs sm:text-sm backdrop-blur-sm border border-blue-500/30 transition-all duration-500 hover:scale-105"
                >
                  ADD TO CART
                </AnimatedBuyButton>
              </div>
            ))}
          </div>
        </div>
      </main>
      <AddToCartPopup isVisible={showAddToCartPopup} onClose={() => setShowAddToCartPopup(false)} />
      <Footer /> {/* Added Footer here */}
    </div>
  )
}
