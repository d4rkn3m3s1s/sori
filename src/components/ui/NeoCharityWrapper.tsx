import { useRef, useEffect, ReactNode } from 'react'
import * as THREE from 'three'

interface NeoCharityWrapperProps {
  children: ReactNode
  className?: string
}

export function AuroraScene() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // WebGL Support Check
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
      console.warn('[NeoCharityWrapper] WebGL not supported, skipping 3D scene')
      return
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, mount.clientWidth / mount.clientHeight, 0.1, 1000)
    camera.position.z = 6

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setSize(mount.clientWidth, mount.clientHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      mount.appendChild(renderer.domElement)
    } catch (error) {
      console.warn('[NeoCharityWrapper] WebGL context creation failed:', error)
      return
    }

    const geometry = new THREE.IcosahedronGeometry(2.5, 3)
    const material = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      emissive: 0x6366f1,
      emissiveIntensity: 0.6
    })
    const crystal = new THREE.Mesh(geometry, material)
    scene.add(crystal)

    const starGeometry = new THREE.BufferGeometry()
    const starCount = 1000
    const positions = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 20
    }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const starMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.03 })
    const stars = new THREE.Points(starGeometry, starMaterial)
    scene.add(stars)

    const auroraGeometry = new THREE.PlaneGeometry(15, 15, 64, 64)
    const auroraMaterial = new THREE.MeshBasicMaterial({
      color: 0x1d4ed8,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide
    })
    const aurora = new THREE.Mesh(auroraGeometry, auroraMaterial)
    aurora.rotation.x = Math.PI / 2
    aurora.position.y = -2
    scene.add(aurora)

    const ambient = new THREE.AmbientLight(0xffffff, 1.3)
    const point = new THREE.PointLight(0x9333ea, 2, 50)
    point.position.set(2, 4, 4)
    scene.add(ambient, point)

    let frameId: number
    const animate = () => {
      frameId = requestAnimationFrame(animate)
      crystal.rotation.x += 0.002
      crystal.rotation.y += 0.003
      stars.rotation.y += 0.0005

      const pos = auroraGeometry.attributes.position.array as Float32Array
      const time = performance.now() * 0.0003
      for (let i = 0; i < pos.length; i += 3) {
        pos[i + 2] = Math.sin((i / 3 + time) * 0.5) * 0.4
      }
      auroraGeometry.attributes.position.needsUpdate = true

      renderer.render(scene, camera)
    }
    animate()

    const handleResize = () => {
      if (!mount) return
      camera.aspect = mount.clientWidth / mount.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(mount.clientWidth, mount.clientHeight)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      geometry.dispose()
      material.dispose()
      starGeometry.dispose()
      starMaterial.dispose()
      auroraGeometry.dispose()
      auroraMaterial.dispose()
      if (mount && renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div ref={mountRef} className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(139,92,246,0.15),_transparent_60%)] pointer-events-none" />
    </div>
  )
}

export function NeoCharityWrapper({ children, className = '' }: NeoCharityWrapperProps) {
  return (
    <div className={`flex h-screen bg-[#03040c] text-white relative overflow-hidden ${className}`}>
      <AuroraScene />
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .neo-card {
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(24px);
          box-shadow: 0 25px 80px rgba(139, 92, 246, 0.3);
        }
        .neo-card:hover {
          box-shadow: 0 25px 80px rgba(139, 92, 246, 0.5);
          transform: translateY(-2px);
        }
        .neo-text-gradient {
          background: linear-gradient(to right, #ffffff, #a78bfa, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .neo-card .text-gray-900,
        .neo-card .text-gray-700,
        .neo-card .text-gray-600,
        .neo-card .text-gray-400 {
          color: rgba(255, 255, 255, 0.9) !important;
        }
        .neo-card .text-gray-600 {
          color: rgba(255, 255, 255, 0.7) !important;
        }
        .neo-card .text-gray-400 {
          color: rgba(255, 255, 255, 0.6) !important;
        }
        .neo-card .dark\\:text-white {
          color: rgba(255, 255, 255, 0.9) !important;
        }
        .neo-card .dark\\:text-gray-300 {
          color: rgba(255, 255, 255, 0.8) !important;
        }
        .neo-card .dark\\:text-gray-400 {
          color: rgba(255, 255, 255, 0.7) !important;
        }
        .neo-card .bg-gray-50,
        .neo-card .bg-gray-100,
        .neo-card .dark\\:bg-gray-800,
        .neo-card .dark\\:bg-gray-900 {
          background: rgba(0, 0, 0, 0.2) !important;
        }
        .neo-card .border-gray-200,
        .neo-card .border-gray-300,
        .neo-card .dark\\:border-gray-700,
        .neo-card .dark\\:border-gray-800 {
          border-color: rgba(255, 255, 255, 0.1) !important;
        }
      `}</style>
      {children}
    </div>
  )
}





