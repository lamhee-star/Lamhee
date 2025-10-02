"use client"

import { Button } from "@/components/ui/button"
import { ChevronDown, Lightbulb, User, ShoppingBag, Menu, Play } from "lucide-react"
import Image from "next/image"

export default function ChronoswissLuxury() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background with soft gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-blue-600 to-slate-900"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

      {/* Main container with rounded corners and backdrop blur */}
      <div className="relative min-h-screen mx-4 my-4 bg-black/20 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden">
        {/* Soft inner glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-black/40 rounded-3xl"></div>

        {/* Header */}
        <header className="relative z-10 flex items-center justify-between px-12 py-8">
          <div className="flex items-center gap-8">
            <div className="text-2xl font-light tracking-[0.2em] text-white/90">CHRONOSWISS</div>
            <Menu className="w-6 h-6 text-white/70" />
          </div>

          <nav className="hidden md:flex items-center gap-12 text-sm font-light text-white/80">
            <a href="#" className="hover:text-white transition-colors tracking-wider">
              WATCHES
            </a>
            <a href="#" className="hover:text-white transition-colors tracking-wider">
              WARRANTY & SERVICE
            </a>
            <a href="#" className="hover:text-white transition-colors tracking-wider">
              STORES
            </a>
          </nav>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm text-white/80 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
              <span>EUR</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-2 text-sm text-white/80 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
              <span>ENG</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <Lightbulb className="w-5 h-5 text-white/70" />
            <User className="w-5 h-5 text-white/70" />
            <div className="relative">
              <ShoppingBag className="w-5 h-5 text-white/70" />
              <span className="absolute -top-2 -right-2 bg-white text-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                0
              </span>
            </div>
          </div>
        </header>

        {/* Limited Edition and Available Badges */}
        <div className="absolute top-24 left-12 z-20">
          <div className="bg-teal-500/20 border border-teal-400/50 text-teal-300 px-4 py-2 rounded-full backdrop-blur-sm text-sm font-light tracking-wider">
            LIMITED TO 15 PIECES
          </div>
        </div>

        <div className="absolute top-24 right-12 z-20">
          <div className="bg-blue-500/20 border border-blue-400/50 text-blue-300 px-4 py-2 rounded-full backdrop-blur-sm text-sm font-light tracking-wider">
            AVAILABLE
          </div>
        </div>

        {/* Main Content */}
        <main className="relative z-10 px-12 py-16">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            {/* Left Content */}
            <div className="flex-1 max-w-lg">
              <div className="text-sm text-white/60 mb-6 tracking-[0.2em] font-light">CH-3123-PABL</div>
              <h1 className="text-6xl font-extralight leading-[1.1] mb-12 text-white">
                OPEN GEAR
                <br />
                FLYING
                <br />
                TOURBILLON
                <br />
                <span className="text-teal-300">PARAIBA</span>
              </h1>
              <Button className="bg-blue-600/80 hover:bg-blue-600 text-white px-8 py-4 rounded-full font-light tracking-[0.15em] text-sm backdrop-blur-sm border border-blue-400/30 transition-all duration-300">
                FIND OUT MORE
              </Button>
            </div>

            {/* Center Watch Image */}
            <div className="flex-1 flex justify-center relative">
              <div className="relative">
                {/* Soft glow behind watch */}
                <div className="absolute inset-0 bg-gradient-radial from-blue-400/30 via-teal-400/20 to-transparent blur-3xl scale-150"></div>
                <Image
                  src="/images/chronoswiss-watch.png"
                  alt="CHRONOSWISS Open Gear Flying Tourbillon Paraiba"
                  width={500}
                  height={500}
                  className="relative z-10 drop-shadow-2xl"
                  priority
                />
              </div>
            </div>

            {/* Right Content - Video Preview */}
            <div className="flex-1 flex justify-end">
              <div className="relative">
                <div className="w-36 h-36 rounded-full overflow-hidden border-2 border-white/20 backdrop-blur-sm">
                  <Image
                    src="/images/person-video.png"
                    alt="Person examining watch"
                    width={144}
                    height={144}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="absolute top-6 right-6 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center backdrop-blur-sm border border-blue-300/50">
                  <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="flex items-center justify-between max-w-7xl mx-auto mt-32">
            {/* Left Product */}
            <div className="flex items-center gap-4 text-sm text-white/70">
              <div className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center backdrop-blur-sm">
                <div className="w-5 h-5 bg-white/60 rounded-full"></div>
              </div>
              <span className="tracking-[0.1em] font-light">OPUS CHRONOGRAPH TITANIUM</span>
            </div>

            {/* Center Timeline */}
            <div className="flex items-center gap-3">
              {Array.from({ length: 15 }, (_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === 7 ? "bg-white scale-125" : "bg-white/40"
                  }`}
                />
              ))}
            </div>

            {/* Right Product */}
            <div className="flex items-center gap-4 text-sm text-white/70">
              <span className="tracking-[0.1em] font-light">SPACE TIMER JUPITER</span>
              <div className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center backdrop-blur-sm">
                <div className="w-5 h-5 bg-white/60 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Bottom Product Gallery */}
          <div className="flex justify-center gap-8 mt-20">
            <div className="w-72 h-44 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10">
              <Image
                src="/images/watchmaker-portrait.png"
                alt="Watchmaker portrait"
                width={288}
                height={176}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="w-72 h-44 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10">
              <Image
                src="/images/watch-detail.png"
                alt="Watch detail"
                width={288}
                height={176}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="w-72 h-44 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10">
              <Image
                src="/images/watch-documentation.png"
                alt="Watch documentation"
                width={288}
                height={176}
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
