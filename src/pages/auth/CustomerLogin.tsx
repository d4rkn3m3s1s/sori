import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Card, CardBody, Input, Button, Link, Divider, Chip } from '@nextui-org/react'
import { useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, ArrowLeft, Sparkles, Shield, Clock, Activity } from 'lucide-react'
import * as THREE from 'three'

const canUseWebGL = () => {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    )
  } catch {
    return false
  }
}

function NeonCanvas() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const activateFallback = () => {
      mount.dataset.webgl = 'fallback'
    }

    if (!canUseWebGL()) {
      activateFallback()
      return
    }

    let renderer: THREE.WebGLRenderer | null = null
    let frameId = 0

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      })
    } catch (error) {
      console.warn('[NeonCanvas] WebGL renderer oluşturulamadı:', error)
      activateFallback()
      return
    }

    if (!renderer) {
      activateFallback()
      return
    }

    const getSize = () => {
      const width = mount.clientWidth || window.innerWidth
      const height = mount.clientHeight || window.innerHeight
      return { width, height }
    }

    const scene = new THREE.Scene()
    const { width, height } = getSize()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
    camera.position.z = 5

    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio ?? 1, 2))
    mount.appendChild(renderer.domElement)
    mount.dataset.webgl = 'active'

    const geometry = new THREE.TorusKnotGeometry(1.5, 0.45, 200, 32)
    const material = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      metalness: 0.3,
      emissive: 0x14b8a6,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      wireframe: true
    })
    const knot = new THREE.Mesh(geometry, material)
    scene.add(knot)

    const ambient = new THREE.AmbientLight(0xffffff, 0.6)
    const point = new THREE.PointLight(0x22d3ee, 1.2)
    point.position.set(2, 2, 5)
    scene.add(ambient, point)

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      knot.rotation.x += 0.003
      knot.rotation.y += 0.004
      renderer.render(scene, camera)
    }
    animate()

    const handleResize = () => {
      if (!renderer) return
      const { width: newWidth, height: newHeight } = getSize()
      camera.aspect = newWidth / newHeight
      camera.updateProjectionMatrix()
      renderer.setSize(newWidth, newHeight)
    }

    const handleContextLost = (event: Event) => {
      event.preventDefault?.()
      console.warn('[NeonCanvas] WebGL context kaybedildi, fallback devrede.')
      activateFallback()
      if (renderer) {
        renderer.dispose()
        if (renderer.domElement.parentNode === mount) {
          renderer.domElement.parentNode.removeChild(renderer.domElement)
        }
      }
    }

    window.addEventListener('resize', handleResize)
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost as EventListener, { passive: false })

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', handleResize)
      renderer?.domElement.removeEventListener('webglcontextlost', handleContextLost as EventListener)
      geometry.dispose()
      material.dispose()
      renderer?.dispose()
      if (renderer?.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement)
      }
      if (mount.dataset.webgl !== 'fallback') {
        mount.dataset.webgl = 'pending'
      }
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0 pointer-events-none" data-webgl="pending" aria-hidden="true" />
}

const trustIndicators = [
  { label: 'Canlı Gözetim', value: '324,118 abone', icon: Sparkles },
  { label: 'Güvenlik Seviyesi', value: 'SOC2 • ISO 27001', icon: Shield },
  { label: 'Yanıt Süresi', value: '<120ms giriş onayı', icon: Clock }
]

const featureChips = ['Finance', 'Insight', 'Analytics', 'Growth', 'Data']

