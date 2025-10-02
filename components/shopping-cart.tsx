"use client"
import Image from "next/image"
import Link from "next/link"
import { ShoppingBag, X, Phone, Plus, Minus, Menu, Truck } from "lucide-react"
import { useCart } from "@/context/cart-context"
import { useToast } from "@/hooks/use-toast"
import Button from "@/components/ui/button"
import Nav from "@/components/nav"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Footer from "@/components/footer"
import { useIsMobile } from "@/hooks/use-mobile"

export default function ShoppingCart() {
  const { items, removeItem, updateItemQuantity, totalItems, clearCart } = useCart()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const router = useRouter()
  const { toast } = useToast()
  const isMobile = useIsMobile()

  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  const handleCheckout = () => {
    if (items.length === 0) {
      toast({
        title: "Cart is Empty",
        description: "Please add some items to your cart before checkout.",
        variant: "destructive",
      })
      return
    }

    const cartItems = items
      .map(
        (item) => `${item.name} (${item.model}) - Qty: ${item.quantity} - ${formatPrice(item.price * item.quantity)}`,
      )
      .join("\n")

    const message = `Hello! I would like to purchase the following items from Lamhee:\n\n${cartItems}\n\nTotal Amount: ${formatPrice(totalAmount)}\n\nPlease assist me with the purchase process.`

    let whatsappUrl
    if (isMobile) {
      // For mobile devices, try app first, fallback to web
      whatsappUrl = `whatsapp://send?phone=923703347321&text=${encodeURIComponent(message)}`
    } else {
      // For desktop, use web WhatsApp
      whatsappUrl = `https://web.whatsapp.com/send?phone=923703347321&text=${encodeURIComponent(message)}`
    }

    window.open(whatsappUrl, "_blank")

    clearCart()
    toast({
      title: "Order Sent!",
      description: "Your order has been sent via WhatsApp. We'll contact you soon!",
    })
  }

  const handleDirectContact = () => {
    const message = `Hello! I'm interested in Lamhee watches and would like to speak with someone directly.`

    let whatsappUrl
    if (isMobile) {
      whatsappUrl = `whatsapp://send?phone=923703347321&text=${encodeURIComponent(message)}`
    } else {
      whatsappUrl = `https://web.whatsapp.com/send?phone=923703347321&text=${encodeURIComponent(message)}`
    }

    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="min-h-screen relative overflow-hidden animate-fade-in bg-black text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-gray-900 opacity-95"></div>
      <div className="absolute -top-20 md:-top-40 -left-20 md:-left-40 w-48 h-48 md:w-96 md:h-96 bg-gradient-radial from-gray-800 via-gray-900 to-transparent opacity-30 blur-3xl"></div>
      <div className="absolute top-10 md:top-20 right-10 md:right-20 w-40 h-40 md:w-80 md:h-80 bg-gradient-radial from-gray-700 via-gray-900 to-transparent opacity-25 blur-2xl"></div>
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
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white/70 cursor-pointer" />
            <span className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-white text-black text-xs rounded-full w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 flex items-center justify-center font-medium text-[10px] sm:text-xs">
              {totalItems}
            </span>
          </Link>
        </div>
      </header>
      {/* Mobile Menu */}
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
      <main className="relative z-10 px-2 sm:px-4 md:px-8 lg:px-16 py-4 sm:py-6 md:py-8 lg:py-12 max-w-[1400px] mx-auto">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white mb-6 sm:mb-8 md:mb-12 lg:mb-16 tracking-wider text-center md:text-left">
          SHOPPING CART
        </h1>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 sm:gap-8 md:gap-12">
          <div className="xl:col-span-3">
            {items.length === 0 ? (
              <p className="text-white/70 text-base sm:text-lg col-span-full text-center py-8 sm:py-12">
                Your cart is empty.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="relative bg-black/20 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/10 p-3 sm:p-4 md:p-6 flex flex-col items-center justify-center overflow-hidden group hover:border-white/20 transition-all duration-500"
                  >
                    <button
                      onClick={() => removeItem(item.id)}
                      className="absolute top-3 sm:top-4 md:top-6 right-3 sm:right-4 md:right-6 text-white/70 hover:text-white transition-colors z-10"
                      aria-label="Remove item"
                    >
                      <X className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                    </button>

                    <Image
                      src={item.image || "/placeholder.svg?height=200&width=200"}
                      alt={item.name}
                      width={200}
                      height={200}
                      className="object-contain mt-6 sm:mt-8 md:mt-12 mb-4 sm:mb-6 md:mb-8 group-hover:scale-105 transition-transform duration-700 w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40"
                    />

                    <div className="text-[10px] sm:text-xs md:text-sm text-white/60 tracking-[0.1em] font-light mb-1 sm:mb-2">
                      {item.model}
                    </div>

                    <h3 className="text-xs sm:text-sm md:text-base font-light text-white text-center tracking-wider mb-3 sm:mb-4 md:mb-6 px-2">
                      {item.name}
                    </h3>

                    <div className="text-sm sm:text-base md:text-lg font-light text-white/80 mb-3 sm:mb-4 md:mb-6">
                      {formatPrice(item.price)}
                    </div>

                    <div className="flex items-center justify-center gap-2 sm:gap-3 text-white/70 mb-4">
                      <button
                        onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                        className="p-1 sm:p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>
                      <span className="text-sm sm:text-base font-medium min-w-[1.5rem] sm:min-w-[2rem] text-center text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                        className="p-1 sm:p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="xl:col-span-1 bg-black/20 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/10 p-4 sm:p-6 md:p-8 h-fit">
            <div className="space-y-2 sm:space-y-3 md:space-y-4 text-white/80 text-sm sm:text-base md:text-lg font-light mb-4 sm:mb-6 md:mb-8">
              <div className="flex justify-between text-lg sm:text-xl md:text-2xl font-normal text-white mt-3 sm:mt-4 md:mt-6 pt-3 sm:pt-4 border-t border-white/10">
                <span>TOTAL AMOUNT</span>
                <span>{formatPrice(totalAmount)}</span>
              </div>
            </div>

            {totalAmount > 0 && (
              <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-6 md:mb-8 p-3 sm:p-4 bg-green-500/10 border border-green-500/20 rounded-xl backdrop-blur-sm">
                <Truck className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-green-400" />
                <span className="text-xs sm:text-sm md:text-base font-light tracking-wider text-green-400">
                  FREE HOME DELIVERY
                </span>
              </div>
            )}

            <Button
              onClick={handleCheckout}
              disabled={items.length === 0}
              className={`w-full ${
                items.length === 0
                  ? "bg-gray-800/50 text-gray-500 cursor-not-allowed"
                  : "bg-gray-600/70 hover:bg-gray-600/90 hover:scale-105"
              } text-white px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-full font-light tracking-[0.15em] text-xs sm:text-sm backdrop-blur-sm border border-gray-400/30 transition-all duration-500`}
            >
              {items.length === 0 ? "CART IS EMPTY" : "CHECKOUT"}
            </Button>

            <button
              onClick={handleDirectContact}
              className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4 mt-6 sm:mt-8 md:mt-12 text-white/70 hover:text-white transition-colors w-full"
            >
              <Phone className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" />
              <span className="text-[10px] sm:text-xs md:text-sm font-light tracking-wider">DIRECT CONTACT</span>
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
