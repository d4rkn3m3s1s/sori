import { motion } from 'framer-motion'
import { Button, Card, CardBody, Input, Chip, Modal, ModalContent, ModalHeader, ModalBody } from '@nextui-org/react'
import { useNavigate } from 'react-router-dom'
import { useAnimationLevel } from '../contexts/AnimationContext'
import { useState, useEffect, useRef } from 'react'
import { ThemeToggle } from '../components/ui/ThemeToggle'
import * as THREE from 'three'
import { 
  QrCode, 
  Brain, 
  BarChart3, 
  TrendingUp, 
  Users, 
  MessageSquare,
  Star,
  Zap,
  Shield,
  ArrowRight,
  Sun,
  Moon,
  CheckCircle2,
  Sparkles,
  Award,
  Target,
  TrendingDown,
  Clock,
  Mail,
  Play,
  ChevronDown,
  Rocket,
  Globe,
  Lock,
  HeartHandshake,
  Smartphone,
  Laptop,
  Send,
  Check,
  MessageCircle,
  X
} from 'lucide-react'
import ParticleBackground from '../components/ui/ParticleBackground'
import GradientCard from '../components/ui/GradientCard'
import Logo from '../components/ui/Logo'
import { AuroraTextEffect } from '../components/lightswind/aurora-text-effect'

// Dither Shader WebGL Scene Component
function DitherShaderScene() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // WebGL capability check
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

    if (!canUseWebGL()) {
      mount.dataset.webgl = 'fallback'
      return
    }

    let renderer: THREE.WebGLRenderer | null = null
    let frameId: number | null = null

    try {
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 1000)
      camera.position.z = 5

      renderer = new THREE.WebGLRenderer({ 
        antialias: true, 
        alpha: true,
        powerPreference: 'high-performance'
      })
      
      if (!renderer) {
        mount.dataset.webgl = 'fallback'
        return
      }

      renderer.setSize(mount.clientWidth, mount.clientHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio ?? 1, 2))
      mount.appendChild(renderer.domElement)
      mount.dataset.webgl = 'active'

      // Dither Shader Material
      const ditherVertexShader = `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `

      const ditherFragmentShader = `
        uniform float time;
        uniform vec2 resolution;
        varying vec2 vUv;
        
        // Dither matrix for ordered dithering
        float ditherMatrix[16] = float[](
          0.0,  8.0,  2.0,  10.0,
          12.0, 4.0,  14.0, 6.0,
          3.0,  11.0, 1.0,  9.0,
          15.0, 7.0,  13.0, 5.0
        );
        
        float dither(vec2 uv) {
          int x = int(mod(uv.x * resolution.x, 4.0));
          int y = int(mod(uv.y * resolution.y, 4.0));
          return ditherMatrix[y * 4 + x] / 16.0;
        }
        
        vec3 rgb2hsv(vec3 c) {
          vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
          vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
          vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
          float d = q.x - min(q.w, q.y);
          float e = 1.0e-10;
          return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
        }
        
        vec3 hsv2rgb(vec3 c) {
          vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
          vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
          return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
        }
        
        void main() {
          vec2 uv = vUv;
          
          // Create animated gradient background
          vec3 color1 = vec3(0.545, 0.361, 0.965); // Purple
          vec3 color2 = vec3(0.925, 0.282, 0.565); // Pink
          vec3 color3 = vec3(0.373, 0.710, 0.984); // Blue
          
          // Animated gradient
          float t = time * 0.3;
          vec2 p = uv * 2.0 - 1.0;
          float angle = atan(p.y, p.x) + t;
          float dist = length(p);
          
          vec3 color = mix(
            mix(color1, color2, sin(angle + dist * 2.0) * 0.5 + 0.5),
            color3,
            sin(angle * 0.7 + dist * 3.0) * 0.5 + 0.5
          );
          
          // Add noise for texture
          float noise = fract(sin(dot(uv * 100.0, vec2(12.9898, 78.233))) * 43758.5453);
          color += noise * 0.1;
          
          // Apply dithering
          float ditherValue = dither(uv);
          float threshold = 0.5;
          color = step(ditherValue, color);
          
          // Add scanline effect
          float scanline = sin(uv.y * resolution.y * 0.7) * 0.02 + 0.98;
          color *= scanline;
          
          // Vignette effect
          float vignette = 1.0 - smoothstep(0.3, 1.0, dist);
          color *= vignette;
          
          gl_FragColor = vec4(color, 0.15);
        }
      `

      const ditherMaterial = new THREE.ShaderMaterial({
        uniforms: {
          time: { value: 0 },
          resolution: { value: new THREE.Vector2(mount.clientWidth, mount.clientHeight) }
        },
        vertexShader: ditherVertexShader,
        fragmentShader: ditherFragmentShader,
        transparent: true
      })

      const plane = new THREE.PlaneGeometry(50, 50)
      const mesh = new THREE.Mesh(plane, ditherMaterial)
      scene.add(mesh)

      // Particles only
      const particleGeometry = new THREE.BufferGeometry()
      const particleCount = 500
      const positions = new Float32Array(particleCount * 3)
      for (let i = 0; i < particleCount * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 10
      }
      particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      const particleMaterial = new THREE.PointsMaterial({ 
        color: 0xffffff, 
        size: 0.02,
        transparent: true,
        opacity: 0.6
      })
      const particles = new THREE.Points(particleGeometry, particleMaterial)
      scene.add(particles)

      const ambient = new THREE.AmbientLight(0xffffff, 0.5)
      const point = new THREE.PointLight(0x9333ea, 1.5, 50)
      point.position.set(2, 4, 4)
      scene.add(ambient, point)

      let time = 0
      const animate = () => {
        if (!renderer) return
        frameId = requestAnimationFrame(animate)
        time += 0.01
        
        ditherMaterial.uniforms.time.value = time
        particles.rotation.y += 0.001

        renderer.render(scene, camera)
      }
      animate()

      const handleResize = () => {
        if (!mount || !renderer) return
        camera.aspect = mount.clientWidth / mount.clientHeight
        camera.updateProjectionMatrix()
        renderer.setSize(mount.clientWidth, mount.clientHeight)
        ditherMaterial.uniforms.resolution.value.set(mount.clientWidth, mount.clientHeight)
      }

      window.addEventListener('resize', handleResize)

      return () => {
        if (frameId) cancelAnimationFrame(frameId)
        window.removeEventListener('resize', handleResize)
        plane.dispose()
        ditherMaterial.dispose()
        particleGeometry.dispose()
        particleMaterial.dispose()
        renderer?.dispose()
        if (renderer?.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement)
        }
      }
    } catch (error) {
      console.warn('[DitherShaderScene] WebGL renderer oluşturulamadı:', error)
      mount.dataset.webgl = 'fallback'
      return () => {}
    }
  }, [])

  return (
    <div 
      ref={mountRef} 
      className="absolute inset-0 pointer-events-none z-0" 
      data-webgl="pending"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(139,92,246,0.1),_transparent_70%)] pointer-events-none" />
      <style>{`
        [data-webgl="fallback"] {
          background: radial-gradient(circle at center, rgba(139,92,246,0.1), transparent 70%);
        }
      `}</style>
    </div>
  )
}

