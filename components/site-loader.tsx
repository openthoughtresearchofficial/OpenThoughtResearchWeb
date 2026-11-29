'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function SiteLoader() {
  const [phase, setPhase] = useState<'thinking' | 'evolve' | 'done'>('thinking')
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    // Phase 1: "Thinking ... " for first 3 seconds
    const timer1 = setTimeout(() => {
      setPhase('evolve')
    }, 3000)

    // Phase 2: "Evolve  your Thought" for next 3 seconds (3s to 6s total)
    const timer2 = setTimeout(() => {
      setPhase('done')
      setIsVisible(false)
    }, 6000)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="site-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black text-white select-none cursor-default"
        >
          <div className="text-center px-6">
            <AnimatePresence mode="wait">
              {phase === 'thinking' && (
                <motion.div
                  key="thinking"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                >
                  <h1 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight text-white font-sans">
                    Thinking ...
                  </h1>
                </motion.div>
              )}

              {phase === 'evolve' && (
                <motion.div
                  key="evolve"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                >
                  <h1 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight text-white font-sans">
                    Evolve  your Thought
                  </h1>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
