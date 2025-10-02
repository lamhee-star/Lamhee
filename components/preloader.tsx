"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressInterval)
          return 90
        }
        return prev + Math.random() * 8 // Slower, more refined progress
      })
    }, 150)

    // Check if all images are loaded
    const checkImagesLoaded = () => {
      const images = document.querySelectorAll("img")

      if (images.length === 0) {
        // If no images, complete loading after minimum time
        setTimeout(() => {
          setProgress(100)
          setTimeout(() => setIsLoading(false), 800)
        }, 2000) // Longer minimum display for luxury feel
        return
      }

      const imageLoadPromises = Array.from(images).map((img) => {
        return new Promise((resolve) => {
          if (img.complete) {
            resolve(true)
          } else {
            img.onload = () => resolve(true)
            img.onerror = () => resolve(true)
          }
        })
      })

      Promise.all(imageLoadPromises).then(() => {
        setProgress(100)
        setTimeout(() => setIsLoading(false), 1000) // Longer fade out
      })
    }

    // Start checking after a minimum display time
    const minDisplayTime = setTimeout(() => {
      checkImagesLoaded()
    }, 1500)

    return () => {
      clearInterval(progressInterval)
      clearTimeout(minDisplayTime)
    }
  }, [])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(139,69,19,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(184,134,11,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_48%,rgba(255,255,255,0.02)_50%,transparent_52%)]" />
      </div>

      {/* Main content */}
      <div className="relative flex flex-col items-center space-y-12">
        <div className="relative group">
          {/* Spotlight effect that sweeps across like a watch second hand */}
          <div className="absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute -inset-4 bg-gradient-to-r from-transparent via-amber-400/30 to-transparent w-32 h-32 rounded-full blur-xl animate-[sweep_4s_ease-in-out_infinite]" />
          </div>

          {/* Logo container with glass morphism effect */}
          <div className="relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-12 border border-amber-400/20 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 to-orange-500/5 rounded-2xl" />
            <Image
              src="/images/lamhee-logo.png"
              alt="Lamhee"
              width={160}
              height={80}
              className="relative z-10 drop-shadow-2xl"
              priority
            />
          </div>

          {/* Ambient glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-amber-400/10 to-orange-500/10 rounded-full blur-3xl scale-150 animate-pulse" />
        </div>

        <div className="text-center space-y-3">
          <h2 className="text-3xl font-extralight text-white tracking-[0.2em] uppercase">Lamhee</h2>
          <p className="text-sm text-amber-200/70 font-light tracking-wide">Crafting Timeless Elegance</p>
        </div>

        <div className="w-80 h-0.5 bg-white/10 rounded-full overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
          <div
            className="h-full bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 rounded-full transition-all duration-500 ease-out relative shadow-lg shadow-amber-400/20"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent rounded-full" />
          </div>
        </div>

        <div className="text-amber-200/60 text-sm font-light tabular-nums tracking-wider">{Math.round(progress)}%</div>
      </div>

      <div className="absolute bottom-16 flex space-x-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-1 h-1 bg-amber-400/40 rounded-full animate-pulse"
            style={{
              animationDelay: `${i * 0.4}s`,
              animationDuration: "2s",
            }}
          />
        ))}
      </div>

      {/* Custom CSS for spotlight sweep animation */}
      <style jsx>{`
        @keyframes sweep {
          0% { transform: translateX(-200px) rotate(45deg); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateX(200px) rotate(45deg); opacity: 0; }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        .animate-shimmer {
          animation: shimmer 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
