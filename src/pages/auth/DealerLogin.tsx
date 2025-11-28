import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Card, CardBody, Input, Button, Link, Divider } from '@nextui-org/react'
import { useNavigate } from 'react-router-dom'
import { 
  Mail, Lock, Eye, EyeOff, ArrowLeft, Sparkles, Shield, 
  Zap, Star, TrendingUp, Award, CheckCircle2, 
  Rocket, Gift, QrCode, BarChart3
} from 'lucide-react'
import * as THREE from 'three'
import Logo from '../../components/ui/Logo'

// Vanta.js WAVES - dynamic import to avoid build issues
// @ts-ignore
let WAVES: any = null

// Optimized Vanta.js WAVES Background Component with Performance Enhancements
function VantaWavesBackground() {
  const vantaRef = useRef<HTMLDivElement>(null)
  const vantaEffect = useRef<any>(null)

  useEffect(() => {
    if (!vantaRef.current || vantaEffect.current) return

    // WebGL support check
    const hasWebGLSupport = () => {
      try {
        const canvas = document.createElement('canvas')
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
        return !!gl
      } catch (e) {
        return false
      }
    }

    // Performance check - skip on low-end devices
    const isLowEndDevice = () => {
      const memory = (performance as any).memory
      if (memory && memory.jsHeapSizeLimit < 1000000000) return true // < 1GB heap
      return window.navigator.hardwareConcurrency && window.navigator.hardwareConcurrency < 4
    }

    // Use fallback if WebGL not supported or low-end device
    if (!hasWebGLSupport() || isLowEndDevice()) {
      console.info('[VantaWaves] Using CSS fallback (WebGL not available or low-end device)')
      vantaRef.current.style.background = 'radial-gradient(ellipse at center, rgba(10,10,20,0.3) 0%, rgba(10,10,15,0.8) 100%)'
      return
    }

    // Dynamic import of Vanta WAVES
    const loadVanta = async () => {
      try {
        if (!WAVES) {
          // @ts-ignore - Vanta adds itself to window object
          await import('vanta/dist/vanta.waves.min.js')
          // @ts-ignore
          WAVES = (window as any).VANTA?.WAVES || null
        }

        if (!WAVES) {
          console.warn('[VantaWaves] Failed to load WAVES module')
          return
        }

        // Delay initialization to prevent blocking main thread
        setTimeout(() => {
    if (!vantaRef.current || vantaEffect.current) return

    try {
      vantaEffect.current = WAVES({
        el: vantaRef.current,
        THREE: THREE,
        mouseControls: true,
              touchControls: false,        // Disable for better performance
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        scale: 1.00,
        scaleMobile: 1.00,
              color: 0x0a0a14,
              shininess: 30.00,            // Reduced for performance
              waveHeight: 12.00,           // Reduced for performance
              waveSpeed: 0.60,             // Slower for better performance
              zoom: 0.85,
      })
    } catch (error) {
            console.warn('[VantaWaves] Error initializing, using CSS fallback:', error)
            // Fallback to gradient if initialization fails
            if (vantaRef.current) {
              vantaRef.current.style.background = 'radial-gradient(ellipse at center, rgba(10,10,20,0.3) 0%, rgba(10,10,15,0.8) 100%)'
            }
          }
        }, 100)
      } catch (error) {
        console.warn('[VantaWaves] Error loading module:', error)
    }
    }

    loadVanta()

    return () => {
      if (vantaEffect.current) {
        try {
        vantaEffect.current.destroy()
        } catch (e) {
          console.warn('[VantaWaves] Error destroying effect:', e)
        }
        vantaEffect.current = null
      }
    }
  }, [])

  return (
    <div 
      ref={vantaRef} 
      className="absolute inset-0 w-full h-full"
      style={{ 
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 0,
        background: 'radial-gradient(ellipse at center, rgba(10,10,20,0.3) 0%, rgba(10,10,15,0.8) 100%)'
      }}
    />
  )
}

function DealerLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async () => {
    setIsLoading(true)
    setTimeout(() => {
      navigate('/dealer/dashboard')
    }, 1500)
  }

  const features = [
    { icon: Star, text: '500+ Aktif İşletme', color: 'from-qratex-cyan to-qratex-purple' },
    { icon: TrendingUp, text: '%95 Müşteri Memnuniyeti', color: 'from-qratex-purple to-qratex-magenta' },
    { icon: Award, text: 'En İyi SaaS 2024', color: 'from-qratex-magenta to-qratex-cyan' },
  ]

  const benefits = [
    { icon: QrCode, title: 'QR Kod Yönetimi', desc: 'Kolay QR kod oluştur' },
    { icon: BarChart3, title: 'Detaylı Analiz', desc: 'Gerçek zamanlı raporlar' },
    { icon: Gift, title: 'Premium Özellikler', desc: 'Tüm araçlar dahil' },
    { icon: Rocket, title: 'Hızlı Kurulum', desc: '5 dakikada başla' },
  ]

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-qratex-dark">
      {/* Animated WAVES Background */}
      <VantaWavesBackground />
      
      {/* Elegant Color Gradient Overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(122,59,255,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(31,183,255,0.10),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(200,64,255,0.08),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_20%,rgba(5,5,8,0.4)_100%)]" />
      
      {/* Optimized Floating Orbs - Reduced count and using CSS animations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[
          { size: 400, color: 'bg-qratex-purple/8', x: '15%', y: '25%', duration: 28 },
          { size: 500, color: 'bg-qratex-cyan/6', x: '75%', y: '65%', duration: 32 },
        ].map((orb, i) => (
          <motion.div
            key={`orb-${i}`}
            className={`absolute rounded-full blur-3xl ${orb.color}`}
            style={{
              width: orb.size,
              height: orb.size,
              left: orb.x,
              top: orb.y,
              willChange: 'transform',
            }}
            animate={{
              x: [0, 40, 0],
              y: [0, -30, 0],
              scale: [1, 1.05, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: orb.duration,
              repeat: Infinity,
              ease: "linear",
              delay: i * 2
            }}
          />
        ))}
      </div>

      {/* Subtle Accent Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <motion.div
          className="absolute top-0 left-1/3 w-[2px] h-full bg-gradient-to-b from-transparent via-qratex-purple/40 to-transparent"
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-0 right-1/4 w-[2px] h-full bg-gradient-to-b from-transparent via-qratex-cyan/30 to-transparent"
          animate={{
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Branding & Features */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="hidden lg:block space-y-8"
          >
            {/* Logo & Title */}
            <div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-block mb-6"
              >
                <Logo size="lg" animated showText />
              </motion.div>
              
              <motion.h1 
                className="text-5xl xl:text-6xl font-black mb-6 bg-gradient-to-r from-qratex-purple via-qratex-cyan to-qratex-magenta text-transparent bg-clip-text leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                İşletmenizi<br />
                Dijitalleştirin
              </motion.h1>
              
              <motion.p 
                className="text-xl text-white/80 font-medium"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                QR tabanlı müşteri geri bildirim platformu ile<br />
                işletmenizi büyütün ve analiz edin.
              </motion.p>
            </div>

            {/* Feature Stats */}
            <div className="flex flex-wrap gap-4">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + idx * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${feature.color} backdrop-blur-sm`}
                >
                  <feature.icon className="w-5 h-5 text-white" />
                  <span className="text-white font-semibold text-sm">{feature.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-2 gap-4">
              {benefits.map((benefit, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + idx * 0.1 }}
                  whileHover={{ scale: 1.03 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all"
                >
                  <benefit.icon className="w-8 h-8 text-qratex-purple mb-2" />
                  <h3 className="text-white font-bold mb-1">{benefit.title}</h3>
                  <p className="text-white/60 text-sm">{benefit.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex items-center gap-6 pt-4"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-qratex-cyan" />
                <span className="text-white/70 text-sm font-medium">ISO 27001</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-qratex-purple" />
                <span className="text-white/70 text-sm font-medium">GDPR Uyumlu</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-qratex-magenta" />
                <span className="text-white/70 text-sm font-medium">SSL Güvenli</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Login Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            {/* Back Button - Mobile */}
            <div className="lg:hidden w-full mb-6">
              <Button
                variant="light"
                startContent={<ArrowLeft className="w-4 h-4" />}
                onPress={() => navigate('/')}
                className="text-white"
              >
                Ana Sayfa
              </Button>
            </div>

            {/* Mobile Logo */}
            <div className="lg:hidden mb-8">
              <Logo size="md" animated showText />
            </div>

            <Card className="w-full max-w-md glass backdrop-blur-2xl border-white/10 shadow-2xl shadow-qratex-purple/20">
              <CardBody className="p-8">
                {/* Header */}
                <div className="text-center mb-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.6 }}
                    className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-qratex-purple to-qratex-cyan mb-4 shadow-lg shadow-qratex-purple/30"
                  >
                    <QrCode className="w-8 h-8 text-white" />
                  </motion.div>
                  
                  <h2 className="text-3xl font-bold text-white mb-2">
                    Bayi Girişi 🏢
                  </h2>
                  <p className="text-white font-medium">
                    İşletme panelinize giriş yapın
                  </p>
                </div>

                {/* Social Login */}
                <div className="space-y-3 mb-6">
                  <Button
                    size="lg"
                    className="w-full bg-white text-gray-900 font-semibold hover:bg-gray-100"
                    startContent={
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                    }
                  >
                    Google ile Devam Et
                  </Button>
                </div>

                <div className="relative mb-6">
                  <Divider />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="bg-qratex-dark px-4 text-white/50 text-sm font-medium">
                      veya
                    </span>
                  </div>
                </div>

                {/* Login Form */}
                <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }} className="space-y-4">
                  <Input
                    type="email"
                    label="Email"
                    placeholder="isletme@email.com"
                    value={email}
                    onValueChange={setEmail}
                    startContent={<Mail className="w-4 h-4 text-qratex-purple" />}
                    size="lg"
                    classNames={{
                      input: "text-white",
                      inputWrapper: "bg-white/5 border-white/10 hover:bg-white/10 group-data-[focus=true]:bg-white/10 group-data-[focus=true]:border-qratex-purple"
                    }}
                  />

                  <Input
                    type={showPassword ? "text" : "password"}
                    label="Şifre"
                    placeholder="••••••••"
                    value={password}
                    onValueChange={setPassword}
                    startContent={<Lock className="w-4 h-4 text-qratex-cyan" />}
                    endContent={
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="focus:outline-none"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4 text-white/50 hover:text-white" />
                        ) : (
                          <Eye className="w-4 h-4 text-white/50 hover:text-white" />
                        )}
                      </button>
                    }
                    size="lg"
                    classNames={{
                      input: "text-white",
                      inputWrapper: "bg-white/5 border-white/10 hover:bg-white/10 group-data-[focus=true]:bg-white/10 group-data-[focus=true]:border-qratex-cyan"
                    }}
                  />

                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded border-white/20 text-qratex-purple" />
                      <span className="text-white/70">Beni Hatırla</span>
                    </label>
                    <Link 
                      href="#" 
                      className="text-qratex-cyan hover:text-qratex-magenta font-medium"
                    >
                      Şifremi Unuttum
                    </Link>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-qratex-purple via-qratex-cyan to-qratex-magenta text-white font-bold text-base shadow-lg shadow-qratex-purple/40 hover:shadow-qratex-cyan/50"
                    isLoading={isLoading}
                    endContent={!isLoading && <Sparkles className="w-5 h-5" />}
                  >
                    {isLoading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
                  </Button>
                </form>

                {/* Sign Up Link */}
                <div className="mt-6 text-center">
                  <p className="text-white/70 text-sm">
                    Hesabınız yok mu?{' '}
                    <Link 
                      onPress={() => navigate('/dealer/register')}
                      className="text-qratex-cyan hover:text-qratex-magenta font-bold cursor-pointer"
                    >
                      Hemen Kayıt Ol
                    </Link>
                  </p>
                </div>

                {/* Customer Link */}
                <div className="mt-4 text-center pt-4 border-t border-white/10">
                  <p className="text-white/60 text-sm">
                    Müşteri misiniz?{' '}
                    <Link 
                      onPress={() => navigate('/customer/login')}
                      className="text-qratex-magenta hover:text-qratex-cyan font-bold cursor-pointer"
                    >
                      Müşteri Girişi
                    </Link>
                  </p>
                </div>
              </CardBody>
            </Card>

            {/* Desktop Back Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="hidden lg:block mt-6"
            >
              <Button
                variant="light"
                startContent={<ArrowLeft className="w-4 h-4" />}
                onPress={() => navigate('/')}
                className="text-white/70 hover:text-white"
              >
                Ana Sayfaya Dön
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default DealerLogin