function CustomerLogin() {
  const navigate = useNavigate()
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({ email: '', password: '' })

  const toggleVisibility = () => setIsVisible(!isVisible)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/customer/dashboard')
  }
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="neo-auth relative min-h-screen w-full overflow-hidden bg-[#050505] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.15),transparent_55%)] pointer-events-none" />
      <NeonCanvas />
      <div className="relative z-10 grid lg:grid-cols-[1.05fr_0.95fr] min-h-screen">
        <div className="flex flex-col justify-center px-8 md:px-16 space-y-10">
          <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-4 py-2 w-fit backdrop-blur-md text-sm">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Monitoring 324,118 abone • Live status
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h1 className="text-5xl md:text-6xl font-black leading-tight text-[#fef3c7] drop-shadow-[0_10px_35px_rgba(253,224,71,0.35)]">
              See every pulse your company pays for.
            </h1>
            <p className="text-lg text-white/70 max-w-2xl">
              NeoCharity Engine, sosyal sorumluluk aboneliklerini kozmik hassasiyetle izler. Her giriş denemesi analiz edilir, anomaliler yakalanır, limitler korunur.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 text-black font-black px-10 py-6 shadow-[0_15px_60px_rgba(251,191,36,0.45)]"
                onPress={() => navigate('/customer/register')}
              >
                Hesap Oluştur
              </Button>
              <Button
                size="lg"
                variant="bordered"
                className="border-white/20 text-white px-10 py-6"
                onPress={() => navigate('/')}
                startContent={<ArrowLeft className="w-4 h-4" />}
              >
                Ana Sayfa
              </Button>
            </div>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-3">
            {trustIndicators.map(item => (
              <motion.div
                key={item.label}
                whileHover={{ y: -6 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-2xl shadow-lg"
              >
                <div className="text-white/60 text-xs flex items-center gap-2">
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </div>
                <p className="text-base font-semibold mt-2 text-white">{item.value}</p>
              </motion.div>
            ))}
          </div>

  <Card className="bg-white/5 border border-white/10 rounded-2xl max-w-xl shadow-[0_25px_80px_rgba(15,23,42,0.6)]">
            <CardBody className="p-6 flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-200 via-orange-300 to-pink-300 shadow-xl flex items-center justify-center text-black font-black">
                Observ
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold">Observ Audit</p>
                <p className="text-sm text-white/60">3.900+ yinelenen ödeme sorunu otomatik yakalandı.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {featureChips.map(chip => (
                  <Chip key={chip} className="bg-white/10 text-white text-xs">{chip}</Chip>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="flex items-center justify-center px-6 py-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md"
          >
            <Card className="bg-black/70 border border-white/10 rounded-[32px] shadow-[0_30px_80px_rgba(0,0,0,0.75)] backdrop-blur-2xl">
              <CardBody className="p-8 space-y-8">
                <div className="space-y-2 text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/40 text-emerald-300 text-sm">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Güvenli Oturum
                  </div>
                  <h2 className="text-3xl font-black text-white">NeoCharity Girişi</h2>
                  <p className="text-white/60 text-sm">Kozmik panele devam etmek için bilgilerini gir</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <Input
                    type="email"
                    label="E-posta"
                    placeholder="you@qratex.com"
                    value={formData.email}
                    onValueChange={(value) => handleInputChange('email', value)}
                    startContent={<Mail className="w-4 h-4 text-white/40" />}
                    classNames={{
                      input: "text-white",
                      label: "text-white/70",
                      inputWrapper: "bg-white/5 border border-white/15"
                    }}
                    required
                  />

                  <Input
                    label="Şifre"
                    placeholder="••••••••"
                    value={formData.password}
                    onValueChange={(value) => handleInputChange('password', value)}
                    startContent={<Lock className="w-4 h-4 text-white/40" />}
                    endContent={
                      <button className="focus:outline-none" type="button" onClick={toggleVisibility}>
                        {isVisible ? <EyeOff className="w-4 h-4 text-white/40" /> : <Eye className="w-4 h-4 text-white/40" />}
                      </button>
                    }
                    type={isVisible ? "text" : "password"}
                    classNames={{
                      input: "text-white",
                      label: "text-white/70",
                      inputWrapper: "bg-white/5 border border-white/15"
                    }}
                    required
                  />

                  <div className="flex items-center justify-between text-sm">
                    <Link className="text-emerald-300 font-medium cursor-pointer">Şifremi Unuttum</Link>
                    <span className="text-white/50 flex items-center gap-1">
                      <Activity className="w-4 h-4" /> 2FA aktif
                    </span>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 text-black font-bold py-6 text-lg shadow-[0_20px_60px_rgba(16,185,129,0.45)]"
                  >
                    Panoya Devam Et
                  </Button>
                </form>

                <Divider className="bg-white/10" />

                <div className="space-y-3">
                  <Button
                    variant="bordered"
                    className="w-full border-white/20 text-white"
                    startContent={<span className="text-xl">G</span>}
                  >
                    Google ile Giriş Yap
                  </Button>
                  <Button
                    variant="bordered"
                    className="w-full border-white/20 text-white"
                    startContent={<span className="text-xl"></span>}
                  >
                    Apple ile Giriş Yap
                  </Button>
                </div>

                <div className="text-center text-sm text-white/60">
                  Hesabın yok mu?{' '}
                  <Link onClick={() => navigate('/customer/register')} className="text-emerald-300 font-semibold cursor-pointer">
                    Hemen Katıl
                  </Link>
                </div>
              </CardBody>
            </Card>

            <div className="text-center mt-8 text-white/50 text-sm">
              Giriş yaparak <Link className="text-white cursor-pointer">Gizlilik Politikası</Link> ve <Link className="text-white cursor-pointer">Kullanım Şartları</Link>’nı kabul edersiniz.
            </div>
          </motion.div>
        </div>
      </div>
      <style>{`
        .neo-auth {
          font-family: 'Inter', 'Space Grotesk', sans-serif;
        }
        .neo-auth .nextui-input-main-container {
          --nextui-input-placeholder-color: rgba(255,255,255,0.6);
        }
        .neo-auth [data-webgl='active'] canvas {
          animation: neonFloat 14s ease-in-out infinite;
        }
        .neo-auth [data-webgl='fallback'] {
          background: radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.35), transparent 55%),
                      radial-gradient(circle at 80% 0%, rgba(248, 113, 113, 0.3), transparent 45%),
                      radial-gradient(circle at 50% 80%, rgba(16, 185, 129, 0.4), transparent 60%);
          filter: blur(50px);
          opacity: 0.4;
        }
        @keyframes neonFloat {
          0% { transform: scale(1) translateY(0); }
          50% { transform: scale(1.05) translateY(-10px); }
          100% { transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  )
}

export default CustomerLogin

