import { useState, useEffect, useRef } from 'react'
import { AnimatePresence } from 'framer-motion'
import * as THREE from 'three'
import { gsap } from 'gsap'

interface PreloaderProps {
  isLoading: boolean
  onComplete?: () => void
  duration?: number
}

// Shader code defined outside component to avoid recreation
const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = `
  uniform float time;
  uniform vec2 resolution;
  uniform float progress;
  
  varying vec2 vUv;

  // Random & Noise Functions
  float random(vec2 st) {
      return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
  }

  float noise(vec2 st) {
      vec2 i = floor(st);
      vec2 f = fract(st);
      float a = random(i);
      float b = random(i + vec2(1.0, 0.0));
      float c = random(i + vec2(0.0, 1.0));
      float d = random(i + vec2(1.0, 1.0));
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  // Dither Matrix (Bayer)
  float dither4x4(vec2 position, float brightness) {
    int x = int(mod(position.x, 4.0));
    int y = int(mod(position.y, 4.0));
    int index = x + y * 4;
    float limit = 0.0;

    if (x < 8) {
      if (index == 0) limit = 0.0625;
      if (index == 1) limit = 0.5625;
      if (index == 2) limit = 0.1875;
      if (index == 3) limit = 0.6875;
      if (index == 4) limit = 0.8125;
      if (index == 5) limit = 0.3125;
      if (index == 6) limit = 0.9375;
      if (index == 7) limit = 0.4375;
      if (index == 8) limit = 0.25;
      if (index == 9) limit = 0.75;
      if (index == 10) limit = 0.125;
      if (index == 11) limit = 0.625;
      if (index == 12) limit = 1.0;
      if (index == 13) limit = 0.5;
      if (index == 14) limit = 0.875;
      if (index == 15) limit = 0.375;
    }
    return brightness < limit ? 0.0 : 1.0;
  }

  void main() {
    vec2 uv = vUv;
    vec2 pixelUv = floor(uv * resolution / 4.0) * 4.0 / resolution; // Pixelate UV
    
    // Dynamic Colors
    vec3 colorBg = vec3(0.01, 0.02, 0.05); // Deep dark blue/black
    vec3 colorAccent1 = vec3(0.55, 0.36, 0.96); // Purple
    vec3 colorAccent2 = vec3(0.92, 0.28, 0.6); // Pink
    vec3 colorAccent3 = vec3(0.23, 0.51, 0.96); // Blue

    // Liquid Metal / Plasma Effect
    float n = noise(pixelUv * 3.0 + time * 0.2);
    float n2 = noise(pixelUv * 6.0 - time * 0.3);
    
    // Circular reveal based on progress
    float dist = length(uv - 0.5);
    float revealRadius = smoothstep(0.0, 1.0, progress) * 1.5;
    float circle = 1.0 - smoothstep(revealRadius, revealRadius + 0.2, dist);
    
    // Mix colors pattern
    vec3 finalColor = mix(colorBg, colorAccent1, n * circle);
    finalColor = mix(finalColor, colorAccent2, n2 * circle * progress);
    finalColor += colorAccent3 * pow(1.0 - dist, 3.0) * 0.2; // Vignette glow

    // Scanline
    float scanline = sin(uv.y * resolution.y * 0.5 + time * 10.0) * 0.05;
    finalColor += scanline;

    // Glitch Effect randomly
    if (random(vec2(time * 10.0, 0.0)) > 0.95) {
       vec2 glitchOffset = vec2(random(vec2(time)) * 0.05 - 0.025, 0.0);
       finalColor += vec3(0.1); // Flash
    }

    // Dithering
    float brightness = (finalColor.r + finalColor.g + finalColor.b) / 3.0;
    float dither = dither4x4(gl_FragCoord.xy, brightness * 1.2); // Boost brightness for dither visibility
    
    // Output mix: Dithered style vs Smooth
    vec3 ditheredColor = finalColor * dither;
    vec3 smoothColor = finalColor;
    
    // Stylish blend
    gl_FragColor = vec4(mix(smoothColor, ditheredColor, 0.6), 1.0);
  }
`

