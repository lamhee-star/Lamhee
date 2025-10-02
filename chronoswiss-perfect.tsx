"use client"

import { Button } from "@/components/ui/button"
import { ChevronDown, Lightbulb, User, ShoppingBag, Menu, Play } from "lucide-react"
import Image from "next/image"

export default function ChronoswissPerfect() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Complex gaussian blur background */}
      <div className="absolute inset-0 bg-black"></div>

      {/* Blue circular gradient - top left */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-radial from-cyan-400 via-blue-500 to-transparent opacity-80 blur-3xl"></div>

      {/* Secondary blue glow - upper area */}
      <div className="absolute top-20 left-20 w-80 h-80 bg-gradient-radial from-blue-400 via-blue-600 to-transparent opacity-60 blur-2xl"></div>

      {/* White circular light source - upper left */}
      <div className="absolute top-32 left-32 w-32 h-32 bg-gradient-radial from-white via-cyan-200 to-transparent opacity-30 blur-xl"></div>

      {/* Additional white light orb - center left */}
      <div className="absolute top-1/2 left-20 w-24 h-24 bg-gradient-radial from-white via-blue-200 to-transparent opacity-20 blur-lg"></div>

      {/* Subtle blue accent - right side */}
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-radial from-blue-600 via-blue-800 to-transparent opacity-40 blur-2xl"></div>

      {/* Dark overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/20 to-black/60"></div>

      {/* Final atmospheric overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 via-transparent to-black/80"></div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-16 py-8">
        <div className="flex items-center gap-8">
          <div className="text-2xl font-normal tracking-[0.15em] text-white">CHRONOSWISS</div>
          <Menu className="w-6 h-6 text-white/80" />
        </div>

        <nav className="hidden md:flex items-center gap-12 text-sm text-white/70">
          <a href="#" className="hover:text-white transition-colors tracking-wider font-light">
            WATCHES
          </a>
          <a href="#" className="hover:text-white transition-colors tracking-wider font-light">
            WARRANTY & SERVICE
          </a>
          <a href="#" className="hover:text-white transition-colors tracking-wider font-light">
            STORES
          </a>
        </nav>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-sm text-white/80 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm border border-white/20">
            <span className="font-light">EUR</span>
            <ChevronDown className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2 text-sm text-white/80 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm border border-white/20">
            <span className="font-light">ENG</span>
            <ChevronDown className="w-4 h-4" />
          </div>
          <Lightbulb className="w-6 h-6 text-white/70" />
          <User className="w-6 h-6 text-white/70" />
          <div className="relative">
            <ShoppingBag className="w-6 h-6 text-white/70" />
            <span className="absolute -top-2 -right-2 bg-white text-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
              0
            </span>
          </div>
        </div>
      </header>

      {/* Limited Edition and Available Badges */}
      <div className="absolute top-32 left-16 z-20">
        <div className="bg-teal-500/15 border border-teal-400/40 text-teal-300 px-5 py-2.5 rounded-full backdrop-blur-md text-sm font-light tracking-[0.1em]">
          LIMITED TO <span className="font-medium">15 PIECES</span>
        </div>
      </div>

      <div className="absolute top-32 right-16 z-20">
        <div className="bg-blue-500/15 border border-blue-400/40 text-blue-300 px-5 py-2.5 rounded-full backdrop-blur-md text-sm font-light tracking-[0.1em]">
          AVAILABLE
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 px-16 py-20">
        <div className="flex items-center justify-between max-w-[1400px] mx-auto">
          {/* Left Content */}
          <div className="flex-1 max-w-md">
            <div className="text-sm text-white/50 mb-8 tracking-[0.2em] font-light">CH-3123-PABL</div>
            <h1 className="text-[4.5rem] font-light leading-[0.9] mb-12 text-white">
              OPEN GEAR
              <br />
              FLYING
              <br />
              TOURBILLON
              <br />
              PARAIBA
            </h1>
            <Button className="bg-blue-600/70 hover:bg-blue-600/90 text-white px-8 py-4 rounded-full font-light tracking-[0.15em] text-sm backdrop-blur-sm border border-blue-400/30 transition-all duration-500 hover:scale-105">
              FIND OUT MORE
            </Button>
          </div>

          {/* Center Watch Image */}
          <div className="flex-1 flex justify-center relative">
            <div className="relative">
              {/* Subtle glow effect behind watch */}
              <div className="absolute inset-0 bg-gradient-radial from-blue-400/20 via-teal-400/10 to-transparent blur-3xl scale-150 opacity-60"></div>
              <div className="absolute inset-0 bg-gradient-radial from-cyan-300/10 via-transparent to-transparent blur-2xl scale-125"></div>

              <Image
                src="/images/chronoswiss-watch-transparent.png"
                alt="CHRONOSWISS Open Gear Flying Tourbillon Paraiba"
                width={550}
                height={550}
                className="relative z-10 drop-shadow-2xl"
                priority
              />
            </div>
          </div>

          {/* Right Content - Video Preview */}
          <div className="flex-1 flex justify-end">
            <div className="relative">
              <div className="w-40 h-40 rounded-full overflow-hidden border border-white/20 backdrop-blur-sm">
                <Image
                  src="/placeholder.svg?height=160&width=160"
                  alt="Person examining watch"
                  width={160}
                  height={160}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute top-8 right-8 w-10 h-10 bg-blue-500/80 rounded-full flex items-center justify-center backdrop-blur-sm border border-blue-300/50 hover:bg-blue-500 transition-all duration-300 cursor-pointer">
                <Play className="w-5 h-5 fill-white text-white ml-0.5" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="flex items-center justify-between max-w-[1400px] mx-auto mt-40">
          {/* Left Product */}
          <div className="flex items-center gap-4 text-sm text-white/60">
            <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <div className="w-6 h-6 bg-white/50 rounded-full"></div>
            </div>
            <span className="tracking-[0.1em] font-light">OPUS CHRONOGRAPH TITANIUM</span>
          </div>

          {/* Center Timeline */}
          <div className="flex items-center gap-3">
            {Array.from({ length: 15 }, (_, i) => (
              <div
                key={i}
                className={`rounded-full transition-all duration-500 ${
                  i === 7 ? "w-3 h-3 bg-white" : i >= 5 && i <= 9 ? "w-2.5 h-2.5 bg-white/60" : "w-2 h-2 bg-white/30"
                }`}
              />
            ))}
          </div>

          {/* Right Product */}
          <div className="flex items-center gap-4 text-sm text-white/60">
            <span className="tracking-[0.1em] font-light">SPACE TIMER JUPITER</span>
            <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <div className="w-6 h-6 bg-white/50 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Bottom Product Gallery */}
        <div className="flex justify-center gap-8 mt-24">
          <div className="w-80 h-48 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-500">
            <Image
              src="/placeholder.svg?height=192&width=320"
              alt="Watchmaker portrait"
              width={320}
              height={192}
              className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="w-80 h-48 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-500">
            <Image
              src="/placeholder.svg?height=192&width=320"
              alt="Watch detail"
              width={320}
              height={192}
              className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="w-80 h-48 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-500">
            <Image
              src="/placeholder.svg?height=192&width=320"
              alt="Watch documentation"
              width={320}
              height={192}
              className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </main>
    </div>
  )
}
