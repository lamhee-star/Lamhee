"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

interface LuxuryLoadingScreenProps {
  onLoadingComplete?: () => void
}

export default function LuxuryLoadingScreen({ onLoadingComplete }: LuxuryLoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [imagesLoaded, setImagesLoaded] = useState(0)
  const [isImagesReady, setIsImagesReady] = useState(false)

  const criticalImages = [
    "/images/lamhee-logo.png",
    "/images/aura-watch.png",
    "/images/hublot-spirit-chronograph.png",
    "/images/classic-watch.png",
    "/images/rolex-black-diamond-min.png",
    "/images/patek-black-strap.png",
    "/images/patek-philippe-steel-blue.png",
    "/images/patek-philippe-nautilus.png",
    "/images/pp-blue-chain-min.png",
    "/images/maklon-digital-watch-new.png",
    "/images/ICED-min.png",
    "/images/PPBlue.png",
  ]

  useEffect(() => {
    // If we already preloaded once, skip the loading screen entirely
    if (typeof window !== "undefined") {
      try {
        const preloaded = window.localStorage.getItem("lamhee_preloaded_v1") === "1"
        if (preloaded) {
          setIsVisible(false)
          onLoadingComplete?.()
          return
        }
      } catch {
        // fall back to normal flow
      }
    }

    let loadedCount = 0
    const totalImages = criticalImages.length

    const preloadImage = (src: string) => {
      return new Promise((resolve) => {
        const img = new window.Image()
        img.crossOrigin = "anonymous"
        img.onload = () => {
          loadedCount++
          setImagesLoaded(loadedCount)
          if (loadedCount === totalImages) {
            setIsImagesReady(true)
          }
          resolve(src)
        }
        img.onerror = () => {
          loadedCount++
          setImagesLoaded(loadedCount)
          if (loadedCount === totalImages) {
            setIsImagesReady(true)
          }
          resolve(src)
        }
        img.src = src
      })
    }

    Promise.all(criticalImages.map(preloadImage))
  }, [])

  useEffect(() => {
    const targetProgress = (imagesLoaded / criticalImages.length) * 100

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        // Smoothly animate towards the target progress
        const diff = targetProgress - prev
        if (Math.abs(diff) < 0.5) {
          clearInterval(progressInterval)
          return targetProgress
        }
        // Move 10% of the remaining distance each frame for smooth animation
        return prev + diff * 0.1
      })
    }, 50)

    return () => clearInterval(progressInterval)
  }, [imagesLoaded, criticalImages.length])

  useEffect(() => {
    if (isImagesReady && progress >= 99.5) {
      setTimeout(() => {
        try {
          if (typeof window !== "undefined") {
            window.localStorage.setItem("lamhee_preloaded_v1", "1")
          }
        } catch {
          // ignore storage errors
        }
        setIsVisible(false)
        onLoadingComplete?.()
      }, 800)
    }
  }, [isImagesReady, progress, onLoadingComplete])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
      {/* ===== FULL-SCREEN BACKGROUND ===== */}
      <div className="absolute inset-0 pointer-events-none will-change-transform">
        {/* 0) TRUE BLACK BASE (prevents gray look) */}
        <div className="absolute inset-0" style={{ background: "#000000" }} />

        {/* 1) VIGNETTE for depth (keeps center readable, edges deep black) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(1400px 1100px at 50% 45%, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.7) 75%, rgba(0,0,0,0.95) 100%)",
          }}
        />

        {/* 2) TIGHTER GOLD CORE (reduced spread) */}
        <div
          className="absolute inset-0 blur-[70px] opacity-80"
          style={{
            background:
              "radial-gradient(520px 520px at 50% 48%, rgba(255,206,80,0.16) 0%, rgba(255,180,40,0.09) 38%, rgba(255,150,0,0.05) 52%, transparent 62%)",
          }}
        />

        {/* 3) SUBTLE CONIC GOLD (very low alpha, slow) */}
        <div
          className="absolute inset-0 blur-[24px] opacity-25"
          style={{
            background: `
              conic-gradient(
                from 0deg at 50% 50%,
                rgba(255,215,64,0.12) 0deg,
                rgba(255,193,7,0.08) 45deg,
                rgba(255,170,40,0.06) 90deg,
                transparent 160deg,
                transparent 360deg
              )
            `,
            animation: "lamheeRotate 60s linear infinite",
          }}
        />

        {/* 4) GLASS-MORPH LAYERS (more depth, gentle drift) */}
        <div className="absolute inset-0 overflow-hidden">
          {/* top-left sheet */}
          <div
            className="absolute top-[-12%] left-[-18%] w-[58vw] h-[54vh] rounded-[48px] bg-white/3 backdrop-blur-2xl"
            style={{
              border: "1px solid rgba(255,255,255,0.05)",
              boxShadow: "0 1px 0 rgba(255,255,255,0.05) inset, 0 0 140px rgba(255,190,40,0.06)",
              maskImage: "radial-gradient(68% 80% at 42% 42%, #000 40%, transparent 100%)",
              animation: "sheetDrift1 24s ease-in-out infinite",
            }}
          />
          {/* mid-right sheet */}
          <div
            className="absolute top-[10%] right-[-14%] w-[46vw] h-[46vh] rounded-[44px] bg-white/2 backdrop-blur-xl"
            style={{
              border: "1px solid rgba(255,255,255,0.04)",
              boxShadow: "0 1px 0 rgba(255,255,255,0.04) inset, 0 0 120px rgba(255,170,30,0.05)",
              maskImage: "radial-gradient(66% 78% at 60% 45%, #000 35%, transparent 100%)",
              animation: "sheetDrift2 28s ease-in-out infinite",
            }}
          />
          {/* bottom band sheet */}
          <div
            className="absolute bottom-[-16%] left-[-8%] w-[80vw] h-[38vh] rounded-[56px] bg-white/2 backdrop-blur-xl"
            style={{
              border: "1px solid rgba(255,255,255,0.04)",
              boxShadow: "0 1px 0 rgba(255,255,255,0.035) inset, 0 0 160px rgba(255,180,50,0.05)",
              maskImage: "linear-gradient(to top, #000 40%, transparent 90%)",
              animation: "sheetDrift3 32s ease-in-out infinite",
            }}
          />
        </div>

        {/* 5) SPECULAR SWEEP (barely-there sheen) */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute top-0 left-[-38%] h-full w-[70%]"
            style={{
              opacity: 0.12,
              background: "linear-gradient(90deg, transparent 0%, rgba(255,235,180,0.18) 50%, transparent 100%)",
              filter: "blur(24px)",
              animation: "lamheeSweep 14s ease-in-out infinite",
            }}
          />
        </div>

        {/* 6) HIGH-QUALITY DITHERED NOISE (kills banding) */}
        <div
          className="absolute inset-0 opacity-[0.05] mix-blend-screen pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml;utf8,
              <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'>
                <filter id='n'>
                  <feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/>
                  <feColorMatrix type='saturate' values='0'/>
                  <feComponentTransfer>
                    <feFuncA type='table' tableValues='0 0 0 0 0 .05 .09 .12 .09 .05 0 0 0 0 0'/>
                  </feComponentTransfer>
                </filter>
                <rect width='512' height='512' filter='url(%23n)'/>
              </svg>")`,
            backgroundSize: "256px 256px",
          }}
        />
      </div>

      {/* ===== FOREGROUND ===== */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-4xl mx-auto px-8">
        <div className="mb-16">
          <Image
            src="/images/lamhee-logo.png"
            alt="Lamhee"
            width={550}
            height={210}
            className="drop-shadow-[0_8px_24px_rgba(255,200,64,0.28)] filter brightness-110 contrast-110"
            priority
          />
        </div>

        {/* Progress */}
        <div className="w-full max-w-lg mb-10">
          <div className="h-2 bg-[#050505] rounded-full overflow-hidden backdrop-blur-md border border-white/5 shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-[#D8A928] via-[#FFDD66] to-[#C88A1A] rounded-full transition-all duration-500 ease-out relative shadow-lg"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
              <div className="absolute inset-0 bg-gradient-to-b from-white/15 to-transparent rounded-full" />
            </div>
          </div>
        </div>

        <div className="text-center space-y-3">
          <h2 className="text-4xl font-extralight text-amber-100/95 tracking-[0.3em] uppercase">Lamhee</h2>
          <p className="text-amber-200/80 text-lg font-light tracking-wide">Illuminating Timeless Craftsmanship</p>
          <div className="text-amber-300/90 text-sm font-light tabular-nums tracking-wider">
            {Math.round(progress)}%
          </div>
          <div className="text-amber-400/60 text-xs font-light tracking-wide">
            {imagesLoaded < criticalImages.length ? `${imagesLoaded}/${criticalImages.length}` : "Ready"}
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 mt-8">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 bg-amber-400/60 rounded-full animate-pulse"
              style={{ animationDelay: `${i * 0.45}s`, animationDuration: "2.2s" }}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes lamheeRotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes lamheeSweep {
          0%   { transform: translateX(-70%); opacity: 0.00; }
          25%  { opacity: 0.12; }
          55%  { transform: translateX(170%); opacity: 0.08; }
          85%  { opacity: 0.00; }
          100% { transform: translateX(170%); opacity: 0.00; }
        }
        @keyframes sheetDrift1 {
          0%   { transform: translate3d(0,0,0) rotate(0.4deg); opacity: 0.75; }
          50%  { transform: translate3d(1rem,0.6rem,0) rotate(1.2deg); opacity: 0.9; }
          100% { transform: translate3d(0,0,0) rotate(0.4deg); opacity: 0.75; }
        }
        @keyframes sheetDrift2 {
          0%   { transform: translate3d(0,0,0) rotate(-0.5deg); opacity: 0.7; }
          50%  { transform: translate3d(-0.8rem,-0.6rem,0) rotate(-1.3deg); opacity: 0.85; }
          100% { transform: translate3d(0,0,0) rotate(-0.5deg); opacity: 0.7; }
        }
        @keyframes sheetDrift3 {
          0%   { transform: translate3d(0,0,0) rotate(0.2deg); opacity: 0.65; }
          50%  { transform: translate3d(0.6rem,-0.4rem,0) rotate(0.9deg); opacity: 0.8; }
          100% { transform: translate3d(0,0,0) rotate(0.2deg); opacity: 0.65; }
        }
        @keyframes shimmer {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer { animation: shimmer 2.8s ease-in-out infinite; }
      `}</style>
    </div>
  )
}
