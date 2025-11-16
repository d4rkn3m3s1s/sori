import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardBody, Input, Button, Link, Divider, Chip } from '@nextui-org/react'
import { useNavigate } from 'react-router-dom'
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  QrCode, 
  ArrowLeft, 
  ArrowRight,
  Shield,
  Zap,
  BarChart3,
  Sparkles,
  CheckCircle2
} from 'lucide-react'
import { ThemeToggle } from '../../components/ui/ThemeToggle'
import TubesCursor from '../../components/ui/TubesCursor'

function DealerLogin() {
  const navigate = useNavigate()
  const [isVisible, setIsVisible] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [errors, setErrors] = useState({
    email: '',
    password: ''
  })

  const toggleVisibility = () => setIsVisible(!isVisible)

  const validateForm = () => {
    const newErrors = { email: '', password: '' }
    let isValid = true

    if (!formData.email) {
      newErrors.email = 'E-posta adresi gereklidir'
      isValid = false
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Geçerli bir e-posta adresi giriniz'
      isValid = false
    }

    if (!formData.password) {
      newErrors.password = 'Şifre gereklidir'
      isValid = false
    } else if (formData.password.length < 6) {
      newErrors.password = 'Şifre en az 6 karakter olmalıdır'
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      navigate('/dealer/dashboard')
    }, 1500)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const features = [
    { icon: QrCode, text: 'QR Kod Yönetimi', color: 'text-purple-500' },
    { icon: BarChart3, text: 'Detaylı Analitik', color: 'text-blue-500' },
    { icon: Zap, text: 'Hızlı Raporlama', color: 'text-yellow-500' },
    { icon: Shield, text: 'Güvenli Platform', color: 'text-green-500' }
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 relative">
      {/* Tubes Cursor Background Effect */}
      {typeof window !== 'undefined' && (
        <TubesCursor 
          tubeCount={5}
          colors={['#8B5CF6', '#EC4899', '#3B82F6', '#10B981', '#F59E0B']}
          lightColors={['#A78BFA', '#F472B6', '#60A5FA', '#34D399', '#FBBF24']}
          lightIntensity={300}
        />
      )}

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/')}
                className="cursor-pointer"
              >
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  QRATEX
                </h1>
              </motion.div>
              <Chip 
                variant="flat" 
                color="primary"
                size="sm"
                startContent={<Sparkles className="w-3 h-3" />}
              >
                Bayi Paneli
              </Chip>
            </div>
            <div className="flex items-center gap-4">
              <Button 
                variant="light" 
                size="sm"
                onClick={() => navigate('/')}
              >
                Ana Sayfa
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Features & Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="hidden lg:block"
          >
            <div className="space-y-8">
              <div>
                <Chip 
                  className="mb-4"
                  color="primary"
                  variant="flat"
                  startContent={<Sparkles className="w-4 h-4" />}
                >
                  Studio Quality, On Demand
                </Chip>
                <h1 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                  İşletmenizi<br />
                  Büyütün
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                  QR tabanlı müşteri geri bildirim platformu ile işletmenizi bir üst seviyeye taşıyın.
                </p>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 rounded-xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-600 transition-all"
                  >
                    <feature.icon className={`w-6 h-6 ${feature.color} mb-2`} />
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {feature.text}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Trust Badges */}
              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Güvenli Giriş</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">SSL Şifreli</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">7/24 Destek</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Login Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md mx-auto lg:mx-0"
          >
            <Card className="backdrop-blur-xl bg-white/90 dark:bg-gray-800/90 border border-gray-200 dark:border-gray-700 shadow-2xl">
              <CardBody className="p-8">
                {/* Header */}
                <div className="text-center mb-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring" }}
                    className="flex justify-center mb-4"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                      <QrCode className="w-8 h-8 text-white" />
                    </div>
                  </motion.div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    Bayi Girişi
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Hesabınıza giriş yapın ve yönetim paneline erişin
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <Input
                      type="email"
                      label="E-posta Adresi"
                      placeholder="ornek@sirket.com"
                      value={formData.email}
                      onValueChange={(value) => handleInputChange('email', value)}
                      startContent={<Mail className="w-4 h-4 text-gray-400" />}
                      variant="bordered"
                      isInvalid={!!errors.email}
                      errorMessage={errors.email}
                      classNames={{
                        input: "bg-transparent",
                        inputWrapper: "border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-600 focus-within:border-purple-500 dark:focus-within:border-purple-500"
                      }}
                      required
                    />
                  </div>

                  <div>
                    <Input
                      label="Şifre"
                      placeholder="Şifrenizi girin"
                      value={formData.password}
                      onValueChange={(value) => handleInputChange('password', value)}
                      startContent={<Lock className="w-4 h-4 text-gray-400" />}
                      endContent={
                        <button
                          className="focus:outline-none"
                          type="button"
                          onClick={toggleVisibility}
                        >
                          {isVisible ? (
                            <EyeOff className="w-4 h-4 text-gray-400" />
                          ) : (
                            <Eye className="w-4 h-4 text-gray-400" />
                          )}
                        </button>
                      }
                      type={isVisible ? "text" : "password"}
                      variant="bordered"
                      isInvalid={!!errors.password}
                      errorMessage={errors.password}
                      classNames={{
                        input: "bg-transparent",
                        inputWrapper: "border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-600 focus-within:border-purple-500 dark:focus-within:border-purple-500"
                      }}
                      required
                    />
                  </div>

                  <div className="flex justify-between items-center">
                    <Link
                      href="#"
                      className="text-sm text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300"
                    >
                      Şifremi Unuttum
                    </Link>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold"
                    size="lg"
                    isLoading={isLoading}
                    endContent={!isLoading && <ArrowRight className="w-4 h-4" />}
                  >
                    {isLoading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
                  </Button>
                </form>

                <Divider className="my-6" />

                {/* Social Login */}
                <div className="space-y-3">
                  <Button
                    variant="bordered"
                    className="w-full border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                    startContent={
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#fbbc05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#ea4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                    }
                  >
                    Google ile Giriş Yap
                  </Button>
                </div>

                {/* Register Link */}
                <div className="text-center mt-6">
                  <p className="text-gray-600 dark:text-gray-400">
                    Hesabınız yok mu?{' '}
                    <Link
                      onClick={() => navigate('/dealer/register')}
                      className="text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300 font-medium cursor-pointer"
                    >
                      Kayıt Ol
                    </Link>
                  </p>
                </div>

                {/* Customer Login Link */}
                <div className="text-center mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Müşteri misiniz?{' '}
                    <Link
                      onClick={() => navigate('/customer/login')}
                      className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium cursor-pointer"
                    >
                      Müşteri Girişi
                    </Link>
                  </p>
                </div>
              </CardBody>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default DealerLogin
