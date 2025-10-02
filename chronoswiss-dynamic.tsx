"use client"

import type React from "react"
import { useCallback } from "react"
import { ShoppingBag, Menu, ChevronLeft, ChevronRight } from "lucide-react" // Added ChevronLeft and ChevronRight icons
import Image from "next/image"
import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { useCart } from "@/context/cart-context"
import Nav from "@/components/nav"
import AddToCartPopup from "@/components/add-to-cart-popup"
import NewArticleCard from "@/components/new-article-card"
import Footer from "@/components/footer"
import AnimatedBuyButton from "@/components/animated-buy-button"
import { useRouter } from "next/navigation"
import LuxuryLoadingScreen from "@/components/luxury-loading-screen" // Added luxury loading screen import

import { useToast } from "@/hooks/use-toast"

interface WatchModel {
  id: string
  name: string
  model: string
  title: string[]
  image: string
  colorScheme:
    | "blue"
    | "bronze"
    | "dark-aura"
    | "classic-green-gold"
    | "iced-silver-black"
    | "dark-steel-blue"
    | "digital-tech"
    | "rose-gold-black" // Added new color schemes
    | "rolex-black-steel"
    | "hublot-rose-black"
    | "classic-blue-steel"
  price?: string
  limitedTo?: string
}

const watchModels: WatchModel[] = [
  {
    id: "aura-black",
    name: "AURA BLACK EDITION",
    model: "CH-AURA-BLK",
    title: ["AURA", "BLACK", "EDITION"],
    image: "/images/aura-watch.png",
    colorScheme: "dark-aura",
    price: "₨1,500",
    limitedTo: "75 PIECES",
  },
  {
    id: "hublot-spirit-chronograph",
    name: "HUBLOT SPIRIT OF BIG BANG CHRONOGRAPH",
    model: "HUB-601.OX.0183.LR",
    title: ["HUBLOT", "SPIRIT OF", "BIG BANG"],
    image: "/images/hublot-spirit-chronograph.png",
    colorScheme: "hublot-rose-black",
    price: "₨5,000",
    limitedTo: "50 PIECES",
  },
  {
    id: "classic-datejust",
    name: "CLASSIC DATEJUST",
    model: "CH-CLASSIC-DJ",
    title: ["CLASSIC", "DATEJUST"],
    image: "/images/classic-watch.png",
    colorScheme: "classic-green-gold",
    price: "₨4,450",
    limitedTo: "UNLIMITED",
  },
  {
    id: "rolex-datejust-diamond",
    name: "ROLEX DATEJUST DIAMOND",
    model: "RLX-126334",
    title: ["ROLEX", "DATEJUST", "DIAMOND"],
    image: "/images/rolex-black-diamond-min.png",
    colorScheme: "rolex-black-steel",
    price: "₨4,450",
    limitedTo: "EXCLUSIVE",
  },
  {
    id: "patek-philippe-black-strap",
    name: "PATEK PHILIPPE NAUTILUS BLACK STRAP",
    model: "PP-5711/1A-015",
    title: ["PATEK PHILIPPE", "BLACK", "STRAP"],
    image: "/images/patek-black-strap.png",
    colorScheme: "dark-aura",
    price: "₨3,950",
    limitedTo: "EXCLUSIVE",
  },
  {
    id: "patek-philippe-blue-strap",
    name: "PATEK PHILIPPE NAUTILUS BLUE STRAP",
    model: "PP-5711/1A-014",
    title: ["PATEK PHILIPPE", "BLUE", "STRAP"],
    image: "/images/patek-philippe-steel-blue.png",
    colorScheme: "dark-steel-blue",
    price: "₨3,950",
    limitedTo: "50 PIECES",
  },
  {
    id: "patek-philippe-green",
    name: "PATEK PHILIPPE NAUTILUS GREEN",
    model: "PP-5711/1A-018",
    title: ["PATEK PHILIPPE", "NAUTILUS", "GREEN"],
    image: "/images/patek-philippe-nautilus.png",
    colorScheme: "classic-green-gold",
    price: "₨3,450",
    limitedTo: "EXCLUSIVE",
  },
  {
    id: "patek-philippe-blue-chain",
    name: "PATEK PHILIPPE NAUTILUS BLUE CHAIN",
    model: "PP-5711/1A-019",
    title: ["PATEK PHILIPPE", "NAUTILUS", "BLUE CHAIN"],
    image: "/images/pp-blue-chain-min.png",
    colorScheme: "classic-blue-steel",
    price: "₨3,450",
    limitedTo: "EXCLUSIVE",
  },
  {
    id: "maklon-digital-futura",
    name: "MAKLON DIGITAL FUTURA",
    model: "MKL-001-DIG",
    title: ["MAKLON", "DIGITAL", "FUTURA"],
    image: "/images/maklon-digital-watch-new.png",
    colorScheme: "digital-tech",
    price: "₨3,850",
    limitedTo: "100 PIECES",
  },
  {
    id: "iced-franck-muller",
    name: "FRANCK MULLER ICED YACHTING",
    model: "FM-ICED-YACHT",
    title: ["FRANCK MULLER", "ICED", "YACHTING"],
    image: "/images/ICED-min.png",
    colorScheme: "iced-silver-black",
    price: "₨5,000",
    limitedTo: "10 PIECES",
  },
]

