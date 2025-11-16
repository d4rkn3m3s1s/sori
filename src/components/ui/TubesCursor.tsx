import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface TubesCursorProps {
  tubeCount?: number
  colors?: string[]
  lightColors?: string[]
  lightIntensity?: number
}

export default function TubesCursor({
  tubeCount = 5,
  colors = ['#8B5CF6', '#EC4899', '#3B82F6', '#10B981', '#F59E0B'],
  lightColors = ['#A78BFA', '#F472B6', '#60A5FA', '#34D399', '#FBBF24'],
  lightIntensity = 300
}: TubesCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const tubesRef = useRef<THREE.Mesh[]>([])
  const curvesRef = useRef<THREE.CatmullRomCurve3[]>([])
  const lightsRef = useRef<THREE.PointLight[]>([])
  const mouseRef = useRef({ x: 0, y: 0 })
  const targetMouseRef = useRef({ x: 0, y: 0 })
  const animationFrameRef = useRef<number>()

  useEffect(() => {
    if (!containerRef.current) {
      console.warn('TubesCursor: containerRef.current is null')
      return
    }

    try {
      // Scene setup
      const scene = new THREE.Scene()
      sceneRef.current = scene

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.z = 5
    cameraRef.current = camera

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true,
      antialias: true 
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    
    // Ensure canvas is properly styled
    renderer.domElement.style.position = 'absolute'
    renderer.domElement.style.top = '0'
    renderer.domElement.style.left = '0'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.pointerEvents = 'none'
    
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Create tubes
    const tubes: THREE.Mesh[] = []
    const curves: THREE.CatmullRomCurve3[] = []
    const lights: THREE.PointLight[] = []

    for (let i = 0; i < tubeCount; i++) {
      // Create tube geometry
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0, 0)
      ])

      const geometry = new THREE.TubeGeometry(curve, 20, 0.05, 8, false)
      const material = new THREE.MeshBasicMaterial({
        color: colors[i % colors.length],
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide
      })

      const tube = new THREE.Mesh(geometry, material)
      scene.add(tube)
      tubes.push(tube)
      curves.push(curve)

      // Create point light
      const light = new THREE.PointLight(
        lightColors[i % lightColors.length],
        lightIntensity,
        2
      )
      light.position.set(0, 0, 0)
      scene.add(light)
      lights.push(light)
    }

    tubesRef.current = tubes
    curvesRef.current = curves
    lightsRef.current = lights

    console.log('TubesCursor: Initialized successfully', {
      tubes: tubes.length,
      container: containerRef.current,
      canvas: renderer.domElement,
      scene: scene.children.length
    })

    // Mouse move handler
    const handleMouseMove = (event: MouseEvent) => {
      targetMouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1
      targetMouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1
    }

    window.addEventListener('mousemove', handleMouseMove)

    // Animation loop
    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate)

      // Smooth mouse interpolation
      mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.1
      mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.1

      // Update tubes and lights
      const time = Date.now() * 0.001
      const curves = curvesRef.current
      const tubes = tubesRef.current
      const lights = lightsRef.current
      tubes.forEach((tube, i) => {
        const offset = (i / tubeCount) * Math.PI * 2
        const curve = curves[i]
        const points = curve.points

        // Base position (normalized mouse position) - scaled for better visibility
        const baseX = mouseRef.current.x * 3
        const baseY = mouseRef.current.y * 3
        const baseZ = 0

        // Create flowing tube effect with smooth animation - larger scale
        points[0].set(
          baseX + Math.sin(time + offset) * 0.5,
          baseY + Math.cos(time + offset) * 0.5,
          baseZ
        )
        points[1].set(
          baseX + Math.sin(time + offset + 0.5) * 0.6,
          baseY + Math.cos(time + offset + 0.5) * 0.6,
          baseZ - 0.5
        )
        points[2].set(
          baseX + Math.sin(time + offset + 1) * 0.5,
          baseY + Math.cos(time + offset + 1) * 0.5,
          baseZ - 1
        )
        points[3].set(
          baseX + Math.sin(time + offset + 1.5) * 0.4,
          baseY + Math.cos(time + offset + 1.5) * 0.4,
          baseZ - 1.5
        )

        // Update geometry (dispose old one first to prevent memory leaks)
        const oldGeometry = tube.geometry
        tube.geometry = new THREE.TubeGeometry(curve, 20, 0.05, 8, false)
        oldGeometry.dispose()

        // Update light position
        if (lights[i]) {
          lights[i].position.set(
            baseX + Math.sin(time + offset) * 0.2,
            baseY + Math.cos(time + offset) * 0.2,
            baseZ
          )
        }

        // Rotate tube slightly for dynamic effect
        tube.rotation.z = time * 0.5 + offset
      })

      const currentScene = sceneRef.current
      const currentCamera = cameraRef.current
      const currentRenderer = rendererRef.current
      if (currentScene && currentCamera && currentRenderer) {
        currentRenderer.render(currentScene, currentCamera)
      }
    }

    animate()

    // Handle resize
    const handleResize = () => {
      const currentCamera = cameraRef.current
      const currentRenderer = rendererRef.current
      if (!currentCamera || !currentRenderer) return
      currentCamera.aspect = window.innerWidth / window.innerHeight
      currentCamera.updateProjectionMatrix()
      currentRenderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      try {
        window.removeEventListener('mousemove', handleMouseMove)
        window.removeEventListener('resize', handleResize)

        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current)
        }

        // Dispose geometries and materials using refs
        const tubesToClean = tubesRef.current
        const lightsToClean = lightsRef.current
        const sceneToClean = sceneRef.current

        if (sceneToClean) {
          tubesToClean.forEach(tube => {
            tube.geometry.dispose()
            if (tube.material instanceof THREE.Material) {
              tube.material.dispose()
            }
            sceneToClean.remove(tube)
          })

          lightsToClean.forEach(light => {
            sceneToClean.remove(light)
          })
        }

        if (rendererRef.current && containerRef.current && containerRef.current.contains(rendererRef.current.domElement)) {
          containerRef.current.removeChild(rendererRef.current.domElement)
          rendererRef.current.dispose()
        }
      } catch (error) {
        console.error('TubesCursor: Error during cleanup', error)
      }
    }
    } catch (error) {
      console.error('TubesCursor: Error during initialization', error)
    }
  }, [tubeCount, colors, lightColors, lightIntensity])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none"
      style={{ 
        zIndex: 0,
        top: 0,
        left: 0,
        width: '100%',
        height: '100%'
      }}
    />
  )
}

