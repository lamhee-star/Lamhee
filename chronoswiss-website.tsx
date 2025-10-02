"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, Lightbulb, User, ShoppingBag, Menu, Play } from "lucide-react"
import Image from "next/image"

export default function ChronoswissWebsite() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-slate-800 to-black text-white overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-8">
          <div className="text-2xl font-light tracking-wider">CHRONOSWISS</div>
          <Menu className="w-6 h-6" />
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-light">
          <a href="#" className="hover:text-blue-300 transition-colors">
            WATCHES
          </a>
          <a href="#" className="hover:text-blue-300 transition-colors">
            WARRANTY & SERVICE
          </a>
          <a href="#" className="hover:text-blue-300 transition-colors">
            STORES
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-sm">
            <span>EUR</span>
            <ChevronDown className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-1 text-sm">
            <span>ENG</span>
            <ChevronDown className="w-4 h-4" />
          </div>
          <Lightbulb className="w-5 h-5" />
          <User className="w-5 h-5" />
          <div className="relative">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-2 -right-2 bg-white text-black text-xs rounded-full w-4 h-4 flex items-center justify-center">
              0
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative px-8 py-12">
        {/* Limited Edition Badge */}
        <div className="absolute top-8 left-8">
          <Badge variant="outline" className="bg-teal-600/20 border-teal-400 text-teal-300 px-4 py-2">
            LIMITED TO 15 PIECES
          </Badge>
        </div>

        {/* Available Badge */}
        <div className="absolute top-8 right-8">
          <Badge variant="outline" className="bg-blue-600/20 border-blue-400 text-blue-300 px-4 py-2">
            AVAILABLE
          </Badge>
        </div>

        {/* Hero Section */}
        <div className="flex items-center justify-between max-w-7xl mx-auto mt-16">
          {/* Left Content */}
          <div className="flex-1 max-w-md">
            <div className="text-sm text-gray-400 mb-4 tracking-wider">CH-3123-PABL</div>
            <h1 className="text-5xl font-light leading-tight mb-8">
              OPEN GEAR
              <br />
              FLYING
              <br />
              TOURBILLON
              <br />
              PARAIBA
            </h1>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-none font-light tracking-wider">
              FIND OUT MORE
            </Button>
          </div>

          {/* Center Watch Image */}
          <div className="flex-1 flex justify-center relative">
            <div className="relative">
              <Image
                src="/placeholder.svg?height=600&width=600"
                alt="CHRONOSWISS Open Gear Flying Tourbillon Paraiba"
                width={600}
                height={600}
                className="object-contain"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="flex-1 flex justify-end">
            <div className="relative">
              <div className="w-32 h-32 rounded-full overflow-hidden">
                <Image
                  src="/placeholder.svg?height=128&width=128"
                  alt="Person examining watch"
                  width={128}
                  height={128}
                  className="object-cover"
                />
              </div>
              <div className="absolute top-4 right-4 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                <Play className="w-3 h-3 fill-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="flex items-center justify-between max-w-7xl mx-auto mt-24">
          {/* Left Product */}
          <div className="flex items-center gap-3 text-sm">
            <div className="w-8 h-8 border border-gray-600 rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
            </div>
            <span className="text-gray-400 tracking-wider">OPUS CHRONOGRAPH TITANIUM</span>
          </div>

          {/* Center Timeline */}
          <div className="flex items-center gap-2">
            {Array.from({ length: 15 }, (_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full ${i === 7 ? "bg-white" : "bg-gray-600"}`} />
            ))}
          </div>

          {/* Right Product */}
          <div className="flex items-center gap-3 text-sm">
            <span className="text-gray-400 tracking-wider">SPACE TIMER JUPITER</span>
            <div className="w-8 h-8 border border-gray-600 rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Bottom Product Gallery */}
        <div className="flex justify-center gap-8 mt-16">
          <div className="w-64 h-40 rounded-lg overflow-hidden">
            <Image
              src="/placeholder.svg?height=160&width=256"
              alt="Watchmaker portrait"
              width={256}
              height={160}
              className="object-cover"
            />
          </div>
          <div className="w-64 h-40 rounded-lg overflow-hidden">
            <Image
              src="/placeholder.svg?height=160&width=256"
              alt="Watch detail"
              width={256}
              height={160}
              className="object-cover"
            />
          </div>
          <div className="w-64 h-40 rounded-lg overflow-hidden">
            <Image
              src="/placeholder.svg?height=160&width=256"
              alt="Watch documentation"
              width={256}
              height={160}
              className="object-cover"
            />
          </div>
        </div>
      </main>
    </div>
  )
}