const newArticleWatches = [
  {
    id: "new-article-watch-1",
    category: "MAKLON",
    title: "MAKLON DIGITAL FUTURA",
    description:
      "Experience the future of timekeeping with our revolutionary Maklon Digital Futura, featuring cutting-edge LED display technology and modern angular design.",
    imageSrc: "/images/maklon-digital-watch-new.png", // Updated to use the new Maklon image
    watchData: {
      id: "new-article-watch-1",
      name: "MAKLON DIGITAL FUTURA",
      model: "MKL-001-DIG",
      image: "/images/maklon-digital-watch-new.png", // Updated to use the new Maklon image
      price: 3850.0, // Updated to PKR - Maklon price
      limitedTo: "100 PIECES",
      strap: "Stainless Steel Bracelet",
      clasp: "Folding Clasp",
      strapSize: "Adjustable",
    },
  },
  {
    id: "new-article-watch-2",
    category: "HUBLOT",
    title: "HUBLOT SPIRIT OF BIG BANG CHRONOGRAPH",
    description:
      "Discover the bold fusion of materials and innovative design with our exclusive Hublot Spirit of Big Bang, featuring a skeletonized movement and rose gold case.",
    imageSrc: "/images/hublot-spirit-chronograph.png", // Updated to use the new Hublot image
    watchData: {
      id: "new-article-watch-2",
      name: "HUBLOT SPIRIT OF BIG BANG CHRONOGRAPH",
      model: "HUB-601.OX.0183.LR",
      image: "/images/hublot-spirit-chronograph.png", // Updated to use the new Hublot image
      price: 5000.0, // Updated to PKR - Hublot price
      limitedTo: "50 PIECES",
      strap: "Black Alligator Leather",
      clasp: "Deployant Buckle",
      strapSize: "M 17 - 20 CM",
    },
  },
  {
    id: "new-article-watch-3",
    category: "PATEK PHILIPPE",
    title: "PATEK PHILIPPE NAUTILUS",
    description:
      "The pinnacle of luxury watchmaking, featuring the iconic Nautilus design and exceptional craftsmanship.",
    imageSrc: "/images/PPBlue.png",
    watchData: {
      id: "new-article-watch-3",
      name: "PATEK PHILIPPE NAUTILUS",
      model: "PP-5711/1R-001",
      image: "/images/PPBlue.png",
      price: 3950.0, // Updated to PKR - Patek Philippe price
      limitedTo: "25 PIECES",
      strap: "Stainless Steel Bracelet",
      clasp: "Fold-over Clasp",
      strapSize: "Adjustable",
    },
  },
]