// Counter Animation Component
function CounterAnimation({ value, suffix }: { value: number; suffix: string }) {
  const [displayValue, setDisplayValue] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  
  useEffect(() => {
    if (hasAnimated) return
    
    let startTime: number
    let animationFrame: number
    const duration = 2000
    
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      
      setDisplayValue(Math.floor(progress * value))
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      } else {
        setHasAnimated(true)
      }
    }
    
    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [value, hasAnimated])
  
  return <>{displayValue.toLocaleString()}{suffix}</>
}

function LandingPage() {
  const navigate = useNavigate()
  const { isReduced } = useAnimationLevel()
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  // Removed heavy scroll animations for performance

  const stats = [
    { label: 'Aktif Kullanıcı', value: 12500, suffix: '+', icon: Users },
    { label: 'Toplanan Feedback', value: 250000, suffix: '+', icon: MessageSquare },
    { label: 'Memnuniyet Oranı', value: 98, suffix: '%', icon: Star },
    { label: 'Ortalama Yanıt Süresi', value: 24, suffix: 'sn', icon: Clock }
  ]

  const features = [
    {
      icon: QrCode,
      title: 'QR ile Anında Geri Bildirim',
      description: 'Tek bir tarama ile müşterilerinizden hızlıca geri bildirim alın.',
      gradient: 'primary' as const
    },
    {
      icon: Brain,
      title: 'Akıllı Duygu Analizi',
      description: 'Yapay zeka müşteri duygularını anlayıp size önerir.',
      gradient: 'secondary' as const
    },
    {
      icon: BarChart3,
      title: 'Anlık Raporlar & İçgörüler',
      description: 'Her şeyi tek ekranda görün, hemen harekete geçin.',
      gradient: 'tertiary' as const
    },
    {
      icon: TrendingUp,
      title: 'Deneyimi Sürekli Geliştirin',
      description: 'Verilerle desteklenen kararlarla müşteri mutluluğunu artırın.',
      gradient: 'primary' as const
    }
  ]

  const testimonials = [
    {
      name: 'Ahmet Yılmaz',
      role: 'Restoran Sahibi',
      content: 'Qratex sayesinde müşteri memnuniyetimiz %40 arttı. AI analizleri gerçekten çok değerli!',
      rating: 5,
      avatar: '👨‍💼',
      company: 'Lezzet Durağı'
    },
    {
      name: 'Elif Kaya',
      role: 'Otel Müdürü',
      content: 'QR kod sistemi çok pratik. Müşterilerimiz kolayca geri bildirim bırakabiliyor.',
      rating: 5,
      avatar: '👩‍💼',
      company: 'Grand Hotel Istanbul'
    },
    {
      name: 'Mehmet Demir',
      role: 'Kafe Sahibi',
      content: 'Canlı raporlama özelliği sayesinde sorunları hemen fark edip çözüyoruz.',
      rating: 5,
      avatar: '👨‍🍳',
      company: 'Aroma Coffee'
    }
  ]

  const pricingPlans = [
    {
      name: 'Starter',
      price: '₺0',
      period: '/ay',
      description: 'Küçük işletmeler için ideal başlangıç',
      features: [
        '100 feedback/ay',
        '1 QR kod',
        'Temel analitik',
        'Email destek',
        'Mobil uygulama'
      ],
      popular: false,
      color: 'from-qratex-purple/80 to-qratex-surface'
    },
    {
      name: 'Professional',
      price: '₺299',
      period: '/ay',
      description: 'Büyüyen işletmeler için güçlü çözüm',
      features: [
        'Sınırsız feedback',
        'Sınırsız QR kod',
        'AI sentiment analizi',
        'Gelişmiş raporlama',
        'Öncelikli destek',
        'API erişimi',
        'Özel entegrasyonlar'
      ],
      popular: true,
      color: 'from-qratex-purple to-qratex-magenta'
    },
    {
      name: 'Enterprise',
      price: 'Özel',
      period: '',
      description: 'Kurumsal çözümler ve özel gereksinimler',
      features: [
        'Tüm Professional özellikler',
        'Özel AI modelleri',
        'Özel entegrasyonlar',
        '7/24 destek',
        'SLA garantisi',
        'Eğitim ve danışmanlık',
        'White-label çözüm'
      ],
      popular: false,
      color: 'from-qratex-cyan to-qratex-purple'
    }
  ]

  const handleSubscribe = () => {
    if (email) {
      setIsSubscribed(true)
      setTimeout(() => {
        setEmail('')
        setIsSubscribed(false)
      }, 3000)
    }
  }

  const [openFAQ, setOpenFAQ] = useState<number | null>(null)
  const [showBanner, setShowBanner] = useState(true)
  const [showVideoModal, setShowVideoModal] = useState(false)
  const [showCookieBanner, setShowCookieBanner] = useState(true)

  // Check if cookies were already accepted
  useEffect(() => {
    const accepted = localStorage.getItem('qratex-cookies-accepted')
    if (accepted === 'true') {
      setShowCookieBanner(false)
    }
  }, [])

  const faqs = [
    {
      question: 'QRATEX nedir ve nasıl çalışır?',
      answer: 'QRATEX, QR kod tabanlı müşteri geri bildirim platformudur. Müşterileriniz QR kodu tarayarak anında geri bildirim bırakabilir, siz de AI destekli analizlerle bu geri bildirimleri değerlendirebilirsiniz.'
    },
    {
      question: 'Ücretsiz deneme süresi var mı?',
      answer: 'Evet! 14 gün boyunca tüm özellikleri ücretsiz deneyebilirsiniz. Kredi kartı bilgisi gerekmez ve istediğiniz zaman iptal edebilirsiniz.'
    },
    {
      question: 'Kaç tane QR kod oluşturabilirim?',
      answer: 'Starter planında 1 QR kod, Professional ve Enterprise planlarda sınırsız QR kod oluşturabilirsiniz. Her QR kod farklı lokasyonlar veya ürünler için özelleştirilebilir.'
    },
    {
      question: 'AI analizi nasıl çalışır?',
      answer: 'Yapay zeka teknolojimiz, müşteri yorumlarını otomatik olarak analiz eder, duygu analizi yapar ve size içgörüler sunar. Olumlu/olumsuz yorumları ayırır ve trend analizi yapabilirsiniz.'
    },
    {
      question: 'Verilerim güvende mi?',
      answer: 'Kesinlikle! ISO 27001 sertifikalıyız ve GDPR uyumluyuz. Tüm verileriniz şifrelenmiş olarak saklanır ve hiçbir zaman üçüncü taraflarla paylaşılmaz.'
    },
    {
      question: 'Mobil uygulama var mı?',
      answer: 'Evet! iOS ve Android için mobil uygulamamız mevcuttur. Web paneli ile tam entegre çalışır ve anında bildirimler alabilirsiniz.'
    },
    {
      question: 'Başka sistemlerle entegrasyon yapabiliyor muyum?',
      answer: 'Professional ve Enterprise planlarda API erişimi sunuyoruz. Slack, WhatsApp, Email ve daha fazla platformla entegrasyon yapabilirsiniz.'
    },
    {
      question: 'Destek nasıl alabilirim?',
      answer: 'Email, canlı chat ve telefon desteği sunuyoruz. Professional plan için öncelikli destek, Enterprise plan için 7/24 destek mevcuttur.'
    }
  ]

  const clientLogos = [
    { name: 'Starbucks', icon: '☕' },
    { name: 'McDonalds', icon: '🍔' },
    { name: 'Hilton', icon: '🏨' },
    { name: 'Nike', icon: '👟' },
    { name: 'Apple', icon: '🍎' },
    { name: 'Amazon', icon: '📦' },
    { name: 'Tesla', icon: '⚡' },
    { name: 'Netflix', icon: '🎬' }
  ]

  return (
    <div className="min-h-screen relative overflow-hidden bg-white dark:bg-qratex-dark">
      <ParticleBackground />
      
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 p-4 sm:p-6"
      >
        <nav className="flex justify-between items-center max-w-7xl mx-auto">
          <Logo size="md" animated={true} showText={true} />
          
          <div className="flex items-center space-x-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <Button
                isIconOnly
                variant="bordered"
                onPress={() => {
                  const root = document.documentElement
                  const hasDark = root.classList.contains('dark')
                  if (hasDark) {
                    root.classList.remove('dark')
                    localStorage.setItem('qratex-theme', 'light')
                  } else {
                    root.classList.add('dark')
                    localStorage.setItem('qratex-theme', 'dark')
                  }
                }}
                className="
                  relative overflow-hidden
                  bg-white/10 dark:bg-black/10
                  backdrop-blur-md
                  border border-white/20 dark:border-white/10
                  hover:bg-white/20 dark:hover:bg-black/20
                  hover:border-white/30 dark:hover:border-white/20
                  shadow-lg shadow-black/5 dark:shadow-black/20
                  transition-all duration-300 ease-out
                  before:absolute before:inset-0
                  before:bg-gradient-to-r before:from-white/10 before:to-transparent
                  before:opacity-0 hover:before:opacity-100
                  before:transition-opacity before:duration-300
                  after:absolute after:inset-0
                  after:bg-gradient-to-br after:from-white/5 after:to-transparent
                  after:opacity-0 hover:after:opacity-100
                  after:transition-opacity after:duration-500
                "
              >
                <motion.div
                  initial={false}
                  animate={{ rotate: 0 }}
                  whileHover={{ rotate: 180 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="relative z-10"
                >
                  <Sun className="w-5 h-5 text-amber-400 dark:hidden drop-shadow-sm" />
                  <Moon className="w-5 h-5 text-blue-300 hidden dark:block drop-shadow-sm" />
                </motion.div>
                
                {/* Liquid Glass Shine Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />
              </Button>
            </motion.div>
            <Button 
              variant="ghost" 
              onPress={() => navigate('/dealer/login')}
              className="text-gray-700 hover:text-qratex-purple dark:text-gray-300 dark:hover:text-qratex-cyan"
            >
              Bayi Girişi
            </Button>
            <Button 
              variant="ghost"
              onPress={() => navigate('/customer/login')}
              className="text-gray-700 hover:text-qratex-purple dark:text-gray-300 dark:hover:text-qratex-cyan"
            >
              Müşteri Girişi
            </Button>
          </div>
        </nav>
      </motion.header>

      {/* Limited Time Offer Banner */}
      {showBanner && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          className="relative z-10 bg-qratex-gradient text-white shadow-lg shadow-qratex-purple/30"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 flex-1">
                <Sparkles className="w-5 h-5 animate-pulse" />
                <div className="flex-1">
                  <p className="text-sm sm:text-base font-semibold">
                    🎉 <strong>Sınırlı Süre!</strong> İlk 100 kayda <strong>%40 indirim</strong> + 
                    <strong> 3 ay ücretsiz</strong> Professional plan!
                  </p>
                  <p className="text-xs sm:text-sm text-purple-200 dark:text-purple-300 mt-1 italic">
                    ✨ Müşteri deneyiminizi dönüştürün, işletmenizi büyütün!
                  </p>
                </div>
                <Button
                  size="sm"
                  className="bg-white text-red-600 font-bold hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50"
                  onPress={() => navigate('/dealer/register')}
                >
                  Hemen Al
                </Button>
                <button
                  onClick={() => setShowBanner(false)}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Hero Section */}
      <section className="relative z-10 px-4 sm:px-6 py-12 sm:py-16 md:py-20 overflow-hidden">
      {/* DitherShaderScene kaldırıldı */}
      {/* <DitherShaderScene /> */}
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="text-gray-900 dark:text-white">Transform Feedback Into </span>
                <AuroraTextEffect 
                  colors={['#1FB7FF', '#7A3BFF', '#C840FF', '#1FB7FF']}
                  duration={4}
                  className="inline"
                >
                  Actionable Intelligence
                </AuroraTextEffect>
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                AI ile müşteri geri bildiriminizi anlayın, geliştirin, büyütün. 
                QR tabanlı hızlı geri bildirim toplama ve gerçek zamanlı analiz platformu.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-qratex-gradient text-white font-semibold px-8 py-4 text-lg shadow-lg shadow-qratex-purple/30 hover:shadow-qratex-magenta/50 transition-all"
                  onPress={() => navigate('/dealer/register')}
                  endContent={<ArrowRight className="w-5 h-5" />}
                >
                  Ücretsiz Başla
                </Button>
                <Button
                  size="lg"
                  variant="bordered"
                  className="border-2 border-qratex-purple text-qratex-purple dark:text-qratex-cyan font-semibold px-8 py-4 text-lg hover:bg-qratex-purple/10 dark:hover:bg-qratex-cyan/10"
                  onPress={() => setShowVideoModal(true)}
                  startContent={<Play className="w-5 h-5" />}
                >
                  Demo İzle
                </Button>
              </div>
              
                <div className="flex items-center space-x-8 mt-8 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4 text-qratex-cyan" />
                    <span>Kredi Kartı Gerektirmez</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Zap className="w-4 h-4 text-qratex-magenta" />
                    <span>5 Dakikada Kurulum</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-qratex-purple" />
                    <span>Sınırsız Kullanıcı</span>
                  </div>
                </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10">
                <motion.div
                  whileHover={{ scale: 1.02, rotate: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                    className="
                    relative overflow-hidden
                    bg-gradient-to-br from-qratex-dark to-black/95
                    backdrop-blur-xl
                    border border-qratex-cyan/20 dark:border-qratex-purple/20
                    shadow-2xl shadow-qratex-purple/20 dark:shadow-qratex-cyan/20
                    rounded-2xl
                    transform rotate-3 hover:rotate-0
                    transition-all duration-500 ease-out
                    before:absolute before:inset-0
                    before:bg-gradient-to-br before:from-qratex-cyan/5 before:via-transparent before:to-qratex-magenta/5
                    before:opacity-0 hover:before:opacity-100
                    before:transition-opacity before:duration-500
                    after:absolute after:inset-0
                    after:bg-gradient-to-tr after:from-transparent after:via-qratex-purple/10 after:to-transparent
                    after:opacity-0 hover:after:opacity-100
                    after:transition-opacity after:duration-700
                  "
                >
                  <div className="relative z-10 p-8">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold text-white drop-shadow-sm">
                        Dashboard Preview
                      </h3>
                      <div className="flex space-x-2">
                        <motion.div 
                          className="w-3 h-3 bg-qratex-cyan rounded-full shadow-lg shadow-qratex-cyan/50"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                        />
                        <motion.div 
                          className="w-3 h-3 bg-qratex-purple rounded-full shadow-lg shadow-qratex-purple/50"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                        />
                        <motion.div 
                          className="w-3 h-3 bg-qratex-magenta rounded-full shadow-lg shadow-qratex-magenta/50"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <motion.div 
                        whileHover={{ scale: 1.05, y: -5 }}
                        transition={{ duration: 0.2 }}
                        className="
                          relative overflow-hidden
                          bg-gradient-to-br from-qratex-cyan/30 to-qratex-cyan/20
                          backdrop-blur-sm
                          border border-qratex-cyan/50 dark:border-qratex-cyan/40
                          p-4 rounded-xl
                          shadow-lg shadow-qratex-cyan/20
                          hover:shadow-xl hover:shadow-qratex-cyan/40
                          transition-all duration-300
                        "
                      >
                        <p className="text-sm text-white/90 font-medium">Total Feedback</p>
                        <p className="text-3xl font-bold text-white drop-shadow-lg">2,847</p>
                        <p className="text-sm text-qratex-cyan font-bold drop-shadow-md">+12%</p>
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                          initial={{ x: '-100%' }}
                          whileHover={{ x: '100%' }}
                          transition={{ duration: 0.6 }}
                        />
                      </motion.div>
                      
                      <motion.div 
                        whileHover={{ scale: 1.05, y: -5 }}
                        transition={{ duration: 0.2 }}
                        className="
                          relative overflow-hidden
                          bg-gradient-to-br from-qratex-purple/30 to-qratex-purple/20
                          backdrop-blur-sm
                          border border-qratex-purple/50 dark:border-qratex-purple/40
                          p-4 rounded-xl
                          shadow-lg shadow-qratex-purple/20
                          hover:shadow-xl hover:shadow-qratex-purple/40
                          transition-all duration-300
                        "
                      >
                        <p className="text-sm text-white/90 font-medium">Satisfaction</p>
                        <p className="text-3xl font-bold text-white drop-shadow-lg">4.8</p>
                        <div className="flex text-qratex-purple drop-shadow-md">
                          {[...Array(5)].map((_, i) => (
                            <motion.div
                              key={i}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: i * 0.1, duration: 0.3 }}
                            >
                              <Star className="w-4 h-4 fill-current drop-shadow-sm" />
                            </motion.div>
                          ))}
                        </div>
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                          initial={{ x: '-100%' }}
                          whileHover={{ x: '100%' }}
                          transition={{ duration: 0.6 }}
                        />
                      </motion.div>
                    </div>
                    
                    <motion.div 
                      whileHover={{ scale: 1.02, y: -2 }}
                      transition={{ duration: 0.2 }}
                      className="
                        relative overflow-hidden
                        bg-gradient-to-r from-qratex-magenta/30 to-qratex-magenta/20
                        backdrop-blur-sm
                        border border-qratex-magenta/50 dark:border-qratex-magenta/40
                        p-4 rounded-xl
                        shadow-lg shadow-qratex-magenta/20
                        hover:shadow-xl hover:shadow-qratex-magenta/40
                        transition-all duration-300
                      "
                    >
                      <p className="text-sm text-white/90 mb-2 font-semibold">AI Insights</p>
                      <p className="text-sm text-white/95 font-medium">
                        "Müşteri memnuniyeti son hafta %15 arttı. Hizmet kalitesi övgüleri dikkat çekiyor."
                      </p>
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                        initial={{ x: '-100%' }}
                        whileHover={{ x: '100%' }}
                        transition={{ duration: 0.8 }}
                      />
                    </motion.div>
                  </div>
                  
                  {/* Liquid Glass Shine Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                  />
                </motion.div>
              </div>
              
              {/* Floating elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-qratex-cyan to-qratex-purple rounded-full opacity-20 blur-xl"
              />
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-qratex-purple to-qratex-magenta rounded-full opacity-20 blur-xl"
              />
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center space-y-2"
          >
            <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">
              Aşağı Kaydır
            </span>
            <ChevronDown className="w-6 h-6 text-qratex-purple dark:text-qratex-cyan" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 px-4 sm:px-6 py-12 sm:py-16 md:py-20 bg-gradient-to-br from-qratex-cyan/5 via-qratex-purple/5 to-qratex-magenta/5 dark:from-qratex-dark dark:via-qratex-surface/50 dark:to-qratex-dark">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <Chip 
              startContent={<Sparkles className="w-4 h-4" />}
              variant="flat" 
              className="mb-4 bg-gradient-to-r from-qratex-cyan/20 to-qratex-purple/20 border border-qratex-cyan/30 text-qratex-purple dark:text-qratex-cyan"
            >
              Güvenilir Platform
            </Chip>
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-qratex-cyan via-qratex-purple to-qratex-magenta text-transparent bg-clip-text mb-4">
              Rakamlarla QRATEX
            </h2>
            <p className="text-lg text-gray-700 dark:text-white/90 font-medium">
              Binlerce işletme QRATEX ile büyüyor
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="glass backdrop-blur-xl border-white/20 hover:shadow-2xl hover:scale-105 transition-all duration-300">
                    <CardBody className="p-6 text-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                        className="inline-flex p-3 rounded-full bg-qratex-gradient mb-4 shadow-lg shadow-qratex-purple/30"
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </motion.div>
                      <motion.div
                        className="text-4xl font-bold bg-qratex-gradient bg-clip-text text-transparent mb-2"
                      >
                        <CounterAnimation value={stat.value} suffix={stat.suffix} />
                      </motion.div>
                      <p className="text-sm text-gray-700 dark:text-white/80 font-semibold">
                        {stat.label}
                      </p>
                    </CardBody>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Social Proof Badges */}
      <section className="relative z-10 px-4 sm:px-6 py-8 bg-gradient-to-r from-white/90 via-qratex-cyan/5 to-white/90 dark:from-qratex-dark/90 dark:via-qratex-surface/50 dark:to-qratex-dark/90 backdrop-blur-sm border-y border-qratex-cyan/20 dark:border-qratex-purple/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            <motion.a 
              href="https://www.iso.org/standard/27001"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-br from-qratex-cyan/20 to-qratex-cyan/10 border border-qratex-cyan/40 dark:border-qratex-cyan/30 hover:shadow-lg hover:shadow-qratex-cyan/20 transition-all cursor-pointer backdrop-blur-sm"
            >
              <CheckCircle2 className="w-5 h-5 text-qratex-cyan dark:text-qratex-cyan" />
              <span className="font-semibold text-qratex-cyan dark:text-white/90">ISO 27001 Sertifikalı</span>
            </motion.a>
            <motion.a 
              href="https://gdpr.eu/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-br from-qratex-purple/20 to-qratex-purple/10 border border-qratex-purple/40 dark:border-qratex-purple/30 hover:shadow-lg hover:shadow-qratex-purple/20 transition-all cursor-pointer backdrop-blur-sm"
            >
              <Shield className="w-5 h-5 text-qratex-purple dark:text-qratex-purple" />
              <span className="font-semibold text-qratex-purple dark:text-white/90">GDPR Uyumlu</span>
            </motion.a>
            <motion.a 
              href="https://www.g2.com/categories/feedback-management"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-br from-qratex-magenta/20 to-qratex-magenta/10 border border-qratex-magenta/40 dark:border-qratex-magenta/30 hover:shadow-lg hover:shadow-qratex-magenta/20 transition-all cursor-pointer backdrop-blur-sm"
            >
              <Award className="w-5 h-5 text-qratex-magenta dark:text-qratex-magenta" />
              <span className="font-semibold text-qratex-magenta dark:text-white/90">Best SaaS 2024</span>
            </motion.a>
            <motion.a 
              href="https://www.trustpilot.com/review/qratex.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-br from-qratex-cyan/20 via-qratex-purple/15 to-qratex-magenta/20 border border-qratex-purple/40 dark:border-qratex-purple/30 hover:shadow-lg hover:shadow-qratex-purple/20 transition-all cursor-pointer backdrop-blur-sm"
            >
              <Star className="w-5 h-5 text-qratex-magenta dark:text-qratex-cyan fill-current" />
              <span className="font-semibold text-qratex-purple dark:text-white/90">4.9/5 Trustpilot</span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 px-4 sm:px-6 py-12 sm:py-16 md:py-20 bg-white/50 dark:bg-qratex-dark/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Müşteri Sesini Dinleyin, İşinizi Büyütün
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Yapay zeka destekli platformumuzla müşteri geri bildirimlerini kolayca toplayın, 
              anlayın ve değerli içgörülere dönüştürün.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <GradientCard gradient={feature.gradient}>
                  <div className="text-center">
                    <div className={`inline-flex p-4 rounded-xl mb-4 shadow-lg ${
                      feature.gradient === 'primary' ? 'bg-gradient-to-br from-qratex-purple to-qratex-magenta shadow-qratex-purple/30' :
                      feature.gradient === 'secondary' ? 'bg-gradient-to-br from-qratex-cyan to-qratex-purple shadow-qratex-cyan/30' :
                      'bg-gradient-to-br from-qratex-magenta to-qratex-cyan shadow-qratex-magenta/30'
                    }`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </GradientCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative z-10 px-4 sm:px-6 py-12 sm:py-16 md:py-20 bg-gradient-to-br from-white to-qratex-cyan/10 dark:from-qratex-dark dark:to-qratex-purple/10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <Chip 
              startContent={<Rocket className="w-4 h-4" />}
              variant="flat" 
              className="mb-4 bg-gradient-to-r from-qratex-magenta/20 to-qratex-cyan/20 border border-qratex-magenta/30 text-qratex-magenta dark:text-qratex-cyan"
            >
              Nasıl Çalışır?
            </Chip>
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-qratex-cyan via-qratex-purple to-qratex-magenta text-transparent bg-clip-text mb-4">
              Başlamak Çok Kolay
            </h2>
            <p className="text-lg text-gray-700 dark:text-white/90 font-medium max-w-2xl mx-auto">
              Sadece 3 adımda müşterilerinizden geri bildirim almaya başlayın. Kurulum dakikalar alır.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connection Lines */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-qratex-cyan via-qratex-purple to-qratex-magenta dark:from-qratex-cyan/50 dark:via-qratex-purple/50 dark:to-qratex-magenta/50 -translate-y-1/2 z-0" />
            
            {/* Step 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative z-10"
            >
              <Card className="glass backdrop-blur-xl border-white/20 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                <CardBody className="p-8 text-center">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="inline-flex w-20 h-20 rounded-full bg-gradient-to-br from-qratex-purple to-qratex-magenta items-center justify-center mb-6 relative shadow-lg shadow-qratex-purple/40"
                    >
                      <span className="text-3xl font-bold text-white">1</span>
                      <div className="absolute -top-2 -right-2">
                        <Sparkles className="w-8 h-8 text-qratex-cyan" />
                      </div>
                    </motion.div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-qratex-purple to-qratex-magenta text-transparent bg-clip-text mb-3">
                    Ücretsiz Kayıt Ol
                  </h3>
                  <p className="text-gray-700 dark:text-white/85 leading-relaxed font-medium">
                    Email adresinizle hemen kaydolun. Kredi kartı gerektirmez, kurulum ücreti yok.
                  </p>
                </CardBody>
              </Card>
            </motion.div>

            {/* Step 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative z-10"
            >
              <Card className="glass backdrop-blur-xl border-white/20 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                <CardBody className="p-8 text-center">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      className="inline-flex w-20 h-20 rounded-full bg-gradient-to-br from-qratex-cyan to-qratex-purple items-center justify-center mb-6 relative shadow-lg shadow-qratex-cyan/40"
                    >
                      <span className="text-3xl font-bold text-white">2</span>
                      <div className="absolute -top-2 -right-2">
                        <QrCode className="w-8 h-8 text-white" />
                      </div>
                    </motion.div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-qratex-cyan to-qratex-purple text-transparent bg-clip-text mb-3">
                    QR Kod Oluştur
                  </h3>
                  <p className="text-gray-700 dark:text-white/85 leading-relaxed font-medium">
                    Birkaç tıklamayla QR kodunuzu oluşturun. Masalara, menülere veya faturalara ekleyin.
                  </p>
                </CardBody>
              </Card>
            </motion.div>

            {/* Step 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="relative z-10"
            >
              <Card className="glass backdrop-blur-xl border-white/20 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                <CardBody className="p-8 text-center">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="inline-flex w-20 h-20 rounded-full bg-gradient-to-br from-qratex-magenta to-qratex-cyan items-center justify-center mb-6 relative shadow-lg shadow-qratex-magenta/40"
                    >
                      <span className="text-3xl font-bold text-white">3</span>
                      <div className="absolute -top-2 -right-2">
                        <Brain className="w-8 h-8 text-white" />
                      </div>
                    </motion.div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-qratex-magenta to-qratex-cyan text-transparent bg-clip-text mb-3">
                    AI İle Analiz Et
                  </h3>
                  <p className="text-gray-700 dark:text-white/85 leading-relaxed font-medium">
                    Geri bildirimleri AI ile otomatik analiz edin. Anında içgörü elde edin, aksiyonlar alın.
                  </p>
                </CardBody>
              </Card>
            </motion.div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-center mt-12"
          >
            <Button
              size="lg"
              className="bg-qratex-gradient text-white font-semibold px-12 py-6 text-lg shadow-lg shadow-qratex-purple/40 hover:shadow-qratex-magenta/50"
              onPress={() => navigate('/dealer/register')}
              endContent={<ArrowRight className="w-5 h-5" />}
            >
              Hemen Başla - Ücretsiz
            </Button>
            <p className="text-sm text-gray-600 dark:text-white/70 mt-4 font-medium">
              14 gün ücretsiz deneme • Kredi kartı gerektirmez
            </p>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative z-10 px-4 sm:px-6 py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-qratex-cyan via-qratex-purple to-qratex-magenta text-transparent bg-clip-text mb-4">
              Müşterilerimiz Ne Diyor?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-white/90 font-medium">
              Binlerce işletme Qratex ile müşteri deneyimini geliştiriyor.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="glass backdrop-blur-xl border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardBody className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-full bg-qratex-gradient flex items-center justify-center text-2xl mr-3 shadow-lg shadow-qratex-purple/30">
                        {testimonial.avatar}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {testimonial.role}
                        </p>
                        <p className="text-xs text-qratex-purple dark:text-qratex-cyan font-medium">
                          {testimonial.company}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    
                    <p className="text-gray-700 dark:text-gray-300 italic">
                      "{testimonial.content}"
                    </p>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section - Removed for dealer view */}
      {/* Integration Partners Section */}
      <section className="relative z-10 px-4 sm:px-6 py-12 sm:py-16 md:py-20 bg-gradient-to-br from-qratex-cyan/5 to-qratex-purple/5 dark:from-qratex-dark/50 dark:to-qratex-surface/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <Chip 
              startContent={<Globe className="w-4 h-4" />}
              variant="flat" 
              color="secondary"
              className="mb-4"
            >
              Entegrasyonlar
            </Chip>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Kullandığınız Platformlarla Entegre
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              QRATEX, en popüler araçlar ve platformlarla sorunsuz entegre çalışır
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              { name: 'Slack', icon: '💬', color: 'from-qratex-purple to-qratex-magenta' },
              { name: 'WhatsApp', icon: '📱', color: 'from-green-500 to-emerald-500' },
              { name: 'Telegram', icon: '✈️', color: 'from-qratex-cyan to-qratex-purple' },
              { name: 'Discord', icon: '🎮', color: 'from-indigo-500 to-purple-500' },
              { name: 'Email', icon: '📧', color: 'from-red-500 to-orange-500' },
              { name: 'SMS', icon: '💬', color: 'from-qratex-cyan to-qratex-cyan/80' },
              { name: 'Zapier', icon: '⚡', color: 'from-orange-500 to-red-500' },
              { name: 'Webhook', icon: '🔗', color: 'from-qratex-magenta to-qratex-purple' },
              { name: 'API', icon: '🔌', color: 'from-qratex-purple to-qratex-cyan' },
              { name: 'Excel', icon: '📊', color: 'from-green-500 to-teal-500' },
              { name: 'Google', icon: '🔍', color: 'from-red-500 to-yellow-500' },
              { name: 'Microsoft', icon: '🪟', color: 'from-qratex-cyan to-qratex-cyan/80' }
            ].map((integration, index) => (
              <motion.div
                key={integration.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <Card className="glass backdrop-blur-xl border-white/20 hover:shadow-xl transition-all duration-300">
                  <CardBody className="p-6 text-center">
                    <div className={`w-16 h-16 mx-auto mb-3 rounded-xl bg-gradient-to-br ${integration.color} flex items-center justify-center text-3xl`}>
                      {integration.icon}
                    </div>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">
                      {integration.name}
                    </p>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button
              size="lg"
              variant="bordered"
              className="border-2 border-qratex-purple text-qratex-purple dark:text-qratex-cyan hover:bg-qratex-purple/10 dark:hover:bg-qratex-cyan/10"
            >
              Tüm Entegrasyonları Gör
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Client Logos Section */}
      <section className="relative z-10 px-4 sm:px-6 py-12 bg-gradient-to-r from-white/80 via-qratex-purple/5 to-white/80 dark:from-qratex-dark/80 dark:via-qratex-surface/50 dark:to-qratex-dark/80 backdrop-blur-sm border-y border-qratex-purple/20 dark:border-qratex-cyan/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <p className="text-sm font-semibold bg-gradient-to-r from-qratex-cyan via-qratex-purple to-qratex-magenta text-transparent bg-clip-text uppercase tracking-wider mb-4">
              Güvenilir Markalar QRATEX Kullanıyor
            </p>
          </motion.div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-8">
            {clientLogos.map((logo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className="flex-shrink-0 flex flex-col items-center justify-center space-y-2 opacity-60 hover:opacity-100 transition-opacity"
              >
                <span className="text-4xl">{logo.icon}</span>
                <span className="text-xs font-semibold text-qratex-purple dark:text-qratex-cyan text-center">
                  {logo.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative z-10 px-4 sm:px-6 py-12 sm:py-16 md:py-20 bg-gradient-to-br from-white via-qratex-cyan/5 to-qratex-purple/5 dark:from-qratex-dark dark:via-qratex-surface/30 dark:to-qratex-dark">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <Chip 
              startContent={<MessageSquare className="w-4 h-4" />}
              variant="flat" 
              className="mb-4 bg-gradient-to-r from-qratex-purple/20 to-qratex-magenta/20 border border-qratex-purple/30 text-qratex-purple dark:text-qratex-cyan"
            >
              Sık Sorulan Sorular
            </Chip>
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-qratex-cyan via-qratex-purple to-qratex-magenta text-transparent bg-clip-text mb-4">
              Merak Ettikleriniz
            </h2>
            <p className="text-lg text-gray-700 dark:text-white/90">
              QRATEX hakkında en çok sorulan soruların cevapları
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Card 
                  className="glass backdrop-blur-xl border-white/20 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
                  isPressable
                  onPress={() => setOpenFAQ(openFAQ === index ? null : index)}
                >
                  <CardBody className="p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                        {faq.question}
                      </h3>
                      <motion.div
                        animate={{ rotate: openFAQ === index ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className="w-5 h-5 text-qratex-purple dark:text-qratex-cyan flex-shrink-0" />
                      </motion.div>
                    </div>
                    
                    <motion.div
                      initial={false}
                      animate={{
                        height: openFAQ === index ? 'auto' : 0,
                        opacity: openFAQ === index ? 1 : 0
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="text-gray-600 dark:text-gray-400 mt-4 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Newsletter Section */}
      <section className="relative z-10 px-4 sm:px-6 py-12 sm:py-16 md:py-20 bg-gradient-to-br from-qratex-purple/10 via-qratex-magenta/5 to-qratex-cyan/10 dark:from-qratex-surface/50 dark:via-qratex-dark dark:to-qratex-surface/50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="glass backdrop-blur-xl border-white/20 shadow-2xl overflow-hidden">
              <CardBody className="p-8 sm:p-12">
                <div className="text-center mb-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", duration: 0.6 }}
                    className="inline-flex p-4 rounded-full bg-qratex-gradient mb-4 shadow-lg shadow-qratex-purple/40"
                  >
                    <Mail className="w-8 h-8 text-white" />
                  </motion.div>
                  <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-qratex-cyan via-qratex-purple to-qratex-magenta text-transparent bg-clip-text mb-3">
                    Haberdar Olun! 📬
                  </h2>
                  <p className="text-gray-700 dark:text-white/90 font-medium">
                    Yeni özellikler, ipuçları ve özel tekliflerden haberdar olun.
                    Ayda sadece 1-2 email, spam yok!
                  </p>
                </div>

                {!isSubscribed ? (
                  <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                    <Input
                      type="email"
                      placeholder="Email adresiniz"
                      value={email}
                      onValueChange={setEmail}
                      size="lg"
                      classNames={{
                        input: "text-base",
                        inputWrapper: "border-2 border-qratex-purple/40 dark:border-qratex-cyan/40 hover:border-qratex-purple/60 dark:hover:border-qratex-cyan/60 focus-within:border-qratex-magenta"
                      }}
                      startContent={<Mail className="w-5 h-5 text-gray-400" />}
                    />
                    <Button
                      size="lg"
                      className="bg-qratex-gradient text-white font-semibold px-8 sm:w-auto w-full shadow-lg shadow-qratex-purple/30"
                      onPress={handleSubscribe}
                      endContent={<Send className="w-5 h-5" />}
                    >
                      Abone Ol
                    </Button>
                  </div>
                ) : (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex flex-col items-center justify-center py-4"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.2, 1] }}
                      transition={{ duration: 0.5 }}
                      className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center mb-4"
                    >
                      <Check className="w-8 h-8 text-white" />
                    </motion.div>
                    <p className="text-lg font-semibold bg-gradient-to-r from-qratex-cyan to-qratex-magenta text-transparent bg-clip-text">
                      Teşekkürler! Abone oldunuz. 🎉
                    </p>
                    <p className="text-sm text-gray-700 dark:text-white/80">
                      Email adresinizi kontrol edin.
                    </p>
                  </motion.div>
                )}

                <p className="text-xs text-center text-gray-600 dark:text-white/70 mt-4">
                  Email adresinizi kimseyle paylaşmıyoruz. İstediğiniz zaman abonelikten çıkabilirsiniz.
                </p>
              </CardBody>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-gradient-to-br from-white via-qratex-cyan/10 to-qratex-purple/10 dark:from-qratex-dark dark:via-qratex-surface/30 dark:to-qratex-dark text-gray-900 dark:text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 md:gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="mb-6">
                <Logo size="md" animated={true} showText={true} />
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 leading-relaxed">
                Modern işletmeler için AI destekli müşteri geri bildirim platformu. 
                Müşteri deneyiminizi bir sonraki seviyeye taşıyın.
              </p>
              <div className="flex space-x-4">
                <motion.a 
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#" 
                  className="w-10 h-10 rounded-full bg-gray-200 dark:bg-white/10 flex items-center justify-center hover:bg-qratex-gradient transition-all shadow-md hover:shadow-qratex-purple/50"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#" 
                  className="w-10 h-10 rounded-full bg-gray-200 dark:bg-white/10 flex items-center justify-center hover:bg-qratex-gradient transition-all shadow-md hover:shadow-qratex-purple/50"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#" 
                  className="w-10 h-10 rounded-full bg-gray-200 dark:bg-white/10 flex items-center justify-center hover:bg-qratex-gradient transition-all shadow-md hover:shadow-qratex-purple/50"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#" 
                  className="w-10 h-10 rounded-full bg-gray-200 dark:bg-white/10 flex items-center justify-center hover:bg-qratex-gradient transition-all shadow-md hover:shadow-qratex-purple/50"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="https://www.instagram.com/qratex" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-200 dark:bg-white/10 flex items-center justify-center hover:bg-qratex-gradient transition-all shadow-md hover:shadow-qratex-purple/50"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="https://www.tiktok.com/@qratex" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-200 dark:bg-white/10 flex items-center justify-center hover:bg-qratex-gradient transition-all shadow-md hover:shadow-qratex-purple/50"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
                </motion.a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-lg">Ürün</h4>
              <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-qratex-purple dark:hover:text-qratex-cyan transition-colors flex items-center group">
                  <ChevronDown className="w-3 h-3 mr-2 -rotate-90 group-hover:translate-x-1 transition-transform" />
                  Feedback Collection
                </a></li>
                <li><a href="#" className="hover:text-qratex-purple dark:hover:text-qratex-cyan transition-colors flex items-center group">
                  <ChevronDown className="w-3 h-3 mr-2 -rotate-90 group-hover:translate-x-1 transition-transform" />
                  AI Analytics
                </a></li>
                <li><a href="#" className="hover:text-qratex-purple dark:hover:text-qratex-cyan transition-colors flex items-center group">
                  <ChevronDown className="w-3 h-3 mr-2 -rotate-90 group-hover:translate-x-1 transition-transform" />
                  QR Generator
                </a></li>
                <li><a href="#" className="hover:text-qratex-purple dark:hover:text-qratex-cyan transition-colors flex items-center group">
                  <ChevronDown className="w-3 h-3 mr-2 -rotate-90 group-hover:translate-x-1 transition-transform" />
                  API & Integrations
                </a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-lg">Şirket</h4>
              <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-qratex-purple dark:hover:text-qratex-cyan transition-colors flex items-center group">
                  <ChevronDown className="w-3 h-3 mr-2 -rotate-90 group-hover:translate-x-1 transition-transform" />
                  Hakkımızda
                </a></li>
                <li><a href="#" className="hover:text-qratex-purple dark:hover:text-qratex-cyan transition-colors flex items-center group">
                  <ChevronDown className="w-3 h-3 mr-2 -rotate-90 group-hover:translate-x-1 transition-transform" />
                  Blog
                </a></li>
                <li><a href="#" className="hover:text-qratex-purple dark:hover:text-qratex-cyan transition-colors flex items-center group">
                  <ChevronDown className="w-3 h-3 mr-2 -rotate-90 group-hover:translate-x-1 transition-transform" />
                  Kariyer
                </a></li>
                <li><a href="#" className="hover:text-qratex-purple dark:hover:text-qratex-cyan transition-colors flex items-center group">
                  <ChevronDown className="w-3 h-3 mr-2 -rotate-90 group-hover:translate-x-1 transition-transform" />
                  İletişim
                </a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-lg">Destek</h4>
              <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-qratex-purple dark:hover:text-qratex-cyan transition-colors flex items-center group">
                  <ChevronDown className="w-3 h-3 mr-2 -rotate-90 group-hover:translate-x-1 transition-transform" />
                  Yardım Merkezi
                </a></li>
                <li><a href="#" className="hover:text-qratex-purple dark:hover:text-qratex-cyan transition-colors flex items-center group">
                  <ChevronDown className="w-3 h-3 mr-2 -rotate-90 group-hover:translate-x-1 transition-transform" />
                  Dokümantasyon
                </a></li>
                <li><a href="#" className="hover:text-qratex-purple dark:hover:text-qratex-cyan transition-colors flex items-center group">
                  <ChevronDown className="w-3 h-3 mr-2 -rotate-90 group-hover:translate-x-1 transition-transform" />
                  API Docs
                </a></li>
                <li><a href="#" className="hover:text-qratex-purple dark:hover:text-qratex-cyan transition-colors flex items-center group">
                  <ChevronDown className="w-3 h-3 mr-2 -rotate-90 group-hover:translate-x-1 transition-transform" />
                  Status Page
                </a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-300 dark:border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm text-gray-600 dark:text-gray-400">
                <a href="#" className="hover:text-qratex-purple dark:hover:text-qratex-cyan transition-colors">Gizlilik Politikası</a>
                <a href="#" className="hover:text-qratex-purple dark:hover:text-qratex-cyan transition-colors">Kullanım Koşulları</a>
                <a href="#" className="hover:text-qratex-purple dark:hover:text-qratex-cyan transition-colors">Çerez Politikası</a>
                <a href="#" className="hover:text-qratex-purple dark:hover:text-qratex-cyan transition-colors">KVKK</a>
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                © 2024 <span className="text-qratex-purple dark:text-qratex-cyan font-semibold">QRATEX</span>. Tüm hakları saklıdır.
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col space-y-4">
        {/* Live Chat Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-qratex-cyan to-qratex-purple text-white shadow-2xl shadow-qratex-cyan/50 flex items-center justify-center hover:shadow-qratex-cyan/70 transition-all group relative"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="absolute right-full mr-3 bg-gradient-to-r from-qratex-purple to-qratex-magenta text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
            Canlı Destek
          </span>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-qratex-cyan rounded-full border-2 border-white animate-pulse" />
        </motion.button>

        {/* Scroll to Top Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-14 h-14 rounded-full bg-qratex-gradient text-white shadow-2xl shadow-qratex-purple/50 flex items-center justify-center hover:shadow-qratex-magenta/70 transition-all group relative"
        >
          <ChevronDown className="w-6 h-6 rotate-180" />
          <span className="absolute right-full mr-3 bg-gradient-to-r from-qratex-cyan to-qratex-purple text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
            Yukarı Çık
          </span>
        </motion.button>
      </div>

      {/* Video Demo Modal */}
      <Modal 
        isOpen={showVideoModal} 
        onClose={() => setShowVideoModal(false)}
        size="5xl"
        classNames={{
          base: "bg-transparent",
          backdrop: "bg-black/80 backdrop-blur-sm"
        }}
        >
          <ModalContent>
            <ModalHeader className="flex items-center justify-between bg-qratex-gradient text-white rounded-t-xl shadow-lg">
              <div className="flex items-center space-x-3">
                <Play className="w-6 h-6" />
                <span className="text-xl font-bold">QRATEX Demo Video</span>
              </div>
            </ModalHeader>
          <ModalBody className="p-0">
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              {/* YouTube/Video Player */}
              <div className="absolute inset-0 bg-gradient-to-br from-qratex-dark via-qratex-surface to-qratex-dark flex items-center justify-center rounded-b-xl border border-qratex-purple/20">
                <div className="text-center text-white p-8">
                  <Play className="w-20 h-20 mx-auto mb-4 opacity-50 text-qratex-cyan" />
                  <p className="text-lg mb-2">Demo Video Yakında!</p>
                  <p className="text-sm opacity-75">
                    QRATEX'in tüm özelliklerini keşfedin
                  </p>
                </div>
                {/* Gerçek video için:
                <iframe 
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
                  title="QRATEX Demo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                */}
              </div>
            </div>
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Cookie Consent Banner */}
      {showCookieBanner && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ delay: 2 }}
          className="fixed bottom-0 left-0 right-0 z-40 p-4"
        >
          <Card className="max-w-4xl mx-auto glass backdrop-blur-xl border-white/20 shadow-2xl">
            <CardBody className="p-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-qratex-purple/10 dark:bg-qratex-cyan/10">
                    <Shield className="w-6 h-6 text-qratex-purple dark:text-qratex-cyan" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                      🍪 Çerez Bildirimi
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Web sitemizde deneyiminizi iyileştirmek için çerezler kullanıyoruz. 
                      Detaylı bilgi için{' '}
                      <a href="#" className="text-qratex-purple dark:text-qratex-cyan hover:underline">
                        çerez politikamıza
                      </a>{' '}
                      göz atabilirsiniz.
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Button
                    size="sm"
                    variant="bordered"
                    className="border-gray-300 dark:border-gray-700"
                    onPress={() => setShowCookieBanner(false)}
                  >
                    Reddet
                  </Button>
                  <Button
                    size="sm"
                    className="bg-qratex-gradient text-white shadow-lg shadow-qratex-purple/30"
                    startContent={<Check className="w-4 h-4" />}
                    onPress={() => {
                      setShowCookieBanner(false)
                      localStorage.setItem('qratex-cookies-accepted', 'true')
                    }}
                  >
                    Kabul Et
                  </Button>
                </div>
              </div>
            </CardBody>
          </Card>
        </motion.div>
      )}
    </div>
  )
}

export default LandingPage