import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardBody, Button, Chip, Progress, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Input, Divider } from '@nextui-org/react'
import { 
  Droplet, Heart, TreePine, Award, Star, TrendingUp, Trophy,
  ArrowLeft, Sparkles, Check, Gift, Users, Target, PartyPopper,
  MessageCircle, ThumbsUp, Crown
} from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import MultiGrowthSystem from '../../components/donation/MultiGrowthSystem'
import { getRandomSlogan, SSP_SLOGANS } from '../../data/socialResponsibility'
import { useNavigate } from 'react-router-dom'
import confetti from 'canvas-confetti'

interface Donation {
  id: string
  title: string
  description: string
  icon: any
  emoji: string
  color: string
  gradient: string
  pointCost: number
  realValue: string
  impact: string
  donated: number
  goal: number
  categories: string[]
}

function DonationPage() {
  const navigate = useNavigate()
  const [userPoints, setUserPoints] = useState(25000) // Kullanıcının toplam puanı
  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(null)
  const [donationAmount, setDonationAmount] = useState(1)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [totalDonated, setTotalDonated] = useState(0)
  const [showDonationAnimation, setShowDonationAnimation] = useState(false)
  const [donationMessage, setDonationMessage] = useState('')
  const [hearts, setHearts] = useState<Array<{id: number, x: number, y: number}>>([])
  const [currentSlogan, setCurrentSlogan] = useState(getRandomSlogan())

  // Rotating slogan effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlogan(getRandomSlogan())
    }, 5000) // Her 5 saniyede bir slogan değiştir

    return () => clearInterval(interval)
  }, [])

  const [myDonations, setMyDonations] = useState<Array<{
    id: string
    type: string
    emoji: string
    amount: number
    points: number
    date: string
    status: string
    certificate: boolean
  }>>([
    {
      id: '1',
      type: 'Su Bağışı',
      emoji: '💧',
      amount: 2,
      points: 10000,
      date: '5 Ocak 2025',
      status: 'Tamamlandı',
      certificate: true
    },
    {
      id: '2',
      type: 'Mama Bağışı',
      emoji: '🐾',
      amount: 3,
      points: 9000,
      date: '3 Ocak 2025',
      status: 'Tamamlandı',
      certificate: true
    },
    {
      id: '3',
      type: 'Fidan Bağışı',
      emoji: '🌳',
      amount: 5,
      points: 12500,
      date: '28 Aralık 2024',
      status: 'Tamamlandı',
      certificate: true
    }
  ])

  const [showCertificateModal, setShowCertificateModal] = useState(false)
  const [selectedCertificate, setSelectedCertificate] = useState<any>(null)

  const donations: Donation[] = [
    {
      id: 'water',
      title: '💧 50 Damla - 1 Su Bağışı',
      description: 'Bir damla da senden olsun. Birike birike bir hayat olsun. 💙',
      icon: Droplet,
      emoji: '💧',
      color: 'blue',
      gradient: 'from-blue-400 via-cyan-400 to-blue-500',
      pointCost: 5000,
      realValue: '1 kişinin 1 aylık su ihtiyacı',
      impact: 'Bir damla daha hayat oldu! Bir aile 30 gün temiz suya kavuşur 💙',
      donated: 847,
      goal: 1000,
      categories: ['50 Damla', 'Temel İhtiyaç', 'Popüler']
    },
    {
      id: 'animal-food',
      title: '🐾 30 Pati - 1 Mama Bağışı',
      description: 'Sevgi paylaştıkça çoğalır, patiler paylaştıkça doyar. Bir pati kadar iyiliğin olsun! 🐱🐶',
      icon: Heart,
      emoji: '🐾',
      color: 'pink',
      gradient: 'from-pink-400 via-rose-400 to-red-500',
      pointCost: 3000,
      realValue: '10 kg kedi/köpek maması',
      impact: 'Bir dostun karnı seninle doydu! Minik dostların seni bekliyor 🐱🐶',
      donated: 1243,
      goal: 2000,
      categories: ['30 Pati', 'Hayvan Hakları', 'Favori']
    },
    {
      id: 'tree',
      title: '🌳 20 Tohum - 1 Fidan Bağışı',
      description: 'Sabırla büyüyen iyilik fidan olur. Bir yorumla toprağa nefes ver. Bir tohum büyük bir ormana dönüşebilir! 🌱',
      icon: TreePine,
      emoji: '🌳',
      color: 'green',
      gradient: 'from-green-400 via-emerald-400 to-teal-500',
      pointCost: 2500,
      realValue: '5 adet meyve fidanı',
      impact: 'Senin katkınla 1 fidan dikildi! Yılda 100 kg CO2 emilimi 🌍',
      donated: 2156,
      goal: 5000,
      categories: ['20 Tohum', 'Çevre', 'Trend']
    },
    {
      id: 'education',
      title: '✏️ 15 Kalem - 1 Eğitim Bağışı',
      description: 'Bir kalem, bin hayal. Kutundan çıkan iyilik, bir çocuğun geleceğini yazar! 📚',
      icon: Gift,
      emoji: '✏️',
      color: 'purple',
      gradient: 'from-purple-400 via-violet-400 to-indigo-500',
      pointCost: 4000,
      realValue: 'Tam set okul malzemesi',
      impact: 'Bir çocuğun kalemi seninle yazdı! 1 öğrenci tüm yıl eğitime devam eder 🎓',
      donated: 567,
      goal: 1000,
      categories: ['15 Kalem', 'Eğitim', 'Özel'],
    }
  ]

  const handleDonate = () => {
    if (!selectedDonation) return
    
    const totalCost = selectedDonation.pointCost * donationAmount
    
    if (totalCost > userPoints) {
      alert('Yetersiz puan! Daha fazla puan kazanmak için aktivitelere katılın.')
      return
    }

    // Animasyonu göster
    setShowDonationAnimation(true)
    
    // Mesajları sırayla göster
    const messages = [
      '💝 Bağışınız hazırlanıyor...',
      '✨ Puanlarınız dönüştürülüyor...',
      '🌟 İyilik yolculuğu başlıyor...',
      '🎉 Bağışınız tamamlandı!'
    ]
    
    let messageIndex = 0
    const messageInterval = setInterval(() => {
      if (messageIndex < messages.length) {
        setDonationMessage(messages[messageIndex])
        messageIndex++
      } else {
        clearInterval(messageInterval)
      }
    }, 800)

    // Kalpler animasyonu
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        setHearts(prev => [...prev, {
          id: Date.now() + i,
          x: Math.random() * window.innerWidth,
          y: window.innerHeight
        }])
      }, i * 100)
    }

    // Konfeti patlatma - çoklu
    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { x: 0.3, y: 0.6 },
        colors: ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6']
      })
    }, 500)

    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { x: 0.7, y: 0.6 },
        colors: ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6']
      })
    }, 700)

    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { x: 0.5, y: 0.5 },
        colors: ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6']
      })
    }, 1000)

    // 3 saniye sonra işlemi tamamla
    setTimeout(() => {
      // Puanları düş
      setUserPoints(userPoints - totalCost)
      setTotalDonated(totalDonated + totalCost)
      
      // Yeni bağışı my donations'a ekle
      const newDonation = {
        id: Date.now().toString(),
        type: selectedDonation.title,
        emoji: selectedDonation.emoji,
        amount: donationAmount,
        points: totalCost,
        date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
        status: 'Tamamlandı',
        certificate: true
      }
      setMyDonations(prev => [newDonation, ...prev])

      // Animasyonu gizle
      setShowDonationAnimation(false)
      setHearts([])
      
      // Başarı modalını göster
      setShowSuccessModal(true)
    }, 3500)
  }

  // Kalpler animasyonunu temizle - Optimized
  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(prev => prev.filter(heart => Date.now() - heart.id < 3000))
    }, 500) // 100ms'den 500ms'ye çıkarıldı - performans için
    return () => clearInterval(interval)
  }, [])

  const getColorClass = (color: string) => {
    const colors: { [key: string]: string } = {
      blue: 'bg-blue-500',
      pink: 'bg-pink-500',
      green: 'bg-green-500',
      cyan: 'bg-cyan-500',
      purple: 'bg-purple-500',
      emerald: 'bg-emerald-500'
    }
    return colors[color] || 'bg-gray-500'
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="customer" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="💝 Sosyal Sorumluluk Bağışları" 
          subtitle="Puanlarınızla dünyayı değiştirin!"
          userType="customer" 
        />
        
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900">
          <div className="max-w-7xl mx-auto p-6 space-y-8">
            
            {/* Modern Hero Section - Glassmorphism Design */}
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative"
            >
              {/* Animated Background Blobs */}
              <div className="absolute inset-0 overflow-hidden rounded-3xl">
                <div className="absolute -top-20 -right-20 w-96 h-96 bg-gradient-to-br from-emerald-400/30 to-teal-500/30 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-gradient-to-br from-blue-400/30 to-purple-500/30 rounded-full blur-3xl"></div>
              </div>
              
              <Card className="relative overflow-hidden border-0 shadow-2xl backdrop-blur-xl bg-white/70 dark:bg-gray-800/70">
                <CardBody className="p-8 md:p-12 relative z-10">
                  <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                    {/* Left Content */}
                    <div className="flex-1 text-center lg:text-left">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
                        className="inline-block mb-6"
                      >
                        <div className="text-8xl md:text-9xl filter drop-shadow-2xl">
                          💝
                        </div>
                      </motion.div>
                      <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-4 leading-tight">
                        İyilik Yap, Dünyayı Değiştir
                      </h1>
                      <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-6 font-medium">
                        Puanlarınızla gerçek bir fark yaratın. Her bağış, bir hayatı değiştirir ✨
                      </p>
                      <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                        <Chip size="lg" className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold">
                          <Check className="w-4 h-4 mr-2" />
                          %100 Şeffaf
                        </Chip>
                        <Chip size="lg" className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold">
                          <Heart className="w-4 h-4 mr-2" />
                          Gerçek Etki
                        </Chip>
                      </div>
                    </div>
                    
                    {/* Right Stats - Modern Glass Cards */}
                    <div className="flex flex-row lg:flex-col gap-4">
                      {[
                        { emoji: '🌳', count: '2,156', label: 'Fidan', gradient: 'from-green-500 to-emerald-500' },
                        { emoji: '💧', count: '847', label: 'Su', gradient: 'from-blue-500 to-cyan-500' },
                        { emoji: '🐾', count: '1,243', label: 'Mama', gradient: 'from-pink-500 to-rose-500' }
                      ].map((stat, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 + idx * 0.1 }}
                          whileHover={{ scale: 1.05, y: -5 }}
                          className="relative group"
                        >
                          <div className={`relative bg-gradient-to-br ${stat.gradient} rounded-2xl p-5 min-w-[120px] shadow-xl border border-white/20 backdrop-blur-sm`}>
                            <div className="absolute inset-0 bg-white/10 rounded-2xl backdrop-blur-sm"></div>
                            <div className="relative z-10 text-center">
                              <div className="text-4xl mb-2 filter drop-shadow-lg">
                                {stat.emoji}
                              </div>
                              <div className="text-2xl font-bold text-white mb-1">{stat.count}</div>
                              <div className="text-xs font-semibold text-white/90 uppercase tracking-wide">{stat.label}</div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
            
            {/* Navigation Bar - Modern Design */}
            <div className="flex items-center justify-between flex-wrap gap-4">
              <Button
                variant="flat"
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border border-gray-200 dark:border-gray-700"
                startContent={<ArrowLeft className="w-4 h-4" />}
                onClick={() => navigate('/customer/dashboard')}
              >
                Dashboard'a Dön
              </Button>

              <Button
                className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold shadow-lg hover:shadow-xl transition-all"
                startContent={<Trophy className="w-4 h-4" />}
                onClick={() => navigate('/customer/ssp-leaderboard')}
              >
                💚 İyilik Liderlik Tablosu
              </Button>
            </div>

            {/* Slogan Banner - Modern Design */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600">
                <div className="absolute inset-0 bg-black/10"></div>
                <CardBody className="p-6 relative z-10">
                  <div className="flex items-center justify-center gap-4 text-white">
                    <motion.div 
                      className="text-4xl"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      {currentSlogan.icon}
                    </motion.div>
                    <h3 className="text-2xl md:text-3xl font-bold text-center drop-shadow-lg">
                      {currentSlogan.text}
                    </h3>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* User Stats - Ultra Modern Glassmorphism Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="relative overflow-hidden border-0 shadow-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-red-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                  
                  <CardBody className="p-8 relative z-10">
                    <div className="flex items-center justify-between text-white">
                      <div className="flex-1">
                        <p className="text-sm font-semibold opacity-90 mb-2 uppercase tracking-wide">Kullanılabilir Puan</p>
                        <p className="text-5xl font-extrabold drop-shadow-2xl mb-1">
                          {userPoints.toLocaleString()}
                        </p>
                        <p className="text-sm opacity-80 font-medium">puan mevcut</p>
                      </div>
                      <div className="bg-white/30 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-white/20">
                        <Star className="w-10 h-10 text-white" />
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="relative overflow-hidden border-0 shadow-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                  <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                  
                  <CardBody className="p-8 relative z-10">
                    <div className="flex items-center justify-between text-white">
                      <div className="flex-1">
                        <p className="text-sm font-semibold opacity-90 mb-2 uppercase tracking-wide">Toplam Bağış</p>
                        <p className="text-5xl font-extrabold drop-shadow-2xl mb-1">
                          {totalDonated.toLocaleString()}
                        </p>
                        <p className="text-sm opacity-80 font-medium">puan bağışlandı</p>
                      </div>
                      <div className="bg-white/30 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-white/20">
                        <Gift className="w-10 h-10 text-white" />
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: 0.2 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="relative overflow-hidden border-0 shadow-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-rose-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                  <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                  
                  <CardBody className="p-8 relative z-10">
                    <div className="flex items-center justify-between text-white">
                      <div className="flex-1">
                        <p className="text-sm font-semibold opacity-90 mb-2 uppercase tracking-wide">Etki Seviyesi</p>
                        <p className="text-4xl font-extrabold drop-shadow-2xl">
                          {totalDonated > 100000 ? '👑 Efsane' :
                           totalDonated > 50000 ? '🦸 Kahraman' :
                           totalDonated > 20000 ? '⭐ Yıldız' :
                           totalDonated > 5000 ? '💪 Destekçi' : '🌱 Başlangıç'}
                        </p>
                      </div>
                      <div className="bg-white/30 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-white/20">
                        <Award className="w-10 h-10 text-white" />
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            </div>

            {/* Multi Growth System - Tüm Bağış Türleri İçin Yetiştirme Sistemi */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <MultiGrowthSystem />
            </motion.div>

            {/* Info Banner - Ultra Modern Design */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, ease: "easeOut" }}
            >
              <Card className="relative overflow-hidden border-0 shadow-2xl bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>

                <CardBody className="p-8 md:p-12 relative z-10">
                  <div className="flex flex-col md:flex-row items-center gap-8 text-white">
                    <motion.div 
                      className="w-24 h-24 bg-white/20 backdrop-blur-xl rounded-3xl flex items-center justify-center flex-shrink-0 border-2 border-white/30 shadow-2xl"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <PartyPopper className="w-14 h-14 text-white drop-shadow-2xl" />
                    </motion.div>
                    <div className="flex-1 text-center md:text-left">
                      <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 flex flex-wrap items-center justify-center md:justify-start gap-3 drop-shadow-lg">
                        <Sparkles className="w-8 h-8" />
                        Puanlarınız Gerçek Değişim Yaratıyor!
                        <Sparkles className="w-8 h-8" />
                      </h3>
                      <p className="text-lg md:text-xl opacity-95 leading-relaxed font-medium mb-6">
                        QR-tex olarak kazandığınız her puan, doğrudan sosyal sorumluluk projelerine dönüşüyor. 
                        Bağışlarınız <span className="font-bold underline decoration-2 decoration-white/50">%100 şeffaflıkla</span> yerine ulaşıyor ve gerçek etki yaratıyor! 💝
                      </p>
                      <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                        <Chip size="lg" className="bg-white/30 text-white font-bold backdrop-blur-md border border-white/40 shadow-lg">
                          <Check className="w-5 h-5 mr-2" />
                          %100 Şeffaf
                        </Chip>
                        <Chip size="lg" className="bg-white/30 text-white font-bold backdrop-blur-md border border-white/40 shadow-lg">
                          <Heart className="w-5 h-5 mr-2" />
                          Gerçek Etki
                        </Chip>
                        <Chip size="lg" className="bg-white/30 text-white font-bold backdrop-blur-md border border-white/40 shadow-lg">
                          <Star className="w-5 h-5 mr-2" />
                          Onaylı Projeler
                        </Chip>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Donation Cards - Modern Card Design */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-2 flex items-center gap-3">
                  <Heart className="w-8 h-8 text-red-500" />
                  Bağış Seçenekleri
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-lg">Puanlarınızla destekleyebileceğiniz projeler</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {donations.map((donation, index) => {
                  const progress = (donation.donated / donation.goal) * 100
                  const canAfford = userPoints >= donation.pointCost
                  const remaining = donation.goal - donation.donated
                  const isCompleted = donation.donated >= donation.goal

                  return (
                    <motion.div
                      key={donation.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1, type: "spring", bounce: 0.5 }}
                      whileHover={{ scale: 1.05, rotate: 1 }}
                      className="relative group"
                    >
                      <Card 
                        className={`h-full ${!canAfford ? 'opacity-50' : ''} relative overflow-hidden border-2 border-transparent hover:border-white/20 transition-all duration-300 bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl`}
                      >
                        {/* Animated Gradient Background */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${donation.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-500`}></div>
                        
                        {/* Decorative Corner Elements */}
                        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${donation.gradient} opacity-5 rounded-bl-full blur-2xl`}></div>
                        <div className={`absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr ${donation.gradient} opacity-5 rounded-tr-full blur-2xl`}></div>
                        
                        <CardBody className="p-6 relative z-10 flex flex-col h-full">
                          {/* Top Section - Icon and Title */}
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${donation.gradient} mb-3 shadow-lg`}>
                                <span className="text-4xl">{donation.emoji}</span>
                              </div>
                              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                                {donation.title}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                {donation.description}
                              </p>
                            </div>
                          </div>

                          {/* Categories Tags */}
                          <div className="flex flex-wrap gap-2 mb-5">
                            {donation.categories.map((cat, i) => (
                              <Chip 
                                key={i} 
                                size="sm" 
                                variant="flat"
                                className={`bg-gradient-to-r ${donation.gradient} bg-opacity-20 text-gray-700 dark:text-gray-200 font-semibold`}
                              >
                                {cat}
                              </Chip>
                            ))}
                          </div>

                          {/* Progress Visualization */}
                          <div className="mb-6">
                            <div className="flex items-center justify-between mb-3">
                              <div>
                                <div className="text-3xl font-extrabold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                                  {donation.donated}
                                </div>
                                <div className="text-xs text-gray-500 dark:text-gray-400">/ {donation.goal} hedef</div>
                              </div>
                              <div className="text-right">
                                <div className={`text-2xl font-bold bg-gradient-to-r ${donation.gradient} bg-clip-text text-transparent`}>
                                  %{Math.round(progress)}
                                </div>
                                <div className="text-xs text-gray-500 dark:text-gray-400">tamamlandı</div>
                              </div>
                            </div>
                            
                            {/* Custom Progress Bar */}
                            <div className="relative h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                              <motion.div
                                className={`absolute inset-y-0 left-0 bg-gradient-to-r ${donation.gradient} rounded-full`}
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 1, delay: index * 0.1 }}
                              />
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="h-full w-full bg-white/20 dark:bg-black/20 rounded-full"></div>
                              </div>
                            </div>
                            
                            {remaining > 0 && (
                              <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 flex items-center gap-1">
                                <Target className="w-3 h-3" />
                                {remaining} birim daha gerekli
                              </p>
                            )}
                            {isCompleted && (
                              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold mt-2 flex items-center gap-1">
                                <Sparkles className="w-3 h-3" />
                                Tamamlandı! 🎉
                              </p>
                            )}
                          </div>

                          {/* Cost and Value Info */}
                          <div className={`bg-gradient-to-r ${donation.gradient} bg-opacity-10 dark:bg-opacity-20 rounded-xl p-4 mb-5 border border-gray-200 dark:border-gray-700`}>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Bağış Maliyeti</span>
                              <Chip 
                                size="sm" 
                                className={`bg-gradient-to-r ${donation.gradient} text-white font-bold`}
                              >
                                <Star className="w-3 h-3 mr-1" />
                                {donation.pointCost.toLocaleString()} puan
                              </Chip>
                            </div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">
                              💎 Gerçek Değer: {donation.realValue}
                            </div>
                            <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-1">
                              ✨ {donation.impact}
                            </div>
                          </div>

                          {/* Action Button */}
                          <Button
                            className={`w-full bg-gradient-to-r ${donation.gradient} text-white font-bold shadow-lg hover:shadow-xl transition-all text-base py-6`}
                            size="lg"
                            isDisabled={!canAfford}
                            onPress={() => setSelectedDonation(donation)}
                          >
                            {isCompleted ? (
                              <>
                                <Sparkles className="w-5 h-5 mr-2" />
                                Tamamla ve Bağış Yap
                              </>
                            ) : (
                              <>
                                <Heart className="w-5 h-5 mr-2" />
                                Bağış Yap
                              </>
                            )}
                          </Button>
                        </CardBody>
                      </Card>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Completion Banner - Her Tamamlama Gerçek Bağış */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card className="relative overflow-hidden border-0 shadow-2xl bg-gradient-to-r from-orange-500 via-red-500 to-pink-500">
                <div className="absolute inset-0 bg-black/10"></div>
                <CardBody className="p-6 relative z-10">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border-2 border-white/30">
                        <MessageCircle className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-extrabold mb-2 drop-shadow-lg">
                          Her Tamamlama Gerçek Bağış!
                        </h3>
                        <p className="text-sm md:text-base opacity-95 font-medium">
                          Yorum yap, puan kazan, biriktir, tamamla. Her birim gerçek bir iyiliğe dönüşür!
                        </p>
                      </div>
                    </div>
                    <div className="text-4xl md:text-5xl">
                      <Sparkles className="w-12 h-12 text-white drop-shadow-lg" />
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Certificates Section - Modern Design */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="mb-6">
                <h2 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-yellow-600 via-orange-600 to-red-600 bg-clip-text text-transparent mb-2 flex items-center gap-3">
                  <Award className="w-8 h-8 text-yellow-500" />
                  Güvenilirlik Sertifikalarımız
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-lg">Onaylı ve güvenilir bağış platformu</p>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {[
                  { name: 'ISO 9001', desc: 'Kalite Yönetimi', color: 'from-blue-500 to-cyan-500', icon: '🏆' },
                  { name: 'SGK Onaylı', desc: 'Sosyal Güvenlik', color: 'from-green-500 to-emerald-500', icon: '✅' },
                  { name: 'Şeffaflık', desc: '%100 Raporlama', color: 'from-purple-500 to-pink-500', icon: '📊' },
                  { name: 'Güven Damgası', desc: 'Onaylı Kuruluş', color: 'from-orange-500 to-red-500', icon: '🎖️' }
                ].map((cert, index) => (
                  <motion.div
                    key={cert.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all bg-white dark:bg-gray-800 group">
                      <CardBody className="p-6 text-center">
                        <motion.div 
                          className={`w-20 h-20 mx-auto mb-4 bg-gradient-to-br ${cert.color} rounded-3xl flex items-center justify-center text-4xl shadow-2xl border-4 border-white/50`}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          {cert.icon}
                        </motion.div>
                        <h3 className="font-extrabold text-lg text-gray-900 dark:text-white mb-2">
                          {cert.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                          {cert.desc}
                        </p>
                        <Chip size="md" className="bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold shadow-lg">
                          ✓ Onaylı
                        </Chip>
                      </CardBody>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* My Donations History - Modern Design */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Card className="border-0 shadow-xl bg-white dark:bg-gray-800">
                <CardBody className="p-6 md:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <h2 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2 flex items-center gap-3">
                        <MessageCircle className="w-8 h-8 text-blue-500" />
                        Bağış Geçmişim
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 text-lg">Yaptığınız tüm bağışların kaydı</p>
                    </div>
                    <Chip size="lg" className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold shadow-lg">
                      {myDonations.length} Bağış
                    </Chip>
                  </div>

                  <div className="space-y-3">
                    {myDonations.map((donation, index) => (
                      <motion.div
                        key={donation.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="border-0 shadow-md hover:shadow-lg transition-all bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 group">
                          <CardBody className="p-5">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                              {/* Emoji Icon */}
                              <motion.div 
                                className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 shadow-lg border-2 border-white/50"
                                whileHover={{ scale: 1.1, rotate: 5 }}
                              >
                                {donation.emoji}
                              </motion.div>

                              {/* Details */}
                              <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2 mb-1">
                                  <h3 className="font-bold text-base sm:text-lg text-gray-900 dark:text-white">
                                    {donation.amount}x {donation.type}
                                  </h3>
                                  <Chip size="sm" color="success" variant="flat">
                                    {donation.status}
                                  </Chip>
                                </div>
                                <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                                  <span className="flex items-center gap-1">
                                    <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
                                    {donation.points.toLocaleString()} puan
                                  </span>
                                  <span>📅 {donation.date}</span>
                                </div>
                              </div>

                              {/* Certificate Button */}
                              {donation.certificate && (
                                <Button
                                  size="sm"
                                  color="warning"
                                  variant="flat"
                                  onPress={() => {
                                    setSelectedCertificate(donation)
                                    setShowCertificateModal(true)
                                  }}
                                  startContent={<Award className="w-3 h-3 sm:w-4 sm:h-4" />}
                                  className="w-full sm:w-auto"
                                >
                                  Sertifika
                                </Button>
                              )}
                            </div>
                          </CardBody>
                        </Card>
                      </motion.div>
                    ))}
                  </div>

                  {myDonations.length === 0 && (
                    <div className="text-center py-12">
                      <Gift className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-600 dark:text-gray-400">
                        Henüz bağış yapmadınız. İlk bağışınızı yapın!
                      </p>
                    </div>
                  )}
                </CardBody>
              </Card>
            </motion.div>

            {/* Impact Stats - Modern Design */}
            <Card className="border-0 shadow-xl bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-emerald-900/20 dark:via-teal-900/20 dark:to-cyan-900/20">
              <CardBody className="p-8">
                <div className="mb-8">
                  <h2 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent mb-2 flex items-center gap-3">
                    <TrendingUp className="w-8 h-8 text-emerald-500" />
                    Topluluk Etkisi
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 text-lg">Birlikte yarattığımız değişim</p>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <motion.div 
                    className="text-center group"
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl flex items-center justify-center shadow-2xl border-4 border-white/50">
                      <Droplet className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">847</p>
                    <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Su Bağışı</p>
                  </motion.div>

                  <motion.div 
                    className="text-center group"
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-pink-500 to-rose-500 rounded-3xl flex items-center justify-center shadow-2xl border-4 border-white/50">
                      <Heart className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">1,243</p>
                    <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Mama Bağışı</p>
                  </motion.div>

                  <motion.div 
                    className="text-center group"
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-green-500 to-emerald-500 rounded-3xl flex items-center justify-center shadow-2xl border-4 border-white/50">
                      <TreePine className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">2,156</p>
                    <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Fidan Bağışı</p>
                  </motion.div>

                  <motion.div 
                    className="text-center group"
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl border-4 border-white/50">
                      <Users className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">4,246</p>
                    <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Aktif Bağışçı</p>
                  </motion.div>
                </div>
              </CardBody>
            </Card>

          </div>
        </main>
      </div>

      {/* Donation Modal */}
      <Modal 
        isOpen={!!selectedDonation && !showSuccessModal} 
        onClose={() => setSelectedDonation(null)}
        size="2xl"
      >
        <ModalContent>
          {(onClose) => selectedDonation && (
            <>
              <ModalHeader>
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 bg-gradient-to-br ${selectedDonation.gradient} rounded-xl flex items-center justify-center text-2xl`}>
                    {selectedDonation.emoji}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{selectedDonation.title}</h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400 font-normal">
                      {selectedDonation.description}
                    </p>
                  </div>
                </div>
              </ModalHeader>
              <ModalBody>
                <div className="space-y-6">
                  {/* Amount Selector */}
                  <div>
                    <Input
                      type="number"
                      value={donationAmount.toString()}
                      onChange={(e) => setDonationAmount(Math.max(1, parseInt(e.target.value) || 1))}
                      min={1}
                      size="lg"
                      aria-label="Bağış miktarı"
                      label="Bağış Miktarı"
                      endContent={
                        <span className="text-gray-500">adet</span>
                      }
                    />
                    <div className="flex gap-2 mt-2">
                      {[1, 2, 5, 10].map(num => (
                        <Button
                          key={num}
                          size="sm"
                          variant="flat"
                          onPress={() => setDonationAmount(num)}
                        >
                          {num}x
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-lg p-6">
                    <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      <Target className="w-5 h-5" />
                      Bağış Özeti
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Miktar</span>
                        <span className="font-bold text-gray-900 dark:text-white">{donationAmount} adet</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Birim Maliyet</span>
                        <Chip color="warning" variant="flat" size="sm">
                          {selectedDonation.pointCost.toLocaleString()} puan
                        </Chip>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t-2 border-gray-200 dark:border-gray-700">
                        <span className="font-bold text-gray-900 dark:text-white">Toplam</span>
                        <Chip color="warning" variant="solid" size="lg">
                          <Star className="w-4 h-4 mr-1" />
                          {(selectedDonation.pointCost * donationAmount).toLocaleString()}
                        </Chip>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Kalan Puan</span>
                        <span className="font-bold text-green-600">
                          {(userPoints - selectedDonation.pointCost * donationAmount).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Impact */}
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg p-6">
                    <h3 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-green-500" />
                      Yaratacağınız Etki
                    </h3>
                    <p className="text-green-700 dark:text-green-300">
                      ✨ {selectedDonation.impact}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      Gerçek Değer: {donationAmount} × {selectedDonation.realValue}
                    </p>
                  </div>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  İptal
                </Button>
                <Button
                  color="success"
                  onPress={handleDonate}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold"
                  size="lg"
                  startContent={<Heart className="w-5 h-5" />}
                >
                  Bağış Yap
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Donation Animation Modal */}
      <Modal 
        isOpen={showDonationAnimation} 
        hideCloseButton
        isDismissable={false}
        size="md"
        className="bg-transparent shadow-none"
      >
        <ModalContent className="bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500">
          <ModalBody className="p-12">
            <div className="text-center">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity
                }}
                className="text-8xl mb-6"
              >
                💝
              </motion.div>
              <motion.h2
                animate={{
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity
                }}
                className="text-3xl font-bold text-white mb-4"
              >
                {donationMessage}
              </motion.h2>
              <div className="flex justify-center gap-2">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      y: [0, -10, 0]
                    }}
                    transition={{
                      duration: 0.6,
                      repeat: Infinity,
                      delay: i * 0.2
                    }}
                    className="w-3 h-3 bg-white rounded-full"
                  />
                ))}
              </div>
            </div>
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Flying Hearts Animation */}
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: heart.y, x: heart.x, opacity: 1, scale: 0.5 }}
            animate={{ 
              y: -100, 
              x: heart.x + (Math.random() - 0.5) * 100,
              opacity: 0,
              scale: 1.5
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 3, ease: "easeOut" }}
            className="fixed pointer-events-none z-50 text-5xl"
            style={{ left: heart.x, top: heart.y }}
          >
            ❤️
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Success Modal - ULTRA CELEBRATION! */}
      <Modal 
        isOpen={showSuccessModal} 
        onClose={() => {
          setShowSuccessModal(false)
          setSelectedDonation(null)
          setDonationAmount(1)
        }} 
        size="2xl"
        className="bg-transparent"
      >
        <ModalContent className="relative overflow-hidden">
          {/* Animated Gradient Background */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                'linear-gradient(135deg, #10b981 0%, #059669 50%, #14b8a6 100%)',
                'linear-gradient(135deg, #14b8a6 0%, #10b981 50%, #059669 100%)',
                'linear-gradient(135deg, #059669 0%, #14b8a6 50%, #10b981 100%)',
                'linear-gradient(135deg, #10b981 0%, #059669 50%, #14b8a6 100%)',
              ]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          />
          
          {/* Floating Celebration Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-4xl"
                style={{
                  left: `${10 + i * 15}%`,
                  top: `${20 + (i % 3) * 30}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  rotate: [0, 360],
                  scale: [0.8, 1.2, 0.8],
                  opacity: [0.4, 1, 0.4]
                }}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  delay: i * 0.3
                }}
              >
                {['🎉', '✨', '💝', '🎊', '⭐', '🌟'][i]}
              </motion.div>
            ))}
          </div>

          <ModalBody className="p-10 relative z-10">
            <div className="text-center text-white">
              {/* Giant Success Icon with Burst Effect */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ 
                  scale: 1, 
                  rotate: 0,
                }}
                transition={{ type: "spring", bounce: 0.6, duration: 1 }}
                className="relative inline-block mb-6"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    boxShadow: [
                      '0 0 0 0px rgba(255, 255, 255, 0.7)',
                      '0 0 0 20px rgba(255, 255, 255, 0)',
                      '0 0 0 0px rgba(255, 255, 255, 0)',
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className="w-32 h-32 mx-auto bg-white/30 backdrop-blur-xl rounded-full flex items-center justify-center border-4 border-white/50"
                >
                  <Check className="w-16 h-16 text-white drop-shadow-2xl" strokeWidth={3} />
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, type: "spring" }}
              >
                <motion.h2 
                  className="text-5xl font-bold mb-4 drop-shadow-lg"
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  🎉 Muhteşem! 🎉
                </motion.h2>
                <h3 className="text-3xl font-bold mb-5 drop-shadow-md">
                  Bağışınız Başarıyla Gerçekleşti!
                </h3>
                <p className="text-xl opacity-95 mb-6">
                  Daha iyi bir dünya için yaptığınız bu katkı için içten teşekkürlerimizi sunuyoruz! 💝
                </p>
              </motion.div>

              {selectedDonation && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="bg-white/25 backdrop-blur-xl rounded-3xl p-8 mb-6 border-2 border-white/40 shadow-2xl"
                >
                  <div className="flex items-center justify-center gap-5 mb-5">
                    <motion.div 
                      className={`w-20 h-20 bg-gradient-to-br ${selectedDonation.gradient} rounded-2xl flex items-center justify-center text-4xl shadow-xl border-2 border-white/50`}
                      animate={{
                        rotate: [0, -10, 10, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity
                      }}
                    >
                      {selectedDonation.emoji}
                    </motion.div>
                    <div className="text-left">
                      <p className="text-3xl font-bold drop-shadow-md">
                        {donationAmount}x {selectedDonation.title}
                      </p>
                      <p className="text-base opacity-95 font-medium mt-1">
                        ✨ {selectedDonation.pointCost * donationAmount} puan kullanıldı
                      </p>
                    </div>
                  </div>
                  
                  <Divider className="my-5 bg-white/50" />
                  
                  <motion.div 
                    className="flex items-start gap-4 bg-white/15 rounded-2xl p-4"
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    <motion.div
                      animate={{
                        rotate: [0, 360],
                        scale: [1, 1.2, 1]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity
                      }}
                    >
                      <Sparkles className="w-7 h-7 flex-shrink-0 mt-1" />
                    </motion.div>
                    <div className="text-left">
                      <p className="font-bold text-xl mb-2 drop-shadow-sm">Yaratacağınız Etki:</p>
                      <p className="text-lg opacity-95 leading-relaxed">
                        {selectedDonation.impact}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="space-y-4"
              >
                <Button
                  size="lg"
                  className="w-full bg-white text-green-600 font-bold text-xl py-7 shadow-2xl hover:scale-105 transition-transform"
                  onPress={() => {
                    setShowSuccessModal(false)
                    setSelectedDonation(null)
                    setDonationAmount(1)
                  }}
                  startContent={<ThumbsUp className="w-6 h-6" />}
                >
                  Harika! Anladım 🎉
                </Button>
                
                <Button
                  size="lg"
                  variant="light"
                  className="w-full text-white font-semibold"
                  onPress={() => {
                    setShowSuccessModal(false)
                    setDonationAmount(1)
                  }}
                  startContent={<Heart className="w-5 h-5" />}
                >
                  Başka Bağış Yap
                </Button>
              </motion.div>

              {/* Simplified Decorative elements - Performance Optimized */}
              <div className="absolute top-4 right-4 text-3xl opacity-40">⭐</div>
              <div className="absolute bottom-4 left-4 text-2xl opacity-40">💝</div>
              <div className="absolute top-1/4 left-4 text-xl opacity-30">✨</div>
              <div className="absolute bottom-1/4 right-4 text-xl opacity-30">💫</div>
            </div>
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Certificate Modal */}
      <Modal
        isOpen={showCertificateModal}
        onClose={() => setShowCertificateModal(false)}
        size="3xl"
      >
        <ModalContent>
          <ModalBody className="p-0">
            {selectedCertificate && (
              <div className="relative bg-gradient-to-br from-yellow-50 via-orange-50 to-yellow-50 dark:from-yellow-900/20 dark:to-orange-900/20 p-6 sm:p-8 md:p-12 rounded-lg">
                {/* Decorative Border */}
                <div className="absolute inset-4 border-4 border-yellow-500 rounded-lg" />
                <div className="absolute inset-6 border-2 border-yellow-400 rounded-lg" />
                
                {/* Certificate Content */}
                <div className="relative z-10 text-center">
                  {/* Top Badge */}
                  <div className="flex justify-center mb-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl border-4 border-white">
                      <Award className="w-12 h-12 text-white" />
                    </div>
                  </div>

                  {/* Title */}
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                    Bağış Sertifikası
                  </h2>
                  <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                    Certificate of Donation
                  </p>

                  <Divider className="my-6" />

                  {/* Main Text */}
                  <div className="my-8 space-y-6">
                    <p className="text-xl text-gray-700 dark:text-gray-300">
                      Bu sertifika, aşağıdaki kişinin
                    </p>
                    
                    <div className="bg-white/50 dark:bg-gray-800/50 rounded-xl p-6 border-2 border-yellow-400">
                      <div className="flex items-center justify-center gap-4 mb-4">
                        <div className="relative">
                          <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-pink-300 shadow-lg">
                            <img 
                              src="https://api.dicebear.com/7.x/adventurer/svg?seed=girl-3d&backgroundColor=65c3f5&eyes=variant06&mouth=variant06&hair=variant23"
                              alt="Ahmet Yılmaz"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full w-8 h-8 flex items-center justify-center shadow-lg border-2 border-white">
                            <Award className="w-4 h-4 text-white" />
                          </div>
                        </div>
                      </div>
                      <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        Ahmet Yılmaz
                      </p>
                      <p className="text-sm font-semibold text-yellow-600 dark:text-yellow-400 flex items-center justify-center gap-1">
                        <span>✨</span>
                        <span>QR-tex Gold Member</span>
                      </p>
                    </div>

                    <p className="text-xl text-gray-700 dark:text-gray-300">
                      sosyal sorumluluk projelerine katkısını onaylar.
                    </p>

                    {/* Donation Details */}
                    <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl p-6 my-6">
                      <div className="flex items-center justify-center gap-4 mb-4">
                        <div className="text-5xl">{selectedCertificate.emoji}</div>
                        <div className="text-left">
                          <p className="text-2xl font-bold text-gray-900 dark:text-white">
                            {selectedCertificate.amount}x {selectedCertificate.type}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {selectedCertificate.points.toLocaleString()} puan değerinde
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Date & ID */}
                    <div className="grid grid-cols-2 gap-4 my-6">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Tarih</p>
                        <p className="text-lg font-bold text-gray-900 dark:text-white">
                          {selectedCertificate.date}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Sertifika No</p>
                        <p className="text-lg font-bold text-gray-900 dark:text-white">
                          #{selectedCertificate.id}
                        </p>
                      </div>
                    </div>
                  </div>

                  <Divider className="my-6" />

                  {/* Footer */}
                  <div className="mt-8">
                    <div className="flex justify-center items-center gap-8">
                      <div className="text-center">
                        <div className="w-32 h-1 bg-gray-900 dark:bg-white mb-2" />
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          QR-tex Sosyal Sorumluluk
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          Yetkili İmza
                        </p>
                      </div>
                      <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                        <Check className="w-8 h-8 text-white" />
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                      <Crown className="w-4 h-4" />
                      <span>Onaylı ve Güvenilir Bağış • www.qr-tex.com</span>
                    </div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute top-8 left-8 text-4xl opacity-20">✨</div>
                  <div className="absolute top-8 right-8 text-4xl opacity-20">✨</div>
                  <div className="absolute bottom-8 left-8 text-4xl opacity-20">💝</div>
                  <div className="absolute bottom-8 right-8 text-4xl opacity-20">💝</div>
                </div>
              </div>
            )}
          </ModalBody>
          <ModalFooter>
            <Button
              color="default"
              variant="light"
              onPress={() => setShowCertificateModal(false)}
            >
              Kapat
            </Button>
            <Button
              color="primary"
              onPress={() => {
                alert('Sertifika indiriliyor! (Demo)')
                setShowCertificateModal(false)
              }}
              startContent={<Award className="w-4 h-4" />}
            >
              Sertifikayı İndir
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Simplified CSS - Performance Optimized */}
      <style>{`
        .delay-75 {
          animation-delay: 0.75s;
        }
      `}</style>
    </div>
  )
}

export default DonationPage