export default function ChronoswissDynamic() {
  const { addItem, totalItems } = useCart()
  const [showAddToCartPopup, setShowAddToCartPopup] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isAutoRotating, setIsAutoRotating] = useState(true)
  const router = useRouter()
  const { toast } = useToast()

  const [isLoading, setIsLoading] = useState(true)

  // Gate the home loading screen to first visit using localStorage
  useEffect(() => {
    // Skip the loading screen if already preloaded once
    if (typeof window !== "undefined") {
      try {
        const preloaded = window.localStorage.getItem("lamhee_preloaded_v1") === "1"
        if (preloaded) {
          setIsLoading(false)
        }
      } catch {
        // ignore storage errors and proceed with loader
      }
    }
  }, [])

  const handleLoadingComplete = () => {
    // Mark as preloaded so we never show the loader again
    try {
      if (typeof window !== "undefined") {
        window.localStorage.setItem("lamhee_preloaded_v1", "1")
      }
    } catch {
      // ignore storage errors
    }
    setIsLoading(false)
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
  // </CHANGE>

  const [currentWatch, setCurrentWatch] = useState<WatchModel>(watchModels[0])
  const [watchImageKey, setWatchImageKey] = useState(0)

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const watchContainerRef = useRef<HTMLDivElement>(null)

  const [autoPlayPausedByUser, setAutoPlayPausedByUser] = useState(false)
  const autoPlayResumeTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const [progress, setProgress] = useState(0)

  const watchIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const isMountedRef = useRef(true)

  const getCurrentWatchIndex = () => {
    return watchModels.findIndex((watch) => watch.id === currentWatch.id)
  }

  const getPreviousWatch = () => {
    const currentIndex = getCurrentWatchIndex()
    const previousIndex = currentIndex === 0 ? watchModels.length - 1 : currentIndex - 1
    return watchModels[previousIndex]
  }

  const getNextWatch = () => {
    const currentIndex = getCurrentWatchIndex()
    const nextIndex = (currentIndex + 1) % watchModels.length
    return watchModels[nextIndex]
  }

  const goToPreviousWatch = () => {
    const previousWatch = getPreviousWatch()
    handleWatchChange(previousWatch)
  }

  const goToNextWatch = () => {
    const nextWatch = getNextWatch()
    handleWatchChange(nextWatch)
  }

  const handleWatchChange = useCallback(
    (newWatch: WatchModel) => {
      if (newWatch.id === currentWatch.id) return

      if (autoPlayResumeTimeoutRef.current) {
        clearTimeout(autoPlayResumeTimeoutRef.current)
        autoPlayResumeTimeoutRef.current = null
      }
      setAutoPlayPausedByUser(true)

      setIsTransitioning(true)

      setTimeout(() => {
        setCurrentWatch(newWatch)
        setWatchImageKey((prev) => prev + 1)
      }, 300)

      setTimeout(() => {
        setIsTransitioning(false)
      }, 800)

      autoPlayResumeTimeoutRef.current = setTimeout(() => {
        setAutoPlayPausedByUser(false)
        autoPlayResumeTimeoutRef.current = null
      }, 5000)
    },
    [], // Empty dependency array since we don't need to recreate this function
  )

  const handleAddToCart = () => {
    if (currentWatch.price) {
      const priceString = currentWatch.price.replace("₨", "").replace(",", "")
      const priceNumber = Number.parseFloat(priceString)

      if (!isNaN(priceNumber)) {
        addItem({
          id: currentWatch.id,
          name: currentWatch.name,
          model: currentWatch.model,
          image: currentWatch.image,
          price: priceNumber,
          limitedTo: currentWatch.limitedTo,
          strap: "Louisiana Alligator Leather",
          clasp: "Folding Clasp",
          strapSize: "L 19.5 - 23.0 CM",
        })
        setShowAddToCartPopup(true)
        toast({
          title: "Success!",
          description: "Your watch is under the cart. You can check checkout from there.",
          duration: 4000, // 4 seconds auto-dismiss
        })
      }
    }
  }

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!watchContainerRef.current || typeof window === "undefined" || window.innerWidth < 768) return

    const rect = watchContainerRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const mouseX = e.clientX - centerX
    const mouseY = e.clientY - centerY

    const normalizedX = mouseX / (rect.width / 2)
    const normalizedY = mouseY / (rect.height / 2)

    setMousePosition((prev) => {
      if (Math.abs(prev.x - normalizedX) > 0.01 || Math.abs(prev.y - normalizedY) > 0.01) {
        return { x: normalizedX, y: normalizedY }
      }
      return prev
    })
  }, [])

  const handleMouseEnter = () => {
    if (typeof window === "undefined" || window.innerWidth < 768) return
    if (autoPlayResumeTimeoutRef.current) {
      clearTimeout(autoPlayResumeTimeoutRef.current)
      autoPlayResumeTimeoutRef.current = null
    }
    setIsHovering(true)
    setAutoPlayPausedByUser(true)
  }

  const handleMouseLeave = () => {
    if (typeof window === "undefined" || window.innerWidth < 768) return
    setIsHovering(false)
    setMousePosition({ x: 0, y: 0 })
    if (!autoPlayResumeTimeoutRef.current) {
      autoPlayResumeTimeoutRef.current = setTimeout(() => {
        if (isMountedRef.current) {
          setAutoPlayPausedByUser(false)
          autoPlayResumeTimeoutRef.current = null
        }
      }, 1000)
    }
  }

  useEffect(() => {
    // Clear existing intervals
    if (watchIntervalRef.current) {
      clearInterval(watchIntervalRef.current)
      watchIntervalRef.current = null
    }
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current)
      progressIntervalRef.current = null
    }

    if (isHovering || autoPlayPausedByUser) {
      if (isMountedRef.current) {
        setProgress(0)
      }
      return
    }

    // Reset progress when starting auto-play
    if (isMountedRef.current) {
      setProgress(0)
    }

    // Set up watch rotation interval
    watchIntervalRef.current = setInterval(() => {
      if (!isMountedRef.current) return

      setCurrentWatch((prevWatch) => {
        const currentIndex = watchModels.findIndex((watch) => watch.id === prevWatch.id)
        const nextIndex = (currentIndex + 1) % watchModels.length
        const nextWatch = watchModels[nextIndex]

        // Update watch image key when watch changes
        if (isMountedRef.current) {
          setWatchImageKey((prev) => prev + 1)
        }

        return nextWatch
      })
    }, 5000)

    // Set up progress interval
    progressIntervalRef.current = setInterval(() => {
      if (!isMountedRef.current) return

      setProgress((prev) => {
        if (prev >= 100) {
          return 0
        }
        return prev + 100 / 50
      })
    }, 100)

    return () => {
      if (watchIntervalRef.current) {
        clearInterval(watchIntervalRef.current)
        watchIntervalRef.current = null
      }
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current)
        progressIntervalRef.current = null
      }
    }
  }, [isHovering, autoPlayPausedByUser])

  useEffect(() => {
    isMountedRef.current = true

    return () => {
      isMountedRef.current = false
      if (autoPlayResumeTimeoutRef.current) {
        clearTimeout(autoPlayResumeTimeoutRef.current)
      }
      if (watchIntervalRef.current) {
        clearInterval(watchIntervalRef.current)
      }
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current)
      }
    }
  }, [])

  if (isLoading) {
    return <LuxuryLoadingScreen onLoadingComplete={handleLoadingComplete} />
  }

  const getBackgroundClasses = () => {
    const baseTransition = "transition-all duration-[1500ms] ease-in-out"

    if (currentWatch.colorScheme === "bronze") {
      return (
        <>
          <div
            className={`absolute inset-0 bg-gradient-to-br from-amber-900 via-stone-900 to-black ${baseTransition}`}
          ></div>
          <div
            className={`absolute -top-20 md:-top-40 -left-20 md:-left-40 w-48 h-48 md:w-96 md:h-96 bg-gradient-radial from-amber-400 via-orange-600 to-transparent opacity-60 blur-3xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-10 md:top-20 left-10 md:left-20 w-40 h-40 md:w-80 md:h-80 bg-gradient-radial from-orange-500 via-amber-700 to-transparent opacity-40 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-16 md:top-32 left-16 md:left-32 w-16 h-16 md:w-32 md:h-32 bg-gradient-radial from-white/10 via-amber-200 to-transparent opacity-25 blur-xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/2 left-10 md:left-20 w-12 h-12 md:w-24 md:h-24 bg-gradient-radial from-white/5 via-amber-200/5 to-transparent opacity-15 blur-lg ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/3 right-1/4 w-32 h-32 md:w-64 md:h-64 bg-gradient-radial from-amber-600 via-stone-800 to-transparent opacity-30 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-br from-transparent via-black/30 to-black/70 ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-b from-amber-900/10 via-transparent to-black/80 ${baseTransition}`}
          ></div>
        </>
      )
    } else if (currentWatch.colorScheme === "dark-aura") {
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
    } else if (currentWatch.colorScheme === "classic-green-gold") {
      return (
        <>
          <div className={`absolute inset-0 bg-black ${baseTransition}`}></div>
          <div
            className={`absolute -top-20 md:-top-40 -left-20 md:-left-40 w-48 h-48 md:w-96 md:h-96 bg-gradient-radial from-green-400 via-yellow-500 to-transparent opacity-60 blur-3xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-10 md:top-20 left-10 md:left-20 w-40 h-40 md:w-80 md:h-80 bg-gradient-radial from-yellow-400 via-green-700 to-transparent opacity-40 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-16 md:top-32 left-16 md:left-32 w-16 h-16 md:w-32 md:h-32 bg-gradient-radial from-white/10 via-green-200/10 to-transparent opacity-25 blur-xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/2 left-10 md:left-20 w-12 h-12 md:w-24 md:h-24 bg-gradient-radial from-white/5 via-yellow-200/5 to-transparent opacity-15 blur-lg ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/3 right-1/4 w-32 h-32 md:w-64 md:h-64 bg-gradient-radial from-yellow-600 via-green-800 to-transparent opacity-30 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-br from-transparent via-black/40 to-black/80 ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-b from-green-900/10 via-transparent to-black/90 ${baseTransition}`}
          ></div>
        </>
      )
    } else if (currentWatch.colorScheme === "iced-silver-black") {
      return (
        <>
          <div className={`absolute inset-0 bg-black ${baseTransition}`}></div>
          <div
            className={`absolute -top-20 md:-top-40 -left-20 md:-left-40 w-48 h-48 md:w-96 md:h-96 bg-gradient-radial from-gray-600 via-gray-800 to-transparent opacity-60 blur-3xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-10 md:top-20 left-10 md:left-20 w-40 h-40 md:w-80 md:h-80 bg-gradient-radial from-gray-700 via-black to-transparent opacity-40 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-16 md:top-32 left-16 md:left-32 w-16 h-16 md:w-32 md:h-32 bg-gradient-radial from-white/15 via-gray-400/10 to-transparent opacity-25 blur-xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/2 left-10 md:left-20 w-12 h-12 md:w-24 md:h-24 bg-gradient-radial from-white/10 via-gray-300/5 to-transparent opacity-15 blur-lg ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/3 right-1/4 w-32 h-32 md:w-64 md:h-64 bg-gradient-radial from-gray-500 via-gray-700 to-transparent opacity-30 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-br from-transparent via-black/50 to-black/90 ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-b from-gray-900/20 via-transparent to-black/90 ${baseTransition}`}
          ></div>
        </>
      )
    } else if (currentWatch.colorScheme === "dark-steel-blue") {
      return (
        <>
          <div className={`absolute inset-0 bg-black ${baseTransition}`}></div>
          <div
            className={`absolute -top-20 md:-top-40 -left-20 md:-left-40 w-48 h-48 md:w-96 md:h-96 bg-gradient-radial from-slate-600 via-blue-900 to-transparent opacity-60 blur-3xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-10 md:top-20 left-10 md:left-20 w-40 h-40 md:w-80 md:h-80 bg-gradient-radial from-blue-800 via-slate-900 to-transparent opacity-40 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-16 md:top-32 left-16 md:left-32 w-16 h-16 md:w-32 md:h-32 bg-gradient-radial from-white/10 via-slate-400/10 to-transparent opacity-25 blur-xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/2 left-10 md:left-20 w-12 h-12 md:w-24 md:h-24 bg-gradient-radial from-white/5 via-blue-300/5 to-transparent opacity-15 blur-lg ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/3 right-1/4 w-32 h-32 md:w-64 md:h-64 bg-gradient-radial from-slate-700 via-blue-900 to-transparent opacity-30 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-br from-transparent via-black/40 to-black/80 ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-b from-slate-900/10 via-transparent to-black/90 ${baseTransition}`}
          ></div>
        </>
      )
    } else if (currentWatch.colorScheme === "digital-tech") {
      // New color scheme for Maklon Digital Futura - tech/digital aesthetic
      return (
        <>
          <div className={`absolute inset-0 bg-black ${baseTransition}`}></div>
          <div
            className={`absolute -top-20 md:-top-40 -left-20 md:-left-40 w-48 h-48 md:w-96 md:h-96 bg-gradient-radial from-cyan-400 via-blue-600 to-transparent opacity-70 blur-3xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-10 md:top-20 left-10 md:left-20 w-40 h-40 md:w-80 md:h-80 bg-gradient-radial from-blue-500 via-cyan-800 to-transparent opacity-50 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-16 md:top-32 left-16 md:left-32 w-16 h-16 md:w-32 md:h-32 bg-gradient-radial from-white/20 via-cyan-300/15 to-transparent opacity-30 blur-xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/2 left-10 md:left-20 w-12 h-12 md:w-24 md:h-24 bg-gradient-radial from-cyan-200/15 via-blue-400/10 to-transparent opacity-20 blur-lg ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/3 right-1/4 w-32 h-32 md:w-64 md:h-64 bg-gradient-radial from-blue-600 via-cyan-900 to-transparent opacity-40 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-br from-transparent via-blue-900/30 to-black/80 ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-b from-cyan-900/15 via-transparent to-black/90 ${baseTransition}`}
          ></div>
        </>
      )
    } else if (currentWatch.colorScheme === "rose-gold-black") {
      // New color scheme for Hublot Spirit - rose gold and black aesthetic
      return (
        <>
          <div className={`absolute inset-0 bg-black ${baseTransition}`}></div>
          <div
            className={`absolute -top-20 md:-top-40 -left-20 md:-left-40 w-48 h-48 md:w-96 md:h-96 bg-gradient-radial from-rose-400 via-orange-600 to-transparent opacity-65 blur-3xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-10 md:top-20 left-10 md:left-20 w-40 h-40 md:w-80 md:h-80 bg-gradient-radial from-orange-500 via-rose-800 to-transparent opacity-45 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-16 md:top-32 left-16 md:left-32 w-16 h-16 md:w-32 md:h-32 bg-gradient-radial from-white/15 via-rose-300/10 to-transparent opacity-25 blur-xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/2 left-10 md:left-20 w-12 h-12 md:w-24 md:h-24 bg-gradient-radial from-rose-200/10 via-orange-300/5 to-transparent opacity-15 blur-lg ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/3 right-1/4 w-32 h-32 md:w-64 md:h-64 bg-gradient-radial from-rose-600 via-orange-900 to-transparent opacity-35 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-br from-transparent via-rose-900/25 to-black/85 ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-b from-orange-900/10 via-transparent to-black/90 ${baseTransition}`}
          ></div>
        </>
      )
    } else if (currentWatch.colorScheme === "rolex-black-steel") {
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
    } else if (currentWatch.colorScheme === "hublot-rose-black") {
      return (
        <>
          <div className={`absolute inset-0 bg-black ${baseTransition}`}></div>
          <div
            className={`absolute -top-20 md:-top-40 -left-20 md:-left-40 w-48 h-48 md:w-96 md:h-96 bg-gradient-radial from-rose-400 via-orange-600 to-transparent opacity-65 blur-3xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-10 md:top-20 left-10 md:left-20 w-40 h-40 md:w-80 md:h-80 bg-gradient-radial from-orange-500 via-rose-800 to-transparent opacity-45 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-16 md:top-32 left-16 md:left-32 w-16 h-16 md:w-32 md:h-32 bg-gradient-radial from-white/15 via-rose-300/10 to-transparent opacity-25 blur-xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/2 left-10 md:left-20 w-12 h-12 md:w-24 md:h-24 bg-gradient-radial from-rose-200/10 via-orange-300/5 to-transparent opacity-15 blur-lg ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/3 right-1/4 w-32 h-32 md:w-64 md:h-64 bg-gradient-radial from-rose-600 via-orange-900 to-transparent opacity-35 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-br from-transparent via-rose-900/25 to-black/85 ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-b from-orange-900/10 via-transparent to-black/90 ${baseTransition}`}
          ></div>
        </>
      )
    } else if (currentWatch.colorScheme === "classic-blue-steel") {
      return (
        <>
          <div className={`absolute inset-0 bg-black ${baseTransition}`}></div>
          <div
            className={`absolute -top-20 md:-top-40 -left-20 md:-left-40 w-48 h-48 md:w-96 md:h-96 bg-gradient-radial from-blue-400 via-blue-600 to-transparent opacity-80 blur-3xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-10 md:top-20 left-10 md:left-20 w-40 h-40 md:w-80 md:h-80 bg-gradient-radial from-blue-400 via-blue-600 to-transparent opacity-60 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-16 md:top-32 left-16 md:left-32 w-16 h-16 md:w-32 md:h-32 bg-gradient-radial from-white via-cyan-200 to-transparent opacity-30 blur-xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/2 left-10 md:left-20 w-12 h-12 md:w-24 md:h-24 bg-gradient-radial from-white via-blue-200 to-transparent opacity-20 blur-lg ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/3 right-1/4 w-32 h-32 md:w-64 md:h-64 bg-gradient-radial from-blue-600 via-blue-800 to-transparent opacity-40 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-br from-transparent via-black/20 to-black/60 ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-b from-blue-900/10 via-transparent to-black/80 ${baseTransition}`}
          ></div>
        </>
      )
    } else {
      return (
        <>
          <div className={`absolute inset-0 bg-black ${baseTransition}`}></div>
          <div
            className={`absolute -top-20 md:-top-40 -left-20 md:-left-40 w-48 h-48 md:w-96 md:h-96 bg-gradient-radial from-cyan-400 via-blue-500 to-transparent opacity-80 blur-3xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-10 md:top-20 left-10 md:left-20 w-40 h-40 md:w-80 md:h-80 bg-gradient-radial from-blue-400 via-blue-600 to-transparent opacity-60 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-16 md:top-32 left-16 md:left-32 w-16 h-16 md:w-32 md:h-32 bg-gradient-radial from-white via-cyan-200 to-transparent opacity-30 blur-xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/2 left-10 md:left-20 w-12 h-12 md:w-24 md:h-24 bg-gradient-radial from-white via-blue-200 to-transparent opacity-20 blur-lg ${baseTransition}`}
          ></div>
          <div
            className={`absolute top-1/3 right-1/4 w-32 h-32 md:w-64 md:h-64 bg-gradient-radial from-blue-600 via-blue-800 to-transparent opacity-40 blur-2xl ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-br from-transparent via-black/20 to-black/60 ${baseTransition}`}
          ></div>
          <div
            className={`absolute inset-0 bg-gradient-to-b from-blue-900/10 via-transparent to-black/80 ${baseTransition}`}
          ></div>
        </>
      )
    }
  }

  const getBadgeColors = () => {
    if (currentWatch.colorScheme === "bronze") {
      return {
        limited: "bg-amber-500/15 border-amber-400/40 text-amber-300",
        available: "bg-orange-500/15 border-orange-400/40 text-orange-300",
      }
    } else if (currentWatch.colorScheme === "dark-aura") {
      return {
        limited: "bg-gray-700/15 border-gray-600/40 text-gray-400",
        available: "bg-gray-800/15 border-gray-700/40 text-gray-500",
      }
    } else if (currentWatch.colorScheme === "classic-green-gold") {
      return {
        limited: "bg-green-700/15 border-green-600/40 text-green-400",
        available: "bg-yellow-700/15 border-yellow-600/40 text-yellow-500",
      }
    } else if (currentWatch.colorScheme === "iced-silver-black") {
      return {
        limited: "bg-gray-600/15 border-gray-500/40 text-gray-400",
        available: "bg-white/15 border-white/40 text-white/70",
      }
    } else if (currentWatch.colorScheme === "dark-steel-blue") {
      return {
        limited: "bg-slate-700/15 border-slate-600/40 text-slate-400",
        available: "bg-blue-800/15 border-blue-700/40 text-blue-500",
      }
    } else if (currentWatch.colorScheme === "digital-tech") {
      return {
        limited: "bg-cyan-700/15 border-cyan-600/40 text-cyan-400",
        available: "bg-blue-700/15 border-blue-600/40 text-blue-400",
      }
    } else if (currentWatch.colorScheme === "rose-gold-black") {
      return {
        limited: "bg-rose-700/15 border-rose-600/40 text-rose-400",
        available: "bg-orange-700/15 border-orange-600/40 text-orange-400",
      }
    } else if (currentWatch.colorScheme === "rolex-black-steel") {
      return {
        limited: "bg-gray-700/15 border-gray-600/40 text-gray-400",
        available: "bg-gray-800/15 border-gray-700/40 text-gray-500",
      }
    } else if (currentWatch.colorScheme === "hublot-rose-black") {
      return {
        limited: "bg-rose-700/15 border-rose-600/40 text-rose-400",
        available: "bg-orange-700/15 border-orange-600/40 text-orange-400",
      }
    } else if (currentWatch.colorScheme === "classic-blue-steel") {
      return {
        limited: "bg-blue-700/15 border-blue-600/40 text-blue-400",
        available: "bg-cyan-700/15 border-cyan-600/40 text-cyan-400",
      }
    } else {
      return {
        limited: "bg-teal-500/15 border-teal-400/40 text-teal-300",
        available: "bg-blue-500/15 border-blue-400/40 text-blue-300",
      }
    }
  }

  const getButtonColors = () => {
    if (currentWatch.colorScheme === "bronze") {
      return "bg-amber-600/70 hover:bg-amber-600/90 border-amber-400/30"
    } else if (currentWatch.colorScheme === "dark-aura") {
      return "bg-gray-700/70 hover:bg-gray-700/90 border-gray-600/30"
    } else if (currentWatch.colorScheme === "classic-green-gold") {
      return "bg-green-700/70 hover:bg-green-700/90 border-green-600/30"
    } else if (currentWatch.colorScheme === "iced-silver-black") {
      return "bg-gray-700/70 hover:bg-gray-700/90 border-gray-600/30"
    } else if (currentWatch.colorScheme === "dark-steel-blue") {
      return "bg-slate-700/70 hover:bg-slate-700/90 border-slate-600/30"
    } else if (currentWatch.colorScheme === "digital-tech") {
      return "bg-cyan-700/70 hover:bg-cyan-700/90 border-cyan-600/30"
    } else if (currentWatch.colorScheme === "rose-gold-black") {
      return "bg-rose-700/70 hover:bg-rose-700/90 border-rose-600/30"
    } else if (currentWatch.colorScheme === "rolex-black-steel") {
      return "bg-gray-700/70 hover:bg-gray-700/90 border-gray-600/30"
    } else if (currentWatch.colorScheme === "hublot-rose-black") {
      return "bg-rose-700/70 hover:bg-rose-700/90 border-rose-600/30"
    } else if (currentWatch.colorScheme === "classic-blue-steel") {
      return "bg-blue-700/70 hover:bg-blue-700/90 border-blue-600/30"
    } else {
      return "bg-blue-600/70 hover:bg-blue-600/90 border-blue-400/30"
    }
  }

  const badgeColors = getBadgeColors()

  const parallaxIntensity = 15
  const glowParallaxIntensity = 25

  const watchTransform =
    isHovering && typeof window !== "undefined" && window.innerWidth >= 768
      ? `translate3d(${mousePosition.x * parallaxIntensity}px, ${mousePosition.y * parallaxIntensity}px, 0) rotateY(${mousePosition.x * 5}deg) rotateX(${-mousePosition.y * 5}deg) scale(1.05)`
      : "translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg) scale(1)"

  const glowTransform =
    isHovering && typeof window !== "undefined" && window.innerWidth >= 768
      ? `translate3d(${mousePosition.x * glowParallaxIntensity}px, ${mousePosition.y * glowParallaxIntensity}px, 0) scale(${1.3 + Math.abs(mousePosition.x) * 0.1})`
      : "translate3d(0, 0, 0) scale(1.25)"

  return (
    <div className="min-h-screen relative overflow-hidden animate-fade-in">
      {" "}
      {/* Re-added min-h-screen */}
      {/* Dynamic Background with smooth transitions */}
      <div
        className={`absolute inset-0 transition-all duration-[1500ms] ease-in-out ${isTransitioning ? "scale-105 blur-sm" : "scale-100 blur-0"}`}
      >
        {getBackgroundClasses()}
      </div>
      {/* Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between px-4 md:px-8 lg:px-16 py-4 md:py-6 lg:py-8">
        {/* Left section: Brand and Menu */}
        <div className="flex items-center gap-4 md:gap-8">
          <div className="text-lg md:text-xl lg:text-2xl font-normal tracking-[0.15em] text-white">LAMHEE</div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden">
            <Menu className="w-5 h-5 md:w-6 md:h-6 text-white/80" />
          </button>
        </div>

        {/* Center navigation - Hidden on mobile, shown in mobile menu */}
        <div className="hidden md:block">
          <Nav />
        </div>

        {/* Right section: Shopping Bag */}
        <div className="flex items-center gap-4 md:gap-6">
          <Link
            href="/cart"
            aria-label="Open cart"
            className="relative inline-flex items-center justify-center p-1 rounded focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            <ShoppingBag className="w-5 h-5 md:w-6 md:h-6 text-white/70 group-hover:text-white" />
            <span className="absolute -top-2 -right-2 bg-white text-black text-xs rounded-full w-4 h-4 md:w-5 md:h-5 flex items-center justify-center font-medium">
              {totalItems}
            </span>
          </Link>
        </div>
      </header>
      {/* Mobile Menu */}
      {/* make overlay fully opaque and improve spacing to prevent underlying dots bleeding through */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black md:hidden">
          <div className="flex flex-col items-center justify-start pt-32 min-h-[67vh] gap-12 text-white">
            <button onClick={() => setIsMobileMenuOpen(false)} className="absolute top-6 right-6">
              <div className="w-6 h-6 relative">
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white rotate-45 transform -translate-y-1/2"></div>
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white -rotate-45 transform -translate-y-1/2"></div>
              </div>
            </button>
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-light tracking-wider">
              HOME
            </Link>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false)
                const categoriesSection = document.getElementById("categories")
                if (categoriesSection) {
                  categoriesSection.scrollIntoView({ behavior: "smooth" })
                }
              }}
              className="text-2xl font-light tracking-wider"
            >
              WATCHES
            </button>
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
      {/* </CHANGE> */}
      {/* Dynamic Badges */}
      <div className="absolute top-16 md:top-20 lg:top-24 xl:top-32 left-2 md:left-4 lg:left-8 xl:left-16 z-20"></div>
      <div className="absolute top-16 md:top-20 lg:top-24 xl:top-32 right-2 md:right-4 lg:right-8 xl:right-16 z-20"></div>
      {/* Main Content */}
      <main className="relative z-10 px-2 sm:px-4 md:px-8 lg:px-16 py-6 sm:py-8 md:py-12 lg:py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between max-w-[1400px] mx-auto gap-6 sm:gap-8 lg:gap-0">
          {/* Left Content with smooth text transitions */}
          <div className="flex-1 max-w-md text-center lg:text-left order-2 lg:order-1 px-2 sm:px-0">
            <div
              className={`text-xs sm:text-sm text-white/50 mb-3 sm:mb-4 md:mb-6 lg:mb-8 tracking-[0.2em] font-light transition-all duration-500 ease-out ${
                isTransitioning ? "opacity-0 translate-x-4" : "opacity-100 translate-x-0"
              }`}
            >
              {currentWatch.model}
            </div>

            <h1
              className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-[4.5rem] font-light leading-[0.9] mb-3 sm:mb-4 md:mb-6 lg:mb-8 text-white transition-all duration-700 ease-out delay-100 ${
                isTransitioning ? "opacity-0 translate-x-8" : "opacity-100 translate-x-0"
              }`}
            >
              {currentWatch.title.map((line, index) => (
                <span key={index} className="inline-block transition-all duration-500 ease-out">
                  {line}
                  {index < currentWatch.title.length - 1 && <br />}
                </span>
              ))}
            </h1>

            {currentWatch.price && (
              <div
                className={`text-lg sm:text-xl md:text-2xl font-light text-white/80 mb-4 sm:mb-6 md:mb-8 transition-all duration-500 ease-out delay-200 ${
                  isTransitioning ? "opacity-0 translate-x-4" : "opacity-100 translate-x-0"
                }`}
              >
                {currentWatch.price}
              </div>
            )}

            <AnimatedBuyButton
              onClick={handleAddToCart}
              className={`${getButtonColors()} text-white px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-full font-light tracking-[0.15em] text-xs sm:text-sm backdrop-blur-sm transition-all duration-700 ease-out delay-300 hover:scale-105 ${
                isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
              }`}
            >
              {currentWatch.price ? "ADD TO CART" : "FIND OUT MORE"}
            </AnimatedBuyButton>
          </div>

          {/* Center Watch Image with advanced transitions */}
          <div className="flex-1 flex justify-center relative order-1 lg:order-2">
            <div
              ref={watchContainerRef}
              className="relative cursor-pointer"
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              style={{ perspective: "1000px" }}
            >
              {/* Dynamic glow effect behind watch */}
              <div
                className={`absolute inset-0 blur-3xl transition-all duration-1000 ease-out ${
                  currentWatch.colorScheme === "bronze"
                    ? "bg-gradient-radial from-amber-400/20 via-orange-400/10 to-transparent opacity-60"
                    : currentWatch.colorScheme === "dark-aura"
                      ? "bg-gradient-radial from-gray-400/20 via-gray-600/10 to-transparent opacity-60"
                      : currentWatch.colorScheme === "classic-green-gold"
                        ? "bg-gradient-radial from-green-400/20 via-yellow-400/10 to-transparent opacity-60"
                        : currentWatch.colorScheme === "iced-silver-black"
                          ? "bg-gradient-radial from-gray-400/20 via-gray-600/10 to-transparent opacity-60"
                          : currentWatch.colorScheme === "dark-steel-blue"
                            ? "bg-gradient-radial from-slate-400/20 via-blue-600/10 to-transparent opacity-60"
                            : currentWatch.colorScheme === "digital-tech"
                              ? "bg-gradient-radial from-cyan-400/20 via-blue-600/10 to-transparent opacity-60"
                              : currentWatch.colorScheme === "rose-gold-black"
                                ? "bg-gradient-radial from-rose-400/20 via-orange-600/10 to-transparent opacity-60"
                                : "bg-gradient-radial from-blue-400/20 via-teal-400/10 to-transparent opacity-60"
                } ${isTransitioning ? "scale-110 opacity-30" : "opacity-60"}`}
                style={{
                  transform: glowTransform,
                  transition: isHovering ? "transform 0.1s ease-out" : "transform 0.8s ease-out",
                }}
              ></div>

              {/* Additional floating glow elements */}
              <div
                className={`absolute inset-0 blur-2xl transition-all duration-1000 ease-out ${
                  currentWatch.colorScheme === "bronze"
                    ? "bg-gradient-radial from-amber-300/10 via-transparent to-transparent"
                    : currentWatch.colorScheme === "dark-aura"
                      ? "bg-gradient-radial from-gray-300/10 via-transparent to-transparent"
                      : currentWatch.colorScheme === "classic-green-gold"
                        ? "bg-gradient-radial from-green-300/10 via-transparent to-transparent"
                        : currentWatch.colorScheme === "iced-silver-black"
                          ? "bg-gradient-radial from-gray-300/10 via-transparent to-transparent"
                          : currentWatch.colorScheme === "dark-steel-blue"
                            ? "bg-gradient-radial from-slate-300/10 via-transparent to-transparent"
                            : currentWatch.colorScheme === "digital-tech"
                              ? "bg-gradient-radial from-cyan-300/10 via-transparent to-transparent"
                              : currentWatch.colorScheme === "rose-gold-black"
                                ? "bg-gradient-radial from-rose-300/10 via-transparent to-transparent"
                                : "bg-gradient-radial from-cyan-300/10 via-transparent to-transparent"
                } ${isTransitioning ? "scale-105 opacity-20" : "opacity-30"}`}
                style={{
                  transform:
                    isHovering && typeof window !== "undefined" && window.innerWidth >= 768
                      ? `translate3d(${mousePosition.x * -10}px, ${mousePosition.y * -10}px, 0) scale(1.1)`
                      : "translate3d(0, 0, 0) scale(1)",
                  transition: isHovering ? "transform 0.15s ease-out" : "transform 0.8s ease-out",
                }}
              ></div>

              {/* Watch Image with smooth fade and scale transition - Mobile optimized */}
              <div
                className={`relative z-10 transition-all duration-700 ease-out ${
                  isTransitioning ? "opacity-0 scale-90 rotate-2" : "opacity-100 scale-100 rotate-0"
                }`}
                style={{
                  transform: watchTransform,
                  transition: isHovering
                    ? "transform 0.1s ease-out"
                    : isTransitioning
                      ? "transform 0.7s ease-out, opacity 0.7s ease-out"
                      : "transform 0.8s ease-out",
                  transformStyle: "preserve-3d",
                }}
              >
                <Image
                  key={watchImageKey}
                  src={currentWatch.image || "/placeholder.svg"}
                  alt={currentWatch.name}
                  width={650}
                  height={650}
                  className="drop-shadow-2xl w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px] xl:w-[580px] xl:h-[580px] 2xl:w-[650px] 2xl:h-[650px] object-contain"
                  priority
                />

                {/* Reflection effect */}
                {isHovering && typeof window !== "undefined" && window.innerWidth >= 768 && (
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent rounded-full opacity-0 animate-pulse"
                    style={{
                      animationDuration: "2s",
                      opacity: Math.abs(mousePosition.x) * 0.1 + Math.abs(mousePosition.y) * 0.1,
                    }}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Right Content - Video Preview with transitions */}
          <div className="flex-1 flex justify-center lg:justify-end order-3"></div>
        </div>

        {/* Enhanced Interactive Timeline */}
        <div className="flex flex-col md:flex-row items-center justify-between max-w-[1400px] mx-auto mt-12 md:mt-16 lg:mt-16 gap-4 md:gap-0">
          {/* Left Product - Previous Watch */}
          <div className="flex items-center gap-3 md:gap-4 text-xs md:text-sm text-white/60 order-2 md:order-1">
            <button
              onClick={goToPreviousWatch}
              disabled={isTransitioning}
              className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 border border-white/20 rounded-full flex items-center justify-center backdrop-blur-sm hover:border-white/40 hover:bg-white/10 transition-all duration-300 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-white/70" />
            </button>
            <span className="tracking-[0.1em] font-light hidden sm:inline">{getPreviousWatch().name}</span>
            <span className="tracking-[0.1em] font-light sm:hidden">
              {getPreviousWatch().name.split(" ").slice(0, 2).join(" ")}
            </span>
          </div>

          <div className="flex flex-col items-center gap-2 md:gap-4 order-1 md:order-2">
            <div className="flex items-center gap-2 md:gap-3">
              {watchModels.map((watch) => (
                <button
                  key={watch.id}
                  onClick={() => handleWatchChange(watch)}
                  disabled={isTransitioning}
                  className={`rounded-full transition-all duration-500 hover:scale-125 focus:outline-none focus:ring-2 focus:ring-white/50 disabled:cursor-not-allowed relative ${
                    currentWatch.id === watch.id
                      ? "w-3 h-3 md:w-4 md:h-4 bg-white shadow-lg shadow-white/25"
                      : "w-2 h-2 md:w-2.5 md:h-2.5 bg-white/40 hover:bg-white/60"
                  }`}
                >
                  {/* Progress ring for active slide */}
                  {currentWatch.id === watch.id && !isHovering && !autoPlayPausedByUser && (
                    <div className="absolute inset-0 rounded-full">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 16 16">
                        <circle cx="8" cy="8" r="7" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                        <circle
                          cx="8"
                          cy="8"
                          r="7"
                          fill="none"
                          stroke="white"
                          strokeWidth="1"
                          strokeDasharray="43.98"
                          strokeDashoffset={43.98 - (43.98 * progress) / 100}
                          className="transition-all duration-100 ease-linear"
                        />
                      </svg>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Right Product - Next Watch */}
          <div className="flex items-center gap-3 md:gap-4 text-xs md:text-sm text-white/60 order-3">
            <span className="tracking-[0.1em] font-light hidden sm:inline">{getNextWatch().name}</span>
            <span className="tracking-[0.1em] font-light sm:hidden">
              {getNextWatch().name.split(" ").slice(0, 2).join(" ")}
            </span>
            <button
              onClick={goToNextWatch}
              disabled={isTransitioning}
              className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 border border-white/20 rounded-full flex items-center justify-center backdrop-blur-sm hover:border-white/40 hover:bg-white/10 transition-all duration-300 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-white/70" />
            </button>
          </div>
        </div>

        {/* Category Section */}
        <div id="categories" className="max-w-[1400px] mx-auto mt-16 md:mt-20 lg:mt-24 text-center">
          <h2 className="text-2xl md:text-3xl font-light text-white mb-8 md:mb-12 tracking-wider">CATEGORIES</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            {["Aura", "Classics", "ICED"].map((category) => (
              <Link
                href={category === "Aura" ? "/watch/aura" : category === "Classics" ? "/watch/classics" : "/watch/iced"}
                key={category}
              >
                <div
                  className="relative w-full h-40 md:h-48 lg:h-48 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10 cursor-pointer
                         transform-gpu transition-all duration-500 ease-out group
                         hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/30 hover:border-white/30
                         hover:rotate-x-[2deg] hover:rotate-y-[2deg]" // Subtle 3D tilt on hover
                  style={{ transformStyle: "preserve_3d" }} // Enable 3D transforms for children
                >
                  <Image
                    src={
                      category.toLowerCase() === "aura"
                        ? "/images/aura-watch.png"
                        : category.toLowerCase() === "classics"
                          ? "/images/classic-watch.png"
                          : category.toLowerCase() === "iced"
                            ? "/images/ICED-min.png"
                            : "/placeholder.svg?height=192&width=320&query=iced out diamond watch"
                    }
                    alt={category}
                    width={320}
                    height={192}
                    className="object-cover w-full h-full group-hover:scale-115 transition-transform duration-700 transform-gpu"
                    style={{ transform: "translateZ(10px)" }} // Push image forward in 3D space on hover
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                  <span className="absolute bottom-3 md:bottom-4 left-3 md:left-4 text-white text-lg md:text-xl font-light tracking-wider z-10">
                    {category}
                  </span>
                  {/* Subtle inner glow on hover */}
                  <div
                    className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: "radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%)",
                    }}
                  ></div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* New Articles Section */}
        <div className="max-w-[1400px] mx-auto mt-16 md:mt-20 lg:mt-24 text-center">
          <h2 className="text-2xl md:text-3xl font-light text-white mb-8 md:mb-12 tracking-wider">NEW ARTICLES</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            {newArticleWatches.map((article) => (
              <NewArticleCard
                key={article.id}
                category={article.category}
                title={article.title}
                description={article.description}
                imageSrc={article.imageSrc}
                watchData={article.watchData}
              />
            ))}
          </div>
        </div>
      </main>
      <AddToCartPopup isVisible={showAddToCartPopup} onClose={() => setShowAddToCartPopup(false)} />
      <Footer /> {/* Re-added Footer here */}
      {/* Color Scheme Styles */}
      <style jsx>{`
        .color-scheme-dark-aura {
          --primary-color: #1a1a2e;
          --secondary-color: #16213e;
          --accent-color: #0f3460;
          --text-color: #e94560;
          --bg-gradient: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
        }
        .color-scheme-classic-green-gold {
          --primary-color: #1a4d3a;
          --secondary-color: #2d5a3d;
          --accent-color: #d4af37;
          --text-color: #f0f8e8;
          --bg-gradient: linear-gradient(135deg, #1a4d3a 0%, #2d5a3d 50%, #d4af37 100%);
        }
        .color-scheme-rolex-black-steel { /* Added new color scheme for Rolex black dial */
          --primary-color: #1a1a1a;
          --secondary-color: #2a2a2a;
          --accent-color: #c0c0c0;
          --text-color: #ffffff;
          --bg-gradient: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 50%, #404040 100%);
        }
        .color-scheme-dark-steel-blue {
          --primary-color: #1e3a5f;
          --secondary-color: #2c5282;
          --accent-color: #4299e1;
          --text-color: #e2e8f0;
          --bg-gradient: linear-gradient(135deg, #1e3a5f 0%, #2c5282 50%, #4299e1 100%);
        }
        .color-scheme-iced-silver-black {
          --primary-color: #374151;
          --secondary-color: #4b5563;
          --accent-color: #6b7280;
          --text-color: #f9fafb;
          --bg-gradient: linear-gradient(135deg, #374151 0%, #4b5563 50%, #6b7280 100%);
        }
        .color-scheme-digital-tech {
          --primary-color: #0e7490;
          --secondary-color: #155e75;
          --accent-color: #38bdf8;
          --text-color: #ecfeff;
          --bg-gradient: linear-gradient(135deg, #0e7490 0%, #155e75 50%, #38bdf8 100%);
        }
        .color-scheme-rose-gold-black {
          --primary-color: #be123c;
          --secondary-color: #9f1239;
          --accent-color: #eab308;
          --text-color: #fef2f2;
          --bg-gradient: linear-gradient(135deg, #be123c 0%, #9f1239 50%, #eab308 100%);
        }
        .color-scheme-hublot-rose-black {
          --primary-color: #be123c;
          --secondary-color: #9f1239;
          --accent-color: #eab308;
          --text-color: #fef2f2;
          --bg-gradient: linear-gradient(135deg, #be123c 0%, #9f1239 50%, #eab308 100%);
        }
        .color-scheme-classic-blue-steel {
          --primary-color: #3b82f6;
          --secondary-color: #60a5fa;
          --accent-color: #7dd3fc;
          --text-color: #f0f9ff;
          --bg-gradient: linear-gradient(135deg, #3b82f6 0%, #60a5fa 50%, #7dd3fc 100%);
        }
      `}</style>
    </div>
  )
}