function Preloader({ 
  isLoading, 
  onComplete, 
  duration = 3500 
}: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  
  // Refs for animation control without re-renders
  const progressRef = useRef(0)
  const reqIdRef = useRef<number>()
  const rendererRef = useRef<THREE.WebGLRenderer>()
  const materialRef = useRef<THREE.ShaderMaterial>()
  const geometryRef = useRef<THREE.PlaneGeometry>()
  const textRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  // Define handleCompletion BEFORE useEffect to avoid hoisting issues
  const handleCompletion = () => {
    // Exit Animation sequence
    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete()
      }
    })

    if (overlayRef.current) {
      // White flash glitch
      tl.to(overlayRef.current, {
        backgroundColor: "white",
        opacity: 0.8,
        duration: 0.05,
        yoyo: true,
        repeat: 1
      })
      // Fade out everything
      .to(containerRef.current, {
        opacity: 0,
        duration: 0.5,
        ease: "power2.in"
      })
    }
  }

  useEffect(() => {
        if (!isLoading || !containerRef.current) return
    
        // --- WebGL Support Check ---
        const hasWebGLSupport = () => {
          try {
            const canvas = document.createElement('canvas')
            const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
            return !!gl
          } catch (e) {
            return false
          }
        }

        if (!hasWebGLSupport()) {
          if (process.env.NODE_ENV === 'development') {
            console.info('[Preloader] WebGL not supported, using CSS fallback')
          }
          // Simple CSS-based progress
          const fallbackInterval = setInterval(() => {
            setProgress(prev => {
              if (prev >= 100) {
                clearInterval(fallbackInterval)
                handleCompletion()
                return 100
              }
              return prev + 2
            })
          }, duration / 50)
          
          return () => clearInterval(fallbackInterval)
        }

        // --- THREE.JS SETUP ---
        const width = window.innerWidth
        const height = window.innerHeight
        
        const scene = new THREE.Scene()
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
        
        try {
          const renderer = new THREE.WebGLRenderer({ 
            alpha: true, 
            antialias: false, 
            powerPreference: "high-performance"
          })
          renderer.setSize(width, height)
          renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
          containerRef.current.appendChild(renderer.domElement)
          rendererRef.current = renderer
    
          const material = new THREE.ShaderMaterial({
            uniforms: {
              time: { value: 0 },
              resolution: { value: new THREE.Vector2(width, height) },
              progress: { value: 0 }
            },
            vertexShader,
            fragmentShader
          })
          materialRef.current = material
    
          const geometry = new THREE.PlaneGeometry(2, 2)
          geometryRef.current = geometry // Assign to ref
          const mesh = new THREE.Mesh(geometry, material)
          scene.add(mesh)
      
      // --- ANIMATION LOOP ---
      const startTime = performance.now()
      
      const animate = (time: number) => {
        if (!rendererRef.current || !materialRef.current) return

        const elapsed = time - startTime
        const rawProgress = Math.min(elapsed / duration, 1)
        
        // Easing for progress
        const easedProgress = 1 - Math.pow(1 - rawProgress, 3) // Cubic out
        
        // Update Refs
        progressRef.current = easedProgress
        setProgress(Math.round(easedProgress * 100))

        // Update Shader Uniforms
        materialRef.current.uniforms.time.value = (time - startTime) * 0.001
        materialRef.current.uniforms.progress.value = easedProgress
        
        rendererRef.current.render(scene, camera)

        if (rawProgress < 1) {
          reqIdRef.current = requestAnimationFrame(animate)
        } else {
          // Animation Complete
          handleCompletion()
        }
      }

      reqIdRef.current = requestAnimationFrame(animate)
    } catch (error) {
      console.warn('[Preloader] WebGL error, using fallback')
      // Fallback: manually finish loading if WebGL fails
      const fallbackInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(fallbackInterval)
            handleCompletion()
            return 100
          }
          return prev + 2
        })
      }, duration / 50)
      
      return () => clearInterval(fallbackInterval)
    }

    // --- GSAP ANIMATIONS ---
    const tl = gsap.timeline()

    // Initial reveal
    if (textRef.current && barRef.current) {
      tl.fromTo(textRef.current, 
        { opacity: 0, y: 20, filter: 'blur(10px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: "power3.out" }
      )
      .fromTo(barRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: duration / 1000, ease: "circ.out" },
        "<"
      )
    }

      // --- CLEANUP & RESIZE ---
      const handleResize = () => {
        if (!rendererRef.current || !materialRef.current) return
        const w = window.innerWidth
        const h = window.innerHeight
        rendererRef.current.setSize(w, h)
        materialRef.current.uniforms.resolution.value.set(w, h)
      }
      window.addEventListener('resize', handleResize)
  
      return () => {
        window.removeEventListener('resize', handleResize)
        if (reqIdRef.current) cancelAnimationFrame(reqIdRef.current)
        
        // Proper cleanup order to avoid memory leaks
        if (geometryRef.current) {
          geometryRef.current.dispose()
          geometryRef.current = undefined
        }
        
        if (materialRef.current) {
          materialRef.current.dispose()
          materialRef.current = undefined
        }
        
        if (rendererRef.current) {
          try {
            // Try to force context loss to free GPU resources (optional extension)
            try {
            const gl = rendererRef.current.getContext()
            const loseContext = gl?.getExtension('WEBGL_lose_context')
              if (loseContext) {
                loseContext.loseContext()
              }
            } catch (contextError) {
              // WEBGL_lose_context extension not supported, skip it
            }
            
            // Standard cleanup
            rendererRef.current.dispose()
            
            // Try forceContextLoss if available
            try {
            rendererRef.current.forceContextLoss()
            } catch (e) {
              // Method not available, skip
            }
            
            // Remove DOM element
            if (containerRef.current && rendererRef.current.domElement?.parentNode === containerRef.current) {
              containerRef.current.removeChild(rendererRef.current.domElement)
            }
          } catch (e) {
            // Silent cleanup failure
            console.warn('[Preloader] Cleanup warning:', e)
          }
        rendererRef.current = undefined
      }
    }
  }, [isLoading, duration, onComplete])

  if (!isLoading) return null

  return (
    <div 
      ref={overlayRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#03040c] overflow-hidden"
    >
      {/* WebGL Canvas Container */}
      <div ref={containerRef} className="absolute inset-0 z-0" />

      {/* Grid Overlay (Static Texture) */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Center Content */}
      <div className="relative z-20 w-full max-w-md px-8 flex flex-col items-center">
        
        {/* Large Percent Number */}
        <div className="relative mb-8">
          <h1 className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/0 tracking-tighter"
              style={{ fontFamily: '"JetBrains Mono", monospace' }}>
            {progress}
          </h1>
          <span className="absolute top-0 -right-6 text-2xl font-bold text-purple-500">%</span>
          
          {/* Glitch Shadow Clone */}
          <h1 className="absolute inset-0 text-8xl font-black text-purple-600/30 blur-sm animate-pulse"
               style={{ transform: 'translate(2px, 2px)', fontFamily: '"JetBrains Mono", monospace' }}>
            {progress}
          </h1>
        </div>

        {/* Text Info */}
        <div ref={textRef} className="text-center space-y-2 mb-12">
          <h2 className="text-2xl font-bold text-white tracking-widest uppercase">
            System Initialize
          </h2>
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-purple-300/70">
             <span>ID: {Math.random().toString(36).substring(7).toUpperCase()}</span>
             <span>•</span>
             <span>MEM: OK</span>
             <span>•</span>
             <span>NET: SECURE</span>
          </div>
        </div>

        {/* Loading Bar */}
        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden relative">
           <div 
             ref={barRef}
             className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 origin-left"
             style={{ transform: 'scaleX(0)' }}
           />
        </div>

        {/* Bottom Status */}
        <div className="absolute bottom-[-100px] text-[10px] text-white/20 font-mono w-full text-center">
           LOADING ASSETS ... SHADERS COMPILING ... NEURAL NET SYNC
        </div>

      </div>
    </div>
  )
}

export default Preloader