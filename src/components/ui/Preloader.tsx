import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

interface PreloaderProps {
  isLoading: boolean
  onComplete?: () => void
  duration?: number
}

function Preloader({ 
  isLoading, 
  onComplete, 
  duration = 3000 
}: PreloaderProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!isLoading) return

    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + 1.5
        if (newProgress >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            onComplete?.()
          }, 800)
          return 100
        }
        return newProgress
      })
    }, duration / 66)

    return () => {
      clearInterval(interval)
    }
  }, [isLoading, duration, onComplete])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.6, exit: { duration: 0.8 } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
            backgroundSize: '400% 400%'
          }}
        >
          {/* Animated Gradient Background */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                'radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.4) 0%, transparent 60%)',
                'radial-gradient(circle at 80% 50%, rgba(236, 72, 153, 0.4) 0%, transparent 60%)',
                'radial-gradient(circle at 50% 80%, rgba(59, 130, 246, 0.4) 0%, transparent 60%)',
                'radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.4) 0%, transparent 60%)',
              ],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />

          {/* Grid Background */}
          <div 
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
              `,
              backgroundSize: '80px 80px'
            }}
          />

          {/* Floating Particles */}
          <div className="absolute inset-0">
            {[...Array(40)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  width: `${2 + Math.random() * 4}px`,
                  height: `${2 + Math.random() * 4}px`,
                  background: [
                    'rgba(139, 92, 246, 0.6)',
                    'rgba(236, 72, 153, 0.6)',
                    'rgba(59, 130, 246, 0.6)',
                    'rgba(16, 185, 129, 0.6)',
                  ][Math.floor(Math.random() * 4)],
                  boxShadow: `0 0 ${10 + Math.random() * 20}px currentColor`
                }}
                animate={{
                  y: [0, -200, 0],
                  x: [0, Math.random() * 100 - 50, 0],
                  opacity: [0, 0.8, 0],
                  scale: [0, 1.5, 0],
                }}
                transition={{
                  duration: 4 + Math.random() * 4,
                  repeat: Infinity,
                  delay: Math.random() * 4,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>

          {/* Main QR Code Container */}
          <div className="relative z-10">
            {/* Outer Glow Rings */}
            {[0, 1, 2].map((ring) => (
              <motion.div
                key={ring}
                className="absolute inset-0 rounded-3xl"
                style={{
                  width: `${350 + ring * 40}px`,
                  height: `${350 + ring * 40}px`,
                  left: `${-20 - ring * 20}px`,
                  top: `${-20 - ring * 20}px`,
                  border: `2px solid rgba(139, 92, 246, ${0.3 - ring * 0.08})`,
                  boxShadow: `0 0 ${30 + ring * 20}px rgba(139, 92, 246, ${0.2 - ring * 0.05})`
                }}
                animate={{
                  rotate: ring % 2 === 0 ? 360 : -360,
                  scale: [1, 1.05, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{
                  rotate: { duration: 20 + ring * 5, repeat: Infinity, ease: "linear" },
                  scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                  opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                }}
              />
            ))}

            {/* QR Code SVG Container */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0, rotateY: -180 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative"
              style={{
                transformStyle: 'preserve-3d',
                perspective: '1000px'
              }}
            >
              {/* Main QR Code */}
              <div className="relative bg-white rounded-2xl p-6 shadow-2xl">
                <svg
                  width="300"
                  height="300"
                  viewBox="0 0 210 210"
                  className="relative z-10"
                >
                  <defs>
                    {/* Gradient Definitions */}
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{ stopColor: '#667eea', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: '#764ba2', stopOpacity: 1 }} />
                    </linearGradient>
                    
                    <linearGradient id="grad2" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" style={{ stopColor: '#f093fb', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: '#f5576c', stopOpacity: 1 }} />
                    </linearGradient>

                    <linearGradient id="grad3" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" style={{ stopColor: '#4facfe', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: '#00f2fe', stopOpacity: 1 }} />
                    </linearGradient>

                    {/* Filter for Glow */}
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Top-Left Finder Pattern */}
                  <g filter="url(#glow)">
                    <motion.rect
                      x="7" y="7" width="63" height="63"
                      fill="none"
                      stroke="url(#grad1)"
                      strokeWidth="7"
                      rx="6"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    />
                    <motion.rect
                      x="21" y="21" width="35" height="35"
                      fill="none"
                      stroke="url(#grad1)"
                      strokeWidth="7"
                      rx="4"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    />
                    <motion.rect
                      x="28" y="28" width="21" height="21"
                      fill="url(#grad1)"
                      rx="3"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ 
                        scale: [0, 1.2, 1],
                        opacity: 1
                      }}
                      transition={{ duration: 0.6, delay: 0.6, type: "spring", stiffness: 200 }}
                    />
                  </g>

                  {/* Top-Right Finder Pattern */}
                  <g filter="url(#glow)">
                    <motion.rect
                      x="140" y="7" width="63" height="63"
                      fill="none"
                      stroke="url(#grad2)"
                      strokeWidth="7"
                      rx="6"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                    />
                    <motion.rect
                      x="154" y="21" width="35" height="35"
                      fill="none"
                      stroke="url(#grad2)"
                      strokeWidth="7"
                      rx="4"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                    />
                    <motion.rect
                      x="161" y="28" width="21" height="21"
                      fill="url(#grad2)"
                      rx="3"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ 
                        scale: [0, 1.2, 1],
                        opacity: 1
                      }}
                      transition={{ duration: 0.6, delay: 0.7, type: "spring", stiffness: 200 }}
                    />
                  </g>

                  {/* Bottom-Left Finder Pattern */}
                  <g filter="url(#glow)">
                    <motion.rect
                      x="7" y="140" width="63" height="63"
                      fill="none"
                      stroke="url(#grad3)"
                      strokeWidth="7"
                      rx="6"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    />
                    <motion.rect
                      x="21" y="154" width="35" height="35"
                      fill="none"
                      stroke="url(#grad3)"
                      strokeWidth="7"
                      rx="4"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                    />
                    <motion.rect
                      x="28" y="161" width="21" height="21"
                      fill="url(#grad3)"
                      rx="3"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ 
                        scale: [0, 1.2, 1],
                        opacity: 1
                      }}
                      transition={{ duration: 0.6, delay: 0.8, type: "spring", stiffness: 200 }}
                    />
                  </g>

                  {/* Animated Data Modules - Center Area */}
                  {(() => {
                    const modules = []
                    const moduleSize = 7
                    const gap = 7
                    
                    // Create pattern in center area
                    for (let row = 0; row < 21; row++) {
                      for (let col = 0; col < 21; col++) {
                        // Skip finder pattern areas
                        if (
                          (row < 10 && col < 10) ||
                          (row < 10 && col > 11) ||
                          (row > 11 && col < 10)
                        ) continue
                        
                        // Create interesting pattern
                        const shouldShow = (row + col) % 3 !== 0 || Math.random() > 0.3
                        
                        if (shouldShow) {
                          const x = col * gap
                          const y = row * gap
                          const delay = 0.9 + (row + col) * 0.015
                          const gradients = ['url(#grad1)', 'url(#grad2)', 'url(#grad3)']
                          const gradient = gradients[Math.floor(Math.random() * gradients.length)]
                          
                          modules.push(
                            <motion.rect
                              key={`${row}-${col}`}
                              x={x}
                              y={y}
                              width={moduleSize}
                              height={moduleSize}
                              fill={gradient}
                              rx="1.5"
                              filter="url(#glow)"
                              initial={{ scale: 0, opacity: 0, rotate: -180 }}
                              animate={{ 
                                scale: [0, 1.3, 1], 
                                opacity: [0, 1, 1],
                                rotate: 0
                              }}
                              transition={{ 
                                duration: 0.5, 
                                delay,
                                type: "spring",
                                stiffness: 250,
                                damping: 15
                              }}
                            />
                          )
                        }
                      }
                    }
                    return modules
                  })()}

                  {/* Timing Patterns with Gradient */}
                  {/* Horizontal */}
                  {[...Array(21)].map((_, i) => {
                    if (i < 8 || i > 11) return null
                    return (
                      <motion.rect
                        key={`h-${i}`}
                        x={i * 7}
                        y={49}
                        width={7}
                        height={7}
                        fill={i % 2 === 0 ? 'url(#grad1)' : 'transparent'}
                        rx="1"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.3 + i * 0.03, type: "spring" }}
                      />
                    )
                  })}
                  
                  {/* Vertical */}
                  {[...Array(21)].map((_, i) => {
                    if (i < 8 || i > 11) return null
                    return (
                      <motion.rect
                        key={`v-${i}`}
                        x={49}
                        y={i * 7}
                        width={7}
                        height={7}
                        fill={i % 2 === 0 ? 'url(#grad2)' : 'transparent'}
                        rx="1"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.3 + i * 0.03, type: "spring" }}
                      />
                    )
                  })}

                  {/* Scanning Lines Effect - Horizontal */}
                  <motion.line
                    x1="0"
                    y1="0"
                    x2="210"
                    y2="0"
                    stroke="url(#grad1)"
                    strokeWidth="3"
                    opacity="0.6"
                    filter="url(#glow)"
                    initial={{ y1: 0, y2: 0 }}
                    animate={{ y1: 210, y2: 210 }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "linear",
                      delay: 1.5
                    }}
                  />

                  {/* Scanning Lines Effect - Vertical */}
                  <motion.line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="210"
                    stroke="url(#grad2)"
                    strokeWidth="3"
                    opacity="0.6"
                    filter="url(#glow)"
                    initial={{ x1: 0, x2: 0 }}
                    animate={{ x1: 210, x2: 210 }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "linear",
                      delay: 2.7
                    }}
                  />
                </svg>

                {/* Inner Glow Effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    background: 'radial-gradient(circle at center, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
                  }}
                  animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>

              {/* Corner Brackets - Premium Style */}
              <motion.div
                className="absolute -top-6 -left-6 w-16 h-16"
                initial={{ opacity: 0, x: -20, y: -20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.5, type: "spring" }}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 to-transparent rounded-full" />
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-400 to-transparent rounded-full" />
              </motion.div>
              
              <motion.div
                className="absolute -top-6 -right-6 w-16 h-16"
                initial={{ opacity: 0, x: 20, y: -20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.6, type: "spring" }}
              >
                <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-l from-pink-400 to-transparent rounded-full" />
                <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-pink-400 to-transparent rounded-full" />
              </motion.div>
              
              <motion.div
                className="absolute -bottom-6 -left-6 w-16 h-16"
                initial={{ opacity: 0, x: -20, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.7, type: "spring" }}
              >
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-transparent rounded-full" />
                <div className="absolute bottom-0 left-0 w-1 h-full bg-gradient-to-t from-blue-400 to-transparent rounded-full" />
              </motion.div>
              
              <motion.div
                className="absolute -bottom-6 -right-6 w-16 h-16"
                initial={{ opacity: 0, x: 20, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.8, type: "spring" }}
              >
                <div className="absolute bottom-0 right-0 w-full h-1 bg-gradient-to-l from-cyan-400 to-transparent rounded-full" />
                <div className="absolute bottom-0 right-0 w-1 h-full bg-gradient-to-t from-cyan-400 to-transparent rounded-full" />
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom Section */}
          <div className="absolute bottom-0 left-0 right-0 pb-16 px-8">
            {/* Brand Text */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="text-center mb-8"
            >
              <motion.h1 
                className="text-5xl font-bold mb-3 bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                }}
                style={{
                  backgroundSize: '200% auto'
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                QRATEX
              </motion.h1>
              
              <motion.p 
                className="text-gray-300 text-lg font-light tracking-wide"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3 }}
              >
                Yapay Zeka Destekli İş Zekası Platformu
              </motion.p>

              {/* Loading Dots */}
              <motion.div
                className="flex justify-center space-x-2 mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-400"
                    animate={{
                      y: [0, -15, 0],
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.15,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>

            {/* Progress Bar - Premium Style */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="max-w-xl mx-auto"
            >
              <div className="relative h-2 bg-white/5 rounded-full overflow-hidden backdrop-blur-xl border border-white/10 shadow-2xl">
                <motion.div
                  className="h-full relative rounded-full overflow-hidden"
                  style={{
                    background: 'linear-gradient(90deg, #667eea, #764ba2, #f093fb, #667eea)',
                    backgroundSize: '200% 100%'
                  }}
                  initial={{ width: 0 }}
                  animate={{ 
                    width: `${progress}%`,
                    backgroundPosition: ['0% 0%', '200% 0%']
                  }}
                  transition={{ 
                    width: { duration: 0.3 },
                    backgroundPosition: { duration: 2, repeat: Infinity, ease: "linear" }
                  }}
                >
                  {/* Shine Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ 
                      duration: 1.5, 
                      repeat: Infinity, 
                      ease: "easeInOut",
                      repeatDelay: 0.5
                    }}
                  />
                  
                  {/* Glow Effect */}
                  <div 
                    className="absolute inset-0"
                    style={{
                      boxShadow: '0 0 20px rgba(139, 92, 246, 0.8), 0 0 40px rgba(139, 92, 246, 0.4)'
                    }}
                  />
                </motion.div>
              </div>
              
              {/* Progress Text */}
              <div className="flex justify-between items-center mt-3 px-1">
                <motion.span 
                  className="text-sm text-gray-400 font-medium"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Sistem Hazırlanıyor...
                </motion.span>
                <motion.span 
                  className="text-sm font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent tabular-nums"
                  key={Math.round(progress)}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {Math.round(progress)}%
                </motion.span>
              </div>

              {/* Progress Status Messages */}
              <motion.div
                className="text-center mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                <motion.p
                  className="text-xs text-gray-500 font-medium tracking-wider uppercase"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {progress < 30 && "🚀 Sistem Başlatılıyor..."}
                  {progress >= 30 && progress < 60 && "🤖 AI Motor Yükleniyor..."}
                  {progress >= 60 && progress < 90 && "📊 Dashboard Hazırlanıyor..."}
                  {progress >= 90 && "✨ Neredeyse Hazır..."}
                </motion.p>
              </motion.div>
            </motion.div>
          </div>

          {/* Decorative Corner Elements */}
          <motion.div
            className="absolute top-8 left-8 w-24 h-24 opacity-20"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-full h-full border-2 border-purple-400 rounded-full" />
            <div className="absolute inset-2 border-2 border-pink-400 rounded-full" />
          </motion.div>

          <motion.div
            className="absolute bottom-8 right-8 w-32 h-32 opacity-20"
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-full h-full border-2 border-blue-400 rounded-full" />
            <div className="absolute inset-3 border-2 border-cyan-400 rounded-full" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Preloader
