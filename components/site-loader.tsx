'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function SiteLoader() {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const startTime = Date.now()
    const duration = 3000 // 3 seconds duration

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime
      const currentProgress = Math.min(100, Math.floor((elapsed / duration) * 100))
      setProgress(currentProgress)

      if (elapsed >= duration) {
        clearInterval(interval)
        // Smoothly fade out after reaching 100%
        setTimeout(() => {
          setIsVisible(false)
        }, 300)
      }
    }, 40)

    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="cyber-site-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black text-white select-none overflow-hidden"
        >
          {/* Subtle Cyberpunk Scanlines Overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255, 255, 255, 0.05) 2px, rgba(255, 255, 255, 0.05) 4px)',
            }}
          />

          {/* Cyberpunk HUD Frame Corner Brackets */}
          <div className="absolute top-8 left-8 sm:top-12 sm:left-12 flex items-center gap-2 font-mono text-[10px] text-gray-500 uppercase tracking-widest">
            <span className="text-white text-base">┌</span>
            <span>// SYS.BOOT // OTR_CORE</span>
          </div>

          <div className="absolute top-8 right-8 sm:top-12 sm:right-12 flex items-center gap-2 font-mono text-[10px] text-gray-500 uppercase tracking-widest">
            <span>[ STATUS: ACTIVE ]</span>
            <span className="text-white text-base">┐</span>
          </div>

          <div className="absolute bottom-8 left-8 sm:bottom-12 sm:left-12 flex items-center gap-2 font-mono text-[10px] text-gray-500 uppercase tracking-widest">
            <span className="text-white text-base">└</span>
            <span>// COGNITIVE_MANIFOLD</span>
          </div>

          <div className="absolute bottom-8 right-8 sm:bottom-12 sm:right-12 flex items-center gap-2 font-mono text-[10px] text-gray-500 uppercase tracking-widest">
            <span>SEC_LEVEL: 01</span>
            <span className="text-white text-base">┘</span>
          </div>

          {/* Central Cyberpunk Content */}
          <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-xl w-full space-y-8">
            {/* Cyberpunk Title */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="space-y-3"
            >
              <div className="font-mono text-xs text-gray-400 tracking-[0.3em] uppercase">
                // SYSTEM THINKING PROTOCOL
              </div>

              <h1 className="font-cyberpunk text-4xl sm:text-6xl md:text-7xl font-bold tracking-[0.15em] sm:tracking-[0.2em] text-white uppercase animate-cyber-glitch">
                Thinking <span className="inline-block animate-pulse">...</span>
              </h1>
            </motion.div>

            {/* Cyberpunk Loading Bar & Progress */}
            <div className="w-full max-w-md space-y-3 pt-2">
              <div className="flex justify-between items-center text-xs font-mono tracking-wider text-gray-400">
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                  INITIALIZING ARCHITECTURE
                </span>
                <span className="font-cyberpunk text-white tracking-widest">
                  {progress}%
                </span>
              </div>

              {/* Progress Track */}
              <div className="h-1.5 w-full bg-gray-900 border border-gray-800 p-[1px] relative overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-gray-400 via-white to-white"
                  style={{
                    width: `${progress}%`,
                    boxShadow: '0 0 10px rgba(255, 255, 255, 0.8), 0 0 20px rgba(0, 240, 255, 0.4)',
                  }}
                  transition={{ ease: 'linear' }}
                />
              </div>

              {/* Segment Ticks */}
              <div className="flex justify-between px-0.5 text-[8px] font-mono text-gray-600">
                <span>00</span>
                <span>25</span>
                <span>50</span>
                <span>75</span>
                <span>100</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
