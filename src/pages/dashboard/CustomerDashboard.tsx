import { useState, useEffect, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Card, CardBody, Button, Chip, Progress } from '@nextui-org/react'
import * as THREE from 'three'
import { useBadgeSystem } from '../../hooks/useBadgeSystem'
import { useToast } from '../../contexts/ToastContext'
import { useConfetti } from '../../hooks/useConfetti'
import { useEasterEggs } from '../../hooks/useEasterEggs'
import { useUserProfile } from '../../contexts/UserProfileContext'
import { useCountUp } from '../../hooks/useCountUp'
import BadgeCard from '../../components/badges/BadgeCard'
import BadgeUnlockAnimation from '../../components/badges/BadgeUnlockAnimation'
import { ExportButton } from '../../components/ui/ExportButton'
import { exportDashboardData } from '../../utils/exportUtils'
import { PWAInstallButton } from '../../components/ui/PWAInstallButton'
import { TypingText } from '../../components/ui/TypingText'
import { ShinyText } from '../../components/ui/shiny-text'
import { GradientButton } from '../../components/lightswind/gradient-button'
import { 
  MessageSquare, 
  Star, 
  TrendingUp, 
  QrCode, 
  Award, 
  Clock,
  CheckCircle,
  Plus,
  ExternalLink,
  Trophy,
  Zap,
  BarChart3,
  MessageCircle,
  Settings,
  Flame,
  Target,
  TrendingDown,
  Gift,
  Coins,
  Crown,
  MapPin,
  Heart,
  ArrowUpRight,
  Bell,
  ThumbsUp,
  Users,
  Sparkles,
  Package,
  Percent,
  TreePine,
  Gamepad2,
  ShoppingCart,
  CheckCircle2,
  Hash,
  Calendar as CalendarIcon,
  CloudSun,
  Wind,
  Droplets,
  Gift as GiftIcon,
  Zap as ZapIcon,
  TrendingUp as TrendingUpIcon
} from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import StatCard from '../../components/ui/StatCard'
import GradientCard from '../../components/ui/GradientCard'
import DailyRewardsWheel from '../../components/dashboard/DailyRewardsWheel'
import SocialActivityFeed from '../../components/dashboard/SocialActivityFeed'
import DailyQuestsWidget from '../../components/dashboard/DailyQuestsWidget'
import WeeklyStatsWidget from '../../components/dashboard/WeeklyStatsWidget'
import AIRecommendationsWidget from '../../components/dashboard/AIRecommendationsWidget'
import WidgetCustomization from '../../components/dashboard/WidgetCustomization'
import SurpriseBoxNotification from '../../components/dashboard/SurpriseBoxNotification'

function AuroraScene() {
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
      const camera = new THREE.PerspectiveCamera(60, mount.clientWidth / mount.clientHeight, 0.1, 1000)
      camera.position.z = 6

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

      const geometry = new THREE.IcosahedronGeometry(2.5, 3)
      const material = new THREE.MeshStandardMaterial({
        color: 0x7A3BFF,
        wireframe: true,
        emissive: 0xC840FF,
        emissiveIntensity: 0.3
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
      const starMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.03, opacity: 0.6, transparent: true })
      const stars = new THREE.Points(starGeometry, starMaterial)
      scene.add(stars)

      const auroraGeometry = new THREE.PlaneGeometry(15, 15, 64, 64)
      const auroraMaterial = new THREE.MeshBasicMaterial({
        color: 0x1FB7FF,
        transparent: true,
        opacity: 0.06,
        side: THREE.DoubleSide
      })
      const aurora = new THREE.Mesh(auroraGeometry, auroraMaterial)
      aurora.rotation.x = Math.PI / 2
      aurora.position.y = -2
      scene.add(aurora)

      const ambient = new THREE.AmbientLight(0xffffff, 0.8)
      const point = new THREE.PointLight(0x7A3BFF, 1.2, 50)
      point.position.set(2, 4, 4)
      scene.add(ambient, point)

      const animate = () => {
        if (!renderer) return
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
        if (!mount || !renderer) return
        camera.aspect = mount.clientWidth / mount.clientHeight
        camera.updateProjectionMatrix()
        renderer.setSize(mount.clientWidth, mount.clientHeight)
      }

      const handleContextLost = (event: Event) => {
        event.preventDefault?.()
        console.warn('[AuroraScene] WebGL context kaybedildi, fallback devrede.')
        mount.dataset.webgl = 'fallback'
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
        if (frameId) cancelAnimationFrame(frameId)
        window.removeEventListener('resize', handleResize)
        renderer?.domElement.removeEventListener('webglcontextlost', handleContextLost as EventListener)
        geometry.dispose()
        material.dispose()
        starGeometry.dispose()
        starMaterial.dispose()
        auroraGeometry.dispose()
        auroraMaterial.dispose()
        renderer?.dispose()
        if (renderer?.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement)
        }
        if (mount.dataset.webgl !== 'fallback') {
          mount.dataset.webgl = 'pending'
        }
      }
    } catch (error) {
      console.warn('[AuroraScene] WebGL renderer oluşturulamadı:', error)
      mount.dataset.webgl = 'fallback'
      return () => {}
    }
  }, [])

  return (
      <div 
      ref={mountRef} 
      className="absolute inset-0 pointer-events-none" 
      data-webgl="pending"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(31,183,255,0.15),rgba(122,59,255,0.1)_40%,transparent_70%)] pointer-events-none" />
      <style>{`
        [data-webgl="fallback"] {
          background: radial-gradient(circle at top, rgba(31,183,255,0.2), rgba(122,59,255,0.12) 40%, transparent 70%);
        }
      `}</style>
    </div>
  )
}

function CustomerDashboard() {
  const navigate = useNavigate()
  const { userBadges, userStats, notifications } = useBadgeSystem('current-user')
  const { profile } = useUserProfile()
  const { showToast } = useToast()
  const { fireConfetti, fireworksConfetti, starConfetti, emojiConfetti } = useConfetti()
  const { handleTripleClick, triggerSecretBadge } = useEasterEggs()
  const [selectedBadge, setSelectedBadge] = useState<any>(null)
  const [showUnlockAnimation, setShowUnlockAnimation] = useState(false)
  
  // ⏰ Gerçek Zamanlı Saat State
  const [currentTime, setCurrentTime] = useState(new Date())
  
  // 🎁 Hediye Kutusu State
  const [showGiftBox, setShowGiftBox] = useState(false)
  const [giftOpened, setGiftOpened] = useState(false)
  
  // 🎁 Sürpriz Kutu Bildirimi State
  const [showSurpriseBox, setShowSurpriseBox] = useState(false)
  const [hasSurpriseBox, setHasSurpriseBox] = useState(false)
  
  // Sürpriz Kutu Verisi
  const surpriseBoxData = useMemo(() => ({
    id: 'welcome-box-first-login',
    name: 'HOŞGELDIN HEDİYESİ',
    icon: '🎁',
    rarity: 'legendary' as const,
    reward: 'Özel Hoşgeldin Rozeti',
    points: 250,
    message: 'Platformumuza hoş geldin! Bu özel hediye senin için hazırlandı.',
    color: '#9333EA',
    gradient: 'from-purple-400 via-pink-500 to-purple-600'
  }), [])
  
  // 🔔 Canlı Bildirim Ticker State
  const [tickerIndex, setTickerIndex] = useState(0)
  
  // 🎨 Widget Özelleştirme State
  const [showWidgetCustomization, setShowWidgetCustomization] = useState(false)
  const [widgetSettings, setWidgetSettings] = useState(() => {
    const saved = localStorage.getItem('dashboard-widgets')
    return saved ? JSON.parse(saved) : {
      dailyQuests: true,
      weeklyStats: true,
      aiRecommendations: true,
      dailyRewards: true
    }
  })

  // Widget listesi
  const widgets = [
    { id: 'dailyQuests', name: 'Günlük Görevler', description: 'Günlük hedefler ve görevler', icon: Target, color: 'from-qratex-cyan to-qratex-purple', enabled: widgetSettings.dailyQuests },
    { id: 'weeklyStats', name: 'Haftalık İstatistikler', description: 'Performans ve trend analizi', icon: BarChart3, color: 'from-qratex-purple to-qratex-magenta', enabled: widgetSettings.weeklyStats },
    { id: 'aiRecommendations', name: 'AI Önerileri', description: 'Kişiselleştirilmiş öneriler', icon: Sparkles, color: 'from-qratex-magenta to-qratex-cyan', enabled: widgetSettings.aiRecommendations },
    { id: 'dailyRewards', name: 'Günlük Ödül Çarkı', description: 'Ödül çevirme oyunu', icon: GiftIcon, color: 'from-qratex-cyan to-qratex-magenta', enabled: widgetSettings.dailyRewards }
  ]

  const handleToggleWidget = (widgetId: string) => {
    const newSettings = { ...widgetSettings, [widgetId]: !widgetSettings[widgetId] }
    setWidgetSettings(newSettings)
    localStorage.setItem('dashboard-widgets', JSON.stringify(newSettings))
  }
  
  // Saat güncelleme
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])
  
  // 🎁 Sürpriz Kutu Otomatik Gösterim - Sayfa yüklendiğinde
  useEffect(() => {
    // LocalStorage'da kutu açıldı mı kontrol et
    const boxOpened = localStorage.getItem('surprise-box-opened-' + surpriseBoxData.id)
    
    // Test için: Her zaman göster (production'da bu if'i geri ekle)
    // if (!boxOpened) {
      // 2 saniye bekledikten sonra bildirimi göster
      const timeout = setTimeout(() => {
        setHasSurpriseBox(true)
        setShowSurpriseBox(true)
      }, 2000)
      
      return () => clearTimeout(timeout)
    // }
  }, [surpriseBoxData.id])
  
  // Kutu kapandığında localStorage'a kaydet
  const handleSurpriseBoxClose = () => {
    setShowSurpriseBox(false)
    localStorage.setItem('surprise-box-opened-' + surpriseBoxData.id, 'true')
  }
  
  // Ticker animasyonu - Optimize edilmiş (daha uzun interval)
  useEffect(() => {
    const ticker = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % liveNotifications.length)
    }, 6000) // 4 saniyeden 6 saniyeye çıkarıldı
    return () => clearInterval(ticker)
  }, [])

  // 🎯 Zamana Göre Dinamik Selamlama
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return { text: 'Günaydın', emoji: '☀️', color: 'from-qratex-cyan to-qratex-purple' }
    if (hour < 18) return { text: 'İyi Günler', emoji: '🌤️', color: 'from-qratex-purple to-qratex-magenta' }
    return { text: 'İyi Akşamlar', emoji: '🌙', color: 'from-qratex-magenta to-qratex-cyan' }
  }

  // 💭 Motivasyon Mesajları
  const motivationalQuotes = [
    "Her geri bildirim, bir değişim fırsatıdır! 🌟",
    "Yorumların dünyayı daha iyi yapıyor! 💪",
    "Bugün harika bir gün, yeni hedeflere ulaşma zamanı! 🎯",
    "Sen harikasın! Devam et! 🚀",
    "Başarı, küçük adımların toplamıdır. 🏆"
  ]
  
  // Sırayla değişen mesaj state'i
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0)
  const [quoteKey, setQuoteKey] = useState(0)
  
  // Mesajlar sırayla değişsin
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuoteIndex((prev) => (prev + 1) % motivationalQuotes.length)
      setQuoteKey(prev => prev + 1) // TypingText'i reset et
    }, 8000) // Her 8 saniyede bir değişsin
    
    return () => clearInterval(interval)
  }, [motivationalQuotes.length])
  
  const currentQuote = motivationalQuotes[currentQuoteIndex]

  const greeting = getGreeting()
  
  // 📊 Genişletilmiş İstatistikler
  const currentStreak = 15 // Ardışık gün sayısı
  const weeklyProgress = 72 // Haftalık hedef tamamlama %
  const totalPoints = 25840
  const leaderboardRank = 12
  const topCategory = "Alışveriş"
  const weekComparison = 18 // % artış
  const giftPoints = 5420
  const socialContribution = 3200
  
  // Animasyonlu sayılar
  const animatedPoints = useCountUp(totalPoints, 2000)
  const animatedStreak = useCountUp(currentStreak, 1500)
  const animatedProgress = useCountUp(weeklyProgress, 2000)
  const animatedRank = useCountUp(leaderboardRank, 1800)
  
  // 📈 Güncellenmiş Stat Kartları
  const stats = [
    {
      title: '🔥 Streak',
      value: `${currentStreak} Gün`,
      change: `+${weekComparison}% bu hafta`,
      changeType: 'positive' as const,
      icon: Flame,
      gradient: 'from-qratex-cyan to-qratex-purple' as const,
      onClick: () => navigate('/customer/activity-log')
    },
    {
      title: '🎯 Haftalık Hedef',
      value: `${weeklyProgress}%`,
      change: 'Harika gidiyorsun!',
      changeType: 'positive' as const,
      icon: Target,
      gradient: 'from-qratex-purple to-qratex-magenta' as const,
      onClick: () => navigate('/customer/goals')
    },
    {
      title: '💰 Toplam Puan',
      value: totalPoints.toLocaleString(),
      change: `+${weekComparison}% bu hafta`,
      changeType: 'positive' as const,
      icon: Coins,
      gradient: 'from-qratex-magenta to-qratex-cyan' as const,
      onClick: () => navigate('/customer/stats-dashboard')
    },
    {
      title: '🏆 Sıralaman',
      value: `#${leaderboardRank}`,
      change: '2 sıra yükseldin!',
      changeType: 'positive' as const,
      icon: Trophy,
      gradient: 'from-qratex-cyan to-qratex-magenta' as const,
      onClick: () => navigate('/customer/live-leaderboard')
    },
    {
      title: '⭐ En İyi Kategori',
      value: topCategory,
      change: `${weekComparison}% aktiflik`,
      changeType: 'positive' as const,
      icon: Star,
      gradient: 'from-qratex-purple to-qratex-cyan' as const,
      onClick: () => navigate('/customer/analytics')
    },
    {
      title: '🎁 Hediye Puanı',
      value: giftPoints.toLocaleString(),
      change: 'Harcamaya hazır',
      changeType: 'neutral' as const,
      icon: Gift,
      gradient: 'from-qratex-magenta to-qratex-purple' as const,
      onClick: () => navigate('/customer/reward-store')
    },
    {
      title: '🌱 Sosyal Katkı',
      value: `${socialContribution} TL`,
      change: 'İyilik yapıyorsun!',
      changeType: 'positive' as const,
      icon: Heart,
      gradient: 'from-qratex-cyan to-qratex-purple' as const,
      onClick: () => navigate('/customer/donations')
    },
    {
      title: '📊 Bu Hafta',
      value: '3,740 puan',
      change: `↑ ${weekComparison}%`,
      changeType: 'positive' as const,
      icon: TrendingUp,
      gradient: 'from-qratex-purple to-qratex-magenta' as const,
      onClick: () => navigate('/customer/stats-dashboard')
    }
  ]

  const recentActivity = [
    {
      id: 1,
      type: 'Product Review Submitted',
      description: 'Customer Service',
      time: '2 hours ago',
      points: '+50 pts',
      status: 'completed',
      icon: MessageSquare,
      rating: 5
    },
    {
      id: 2,
      type: 'Customer Experience Survey',
      description: 'Delivery',
      time: '1 day ago',
      points: '+75 pts',
      status: 'completed',
      icon: BarChart3,
      rating: 4
    },
    {
      id: 3,
      type: 'Service Rating',
      description: 'Product Quality',
      time: '3 days ago',
      points: '+25 pts',
      status: 'completed',
      icon: Star,
      rating: 5
    },
    {
      id: 4,
      type: 'Feature Request',
      description: 'In-progress',
      time: '1 week ago',
      points: '',
      status: 'pending',
      icon: Settings,
      rating: null
    }
  ]

  const feedbackHistory = [
    {
      id: 1,
      title: 'Amazing customer service experience',
      category: 'Customer Service',
      date: 'Dec 15, 2024',
      rating: 5,
      status: 'reviewed',
      impact: 'high'
    },
    {
      id: 2,
      title: 'Product quality could be improved',
      category: 'Product Quality',
      date: 'Dec 14, 2024',
      rating: 3,
      status: 'in-progress',
      impact: 'medium'
    },
    {
      id: 3,
      title: 'Fast delivery and great packaging',
      category: 'Delivery',
      date: 'Dec 5, 2024',
      rating: 5,
      status: 'resolved',
      impact: 'high'
    }
  ]

  // 📅 Günlük Görev Özeti
  const dailyQuests = [
    { id: 1, title: 'Bir işletmeye yorum yap', completed: true, reward: 100, icon: '💬' },
    { id: 2, title: '3 QR kod tara', completed: true, reward: 75, icon: '📱' },
    { id: 3, title: '50 puan kazan', completed: false, reward: 75, icon: '💰' }
  ]
  const completedQuests = dailyQuests.filter(q => q.completed).length
  const totalQuests = dailyQuests.length
  const questProgress = (completedQuests / totalQuests) * 100
  const potentialEarnings = dailyQuests.reduce((sum, q) => sum + q.reward, 0)
  const earnedToday = dailyQuests.filter(q => q.completed).reduce((sum, q) => sum + q.reward, 0)

  // 🎁 Günün Fırsatları
  const dailyDeals = [
    { id: 1, title: 'Mini Oyun Bonusu', description: '2x puan kazanma şansı', timeLeft: '8 saat', icon: Gamepad2, color: 'from-purple-500 to-pink-500' },
    { id: 2, title: 'Ödül Dükkanı İndirimi', description: '%30 indirim', timeLeft: 'Bu akşama kadar', icon: Percent, color: 'from-orange-500 to-red-500' },
    { id: 3, title: 'Fidan Bağışı Bonusu', description: 'Extra 50 puan', timeLeft: 'Bugün', icon: TreePine, color: 'from-green-500 to-emerald-500' }
  ]

  // 📰 Son Bildirimler
  const recentNotifications = [
    { id: 1, text: '"Usta Yorumcu" rozeti kazandın!', icon: '🏆', time: '2 dk önce', type: 'achievement' },
    { id: 2, text: 'Ali yorumunu beğendi', icon: '❤️', time: '15 dk önce', type: 'social' },
    { id: 3, text: 'Haftalık hedefe ulaştın', icon: '🎯', time: '1 saat önce', type: 'goal' }
  ]

  // 🗺️ Yakındaki İşletmeler
  const nearbyBusinesses = [
    { id: 1, name: 'Starbucks', distance: '200m', points: 50, icon: '☕' },
    { id: 2, name: "McDonald's", distance: '450m', points: 75, icon: '🍔' },
    { id: 3, name: 'Migros', distance: '800m', points: 100, icon: '🛒' }
  ]

  // 🎨 Profil Tamamlama
  const profileCompletion = {
    percentage: 75,
    completed: [
      { text: 'Avatar yüklendi', icon: CheckCircle2 },
      { text: 'Bio eklendi', icon: CheckCircle2 },
      { text: 'İlgi alanları seçildi', icon: CheckCircle2 }
    ],
    pending: [
      { text: 'Telefon doğrulanmadı', icon: Clock },
      { text: 'Sosyal medya bağlantısı yok', icon: Clock }
    ],
    reward: 500
  }

  // 📊 Haftalık Aktivite Grafiği
  const weeklyActivity = [
    { day: 'Pzt', points: 420 },
    { day: 'Sal', points: 580 },
    { day: 'Çar', points: 490 },
    { day: 'Per', points: 720 },
    { day: 'Cum', points: 640 },
    { day: 'Cmt', points: 380 },
    { day: 'Paz', points: 510 }
  ]
  const weekTotal = weeklyActivity.reduce((sum, d) => sum + d.points, 0)
  const maxActivity = Math.max(...weeklyActivity.map(d => d.points))
  const mostActiveDay = weeklyActivity.find(d => d.points === maxActivity)

  // 🎯 Yakın Başarımlar
  const nearAchievements = [
    { id: 1, title: 'Ateşli Yorumcu', current: 45, target: 50, emoji: '🔥', reward: '200 puan' },
    { id: 2, title: 'Süper Star', current: 8, target: 10, emoji: '🌟', reward: '150 puan' },
    { id: 3, title: 'Zengin Koleksiyoncu', current: 15000, target: 20000, emoji: '💰', reward: 'Özel Rozet' }
  ]

  // 🏅 Son Kazanılan Rozetler
  const recentBadges = [
    { id: 1, name: 'DRACARYS', emoji: '🐉', time: '2 saat önce' },
    { id: 2, name: 'Usta Yorumcu', emoji: '👑', time: 'dün' },
    { id: 3, name: 'Hızlı Atıcı', emoji: '🔥', time: '3 gün önce' }
  ]

  // 👥 Topluluk Aktivitesi
  const communityActivity = {
    popularComments: [
      { text: 'Harika hizmet!', author: 'Ayşe K.', likes: 125 }
    ],
    todaysStar: { name: 'Mehmet Y.', points: 850 },
    trendingTags: ['#kahveseverler', '#teknoloji', '#saglıklıyaşam']
  }

  // 🤖 AI Önerileri
  const aiRecommendations = [
    { 
      id: 1, 
      icon: '🏆', 
      text: 'Yakında "Sosyal Kelebek" rozetini kazanabilirsin! 3 yorum daha yap.',
      action: 'Yorum Yap',
      link: '/customer/scanner'
    },
    { 
      id: 2, 
      icon: '🎯', 
      text: 'Bu hafta 720 puan kazandın, harika! Hedefe %92 yakınsın.',
      action: 'Hedefleri Gör',
      link: '/customer/goals'
    },
    { 
      id: 3, 
      icon: '🌳', 
      text: 'Fidan bağışı yaparak 100 bonus puan kazanabilirsin!',
      action: 'Bağış Yap',
      link: '/customer/donations'
    }
  ]

  // ⏰ Saat & Tarih Fonksiyonları
  const formatTime = () => {
    return currentTime.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
  }
  
  const formatDate = () => {
    return currentTime.toLocaleDateString('tr-TR', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  // 🔔 Canlı Bildirim Ticker Verileri - useMemo ile optimize edilmiş
  const liveNotifications = useMemo(() => [
    { id: 1, text: 'Ali "Kahve Uzmanı" rozetini kazandı!', icon: '🔥', color: 'text-orange-500' },
    { id: 2, text: 'Ayşe 500 puan bağışladı!', icon: '💰', color: 'text-yellow-500' },
    { id: 3, text: 'Mehmet #1 sıraya yükseldi!', icon: '🏆', color: 'text-purple-500' },
    { id: 4, text: 'Zeynep "DRACARYS" rozetini açtı!', icon: '🐉', color: 'text-red-500' },
    { id: 5, text: '100+ kullanıcı şu an aktif!', icon: '👥', color: 'text-blue-500' }
  ], [])
  
  // Mevcut bildirimi memoize et - performans optimizasyonu
  const currentNotification = useMemo(() => {
    return liveNotifications[tickerIndex] || liveNotifications[0]
  }, [tickerIndex, liveNotifications])

  // 🗓️ Event Calendar Verileri
  const upcomingEvents = [
    { 
      id: 1, 
      date: '29 Ekim', 
      title: 'Cumhuriyet Bayramı', 
      description: '2x puan bonusu!',
      icon: '🇹🇷',
      color: 'from-red-500 to-white'
    },
    { 
      id: 2, 
      date: '31 Ekim', 
      title: 'Halloween Özel', 
      description: 'Özel rozetler!',
      icon: '🎃',
      color: 'from-orange-500 to-purple-500'
    },
    { 
      id: 3, 
      date: '5 Kasım', 
      title: 'Mega Çekiliş', 
      description: 'iPhone 15 Pro!',
      icon: '🎁',
      color: 'from-blue-500 to-cyan-500'
    }
  ]

  // 🎖️ Seviye Sistemi Verileri
  const levelSystem = {
    currentLevel: 15,
    currentXP: 8450,
    requiredXP: 10000,
    nextLevel: 16,
    benefits: [
      { text: 'Özel "Legend" rozeti', icon: '✨' },
      { text: '500 bonus puan', icon: '💰' },
      { text: 'VIP lounge erişimi', icon: '🎁' }
    ]
  }

  // 📊 Kategori Radar Chart Verileri
  const categoryStats = [
    { category: 'Kahve', score: 85, max: 100, color: '#8B4513' },
    { category: 'Yemek', score: 72, max: 100, color: '#FF6347' },
    { category: 'Alışveriş', score: 64, max: 100, color: '#4169E1' },
    { category: 'Eğlence', score: 58, max: 100, color: '#FFD700' },
    { category: 'Sağlık', score: 45, max: 100, color: '#32CD32' }
  ]

  // 🎵 Spotify-Style Playlist Verileri
  const achievements = [
    { 
      id: 1, 
      title: 'Ateşli Yorumcu', 
      description: '50 yorum yap',
      progress: 45,
      total: 50,
      icon: '🔥',
      color: 'from-orange-500 to-red-500',
      points: 500
    },
    { 
      id: 2, 
      title: 'Kahve Uzmanı', 
      description: '100 kahve puanı',
      progress: 87,
      total: 100,
      icon: '☕',
      color: 'from-amber-700 to-yellow-600',
      points: 300
    },
    { 
      id: 3, 
      title: 'Sosyal Kelebek', 
      description: '30 beğeni al',
      progress: 22,
      total: 30,
      icon: '🦋',
      color: 'from-purple-500 to-pink-500',
      points: 400
    },
    { 
      id: 4, 
      title: 'Eko Savaşçı', 
      description: '10 fidan bağışla',
      progress: 7,
      total: 10,
      icon: '🌳',
      color: 'from-green-500 to-emerald-600',
      points: 600
    }
  ]

  // Achievements data removed - using badge system instead

  const quickActions = [
    {
      title: 'Generate QR',
      description: 'Create feedback QR codes',
      icon: QrCode,
      action: 'Generate QR',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'New Feedback',
      description: 'Submit new feedback',
      icon: MessageSquare,
      action: 'New Feedback',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'View Reports',
      description: 'Analytics & insights',
      icon: BarChart3,
      action: 'View Reports',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Settings',
      description: 'Account preferences',
      icon: Settings,
      action: 'Settings',
      gradient: 'from-orange-500 to-red-500'
    }
  ]

  // Export data
  const exportData = {
    headers: ['Metric', 'Value', 'Description'],
    rows: [
      ['Total Feedback', '47', 'Total number of feedback submitted'],
      ['Response Rate', '89%', 'Percentage of responses received'],
      ['Average Rating', '4.2', 'Average rating given'],
      ['Active QR Codes', '12', 'Number of active QR codes'],
      ['Badge Count', userBadges.length.toString(), 'Total badges earned'],
      ['Total Points', (userStats?.totalPoints || totalPoints).toString(), 'Total points accumulated']
    ],
    filename: 'customer-dashboard-stats'
  }

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'Generate QR':
        emojiConfetti(['📱', '🔍', '✨'])
        navigate('/customer/scanner')
        showToast({
          type: 'info',
          title: 'QR Tarayıcı',
          message: 'QR kod tarayıcısına yönlendiriliyorsunuz'
        })
        break
      case 'New Feedback':
        starConfetti()
        navigate('/customer/feedback')
        showToast({
          type: 'success',
          title: 'Geri Bildirim',
          message: 'Geri bildirim sayfasına yönlendiriliyorsunuz'
        })
        break
      case 'View Reports':
        fireConfetti({ colors: ['#4ECDC4', '#45B7D1', '#96CEB4'] })
        navigate('/customer/analytics')
        showToast({
          type: 'info',
          title: 'Analitikler',
          message: 'Analitik sayfasına yönlendiriliyorsunuz'
        })
        break
      case 'Settings':
        emojiConfetti(['⚙️', '🔧', '🛠️'])
        navigate('/customer/settings')
        showToast({
          type: 'info',
          title: 'Ayarlar',
          message: 'Ayarlar sayfasına yönlendiriliyorsunuz'
        })
        break
      default:
        showToast({
          type: 'warning',
          title: 'Bilinmeyen İşlem',
          message: 'Bu işlem henüz desteklenmiyor'
        })
    }
  }

  return (
    <div className="flex h-screen bg-qratex-dark text-white relative overflow-hidden">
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
      <Sidebar userType="customer" />
      
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <Header 
          title="Dashboard" 
          subtitle="Welcome back to QRATEX Customer Portal"
          userType="customer" 
        />
        
        {/* PWA Components */}
        <PWAInstallButton variant="banner" />
        
        <main className="flex-1 overflow-y-auto p-6 relative">
          <div className="max-w-7xl mx-auto space-y-6 relative z-10">
            {/* 🎯 Kişiselleştirilmiş Karşılama Kartı */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="relative overflow-hidden bg-gradient-to-br from-qratex-purple/25 via-qratex-magenta/20 to-qratex-cyan/15 dark:from-qratex-purple/15 dark:via-qratex-magenta/10 dark:to-qratex-cyan/10 border border-qratex-purple/30 dark:border-qratex-purple/20 backdrop-blur-2xl shadow-[0_25px_80px_rgba(122,59,255,0.3)]">
                <div className="absolute inset-0 bg-gradient-to-br from-qratex-purple/10 via-qratex-magenta/10 to-qratex-cyan/10 opacity-50" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(122,59,255,0.2),transparent_70%)]" />
                <CardBody className="p-6 relative z-10">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    {/* Sol Taraf - Profil ve Selamlama */}
                    <div className="flex items-center space-x-4">
                      <motion.div 
                        className="relative w-20 h-20 cursor-pointer flex-shrink-0"
                        whileHover={{ scale: 1.1, rotate: 10 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => {
                          triggerSecretBadge()
                          fireworksConfetti()
                        }}
                      >
                        <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                          {profile.avatar.startsWith('/images/') ? (
                            <img 
                              src={profile.avatar} 
                              alt={profile.displayName}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.currentTarget.src = '/images/avatar/AVATAR KADIN 10.svg'
                              }}
                            />
                          ) : profile.avatar ? (
                            <div className="text-4xl">{profile.avatar}</div>
                          ) : (
                            <img 
                              src="/images/avatar/AVATAR KADIN 10.svg"
                              alt="Profile"
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                      </motion.div>
                      
                      <div className="text-white">
                        <motion.h2 
                          className="text-2xl md:text-3xl font-bold mb-1 drop-shadow-md text-white flex items-baseline flex-wrap"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5, duration: 1.5 }}
                        >
                          <span>{greeting.text},&nbsp;</span>
                          <ShinyText className="inline-block">
                            {profile.displayName}
                          </ShinyText>
                          <span>!&nbsp;{greeting.emoji}</span>
                        </motion.h2>
                        <motion.p 
                          className="text-sm md:text-base text-white/90 font-medium mb-2"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 1.2, duration: 2.0 }}
                        >
                          <TypingText 
                            key={quoteKey}
                            text={currentQuote}
                            speed={60}
                            showCursor={true}
                            cursorClassName="text-qratex-cyan"
                            loop={false}
                          />
                        </motion.p>
                        <div className="flex flex-wrap items-center gap-3 mt-2">
                          <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                            <Crown className="w-4 h-4" />
                            <span className="text-sm font-semibold">Gold Member</span>
                          </div>
                          <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                            <Flame className="w-4 h-4" />
                            <span className="text-sm font-semibold">{currentStreak} gün streak! 🔥</span>
                          </div>
                          <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                            <Trophy className="w-4 h-4" />
                            <span className="text-sm font-semibold">#{leaderboardRank} Sırada</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Sağ Taraf - Puan ve Aksiyon */}
                    <div className="text-white text-right">
                      <p className="text-sm opacity-90 mb-1">Toplam Puanın</p>
                      <motion.p 
                        className="text-4xl md:text-5xl font-bold drop-shadow-lg mb-3"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {animatedPoints.toLocaleString()}
                      </motion.p>
                      <div className="flex gap-2 justify-end">
                        <GradientButton
                          variant="primary"
                          size="md"
                          onClick={() => handleQuickAction('New Feedback')}
                        >
                          <span>Yeni Yorum</span>
                          <Plus className="w-4 h-4" />
                        </GradientButton>
                        <Button
                          size="md"
                          variant="bordered"
                          className="border-2 border-white/30 text-white font-semibold hover:bg-white/10 backdrop-blur-sm"
                          endContent={<ArrowUpRight className="w-4 h-4" />}
                          onClick={() => navigate('/customer/stats-dashboard')}
                        >
                          Detaylar
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>


            {/* ⏰ Saat, 🎁 Hediye, 🎖️ Seviye, 🗓️ Event - 4 Mini Widget */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Gerçek Zamanlı Saat */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="relative bg-gradient-to-br from-qratex-cyan/20 to-qratex-purple/20 dark:from-qratex-cyan/10 dark:to-qratex-purple/10 border border-qratex-cyan/30 dark:border-qratex-cyan/20 backdrop-blur-2xl h-full min-h-[240px] shadow-[0_8px_32px_rgba(31,183,255,0.3)] hover:shadow-[0_12px_48px_rgba(31,183,255,0.4)] transition-all duration-300 hover:scale-[1.02]">
                  <div className="absolute inset-0 bg-gradient-to-br from-qratex-cyan/10 to-qratex-purple/10" />
                  <CardBody className="p-4 text-white flex flex-col justify-center relative z-10">
                    <div className="text-center">
                      <Clock className="w-6 h-6 mx-auto mb-2 opacity-80" />
                      <motion.div
                        key={formatTime()}
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        className="text-3xl font-bold mb-2 font-mono"
                      >
                        {formatTime()}
                      </motion.div>
                      <p className="text-xs opacity-90 mb-2">{formatDate()}</p>
                      <div className="flex items-center justify-center gap-2 text-xs opacity-75">
                        <CloudSun className="w-4 h-4" />
                        <span>22°C Güneşli</span>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Hediye Kutusu */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 }}
              >
                <Card className="relative bg-gradient-to-br from-qratex-magenta/20 to-qratex-cyan/20 dark:from-qratex-magenta/10 dark:to-qratex-cyan/10 border border-qratex-magenta/30 dark:border-qratex-magenta/20 backdrop-blur-2xl cursor-pointer h-full min-h-[240px] shadow-[0_8px_32px_rgba(200,64,255,0.3)] hover:shadow-[0_12px_48px_rgba(200,64,255,0.4)] transition-all duration-300 hover:scale-[1.02]"
                  onClick={() => {
                    setShowGiftBox(true)
                    setTimeout(() => {
                      setGiftOpened(true)
                      emojiConfetti(['🎁', '✨', '💝', '🎉'])
                      showToast({
                        type: 'success',
                        title: 'Hediye Kazandın!',
                        message: '+250 bonus puan kazandın! 🎉'
                      })
                      setTimeout(() => {
                        setShowGiftBox(false)
                        setGiftOpened(false)
                      }, 3000)
                    }, 1000)
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-qratex-magenta/10 to-qratex-cyan/10" />
                  <CardBody className="p-4 text-white text-center flex flex-col justify-center relative z-10">
                    <motion.div
                      animate={showGiftBox ? { 
                        rotateY: giftOpened ? 360 : 0,
                        scale: giftOpened ? 1.2 : 1 
                      } : {}}
                      transition={{ duration: 1 }}
                      className="text-5xl mb-3"
                    >
                      {giftOpened ? '✨' : '🎁'}
                    </motion.div>
                    <p className="font-bold mb-2 text-lg">
                      {giftOpened ? 'Tebrikler!' : 'Günlük Hediye'}
                    </p>
                    <p className="text-sm opacity-90 mb-2">
                      {giftOpened ? '+250 puan!' : 'Kutuyu Aç!'}
                    </p>
                    {!giftOpened && (
                      <p className="text-xs mt-2 opacity-75 text-amber-300">⏰ Yeni hediye: 6 saat</p>
                    )}
                  </CardBody>
                </Card>
              </motion.div>

              {/* Seviye Sistemi */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="relative bg-gradient-to-br from-qratex-purple/20 to-qratex-magenta/20 dark:from-qratex-purple/10 dark:to-qratex-magenta/10 border border-qratex-purple/30 dark:border-qratex-purple/20 backdrop-blur-2xl h-full min-h-[240px] shadow-[0_8px_32px_rgba(122,59,255,0.3)] hover:shadow-[0_12px_48px_rgba(122,59,255,0.4)] transition-all duration-300 hover:scale-[1.02]">
                  <div className="absolute inset-0 bg-gradient-to-br from-qratex-purple/10 to-qratex-magenta/10" />
                  <CardBody className="p-4 text-white flex flex-col justify-center relative z-10">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <Trophy className="w-5 h-5" />
                        <span className="font-bold text-lg">
                          Level {levelSystem.currentLevel}
                        </span>
                      </div>
                      
                      <div className="relative w-20 h-20 mx-auto mb-2">
                        <svg className="w-20 h-20 transform -rotate-90">
                          <circle
                            cx="40"
                            cy="40"
                            r="36"
                            stroke="rgba(255,255,255,0.2)"
                            strokeWidth="6"
                            fill="none"
                          />
                          <circle
                            cx="40"
                            cy="40"
                            r="36"
                            stroke="white"
                            strokeWidth="6"
                            fill="none"
                            strokeDasharray={`${2 * Math.PI * 36}`}
                            strokeDashoffset={`${2 * Math.PI * 36 * (1 - levelSystem.currentXP / levelSystem.requiredXP)}`}
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-sm font-bold">
                            {Math.floor((levelSystem.currentXP / levelSystem.requiredXP) * 100)}%
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-xs opacity-90">
                        {levelSystem.currentXP.toLocaleString()} / {levelSystem.requiredXP.toLocaleString()} XP
                      </p>
                      <p className="text-xs mt-1 opacity-75">
                        ⏫ {(levelSystem.requiredXP - levelSystem.currentXP).toLocaleString()} XP kaldı
                      </p>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Event Calendar */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 }}
              >
                <Card className="relative bg-gradient-to-br from-qratex-cyan/20 to-qratex-magenta/20 dark:from-qratex-cyan/10 dark:to-qratex-magenta/10 border border-qratex-cyan/30 dark:border-qratex-cyan/20 backdrop-blur-2xl h-full min-h-[240px] shadow-[0_8px_32px_rgba(31,183,255,0.3)] hover:shadow-[0_12px_48px_rgba(31,183,255,0.4)] transition-all duration-300 hover:scale-[1.02]">
                  <div className="absolute inset-0 bg-gradient-to-br from-qratex-cyan/10 to-qratex-magenta/10" />
                  <CardBody className="p-4 text-white flex flex-col justify-between relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                      <CalendarIcon className="w-5 h-5" />
                      <span className="font-bold text-sm">Yaklaşan</span>
                    </div>
                    
                    <div className="space-y-2">
                      {upcomingEvents.slice(0, 2).map((event) => (
                        <div key={event.id} className="flex items-start gap-2 text-xs">
                          <span className="text-xl flex-shrink-0">{event.icon}</span>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold">{event.date}</p>
                            <p className="opacity-90 truncate">{event.title}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <Button
                      size="sm"
                      variant="light"
                      className="w-full mt-3 text-white"
                      onClick={() => navigate('/customer/events')}
                    >
                      Tümü →
                    </Button>
                  </CardBody>
                </Card>
              </motion.div>
            </div>




            {/* 🎁 Günün Fırsatları, 🗺️ Yakındaki İşletmeler */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Günün Fırsatları */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Card className="relative h-full bg-gradient-to-br from-qratex-cyan/15 to-qratex-purple/15 dark:from-qratex-cyan/10 dark:to-qratex-purple/10 border border-qratex-cyan/30 dark:border-qratex-cyan/20 backdrop-blur-2xl shadow-[0_8px_32px_rgba(31,183,255,0.3)] hover:shadow-[0_12px_48px_rgba(31,183,255,0.4)] transition-all duration-300 hover:scale-[1.02]">
                  <div className="absolute inset-0 bg-gradient-to-br from-qratex-cyan/10 to-qratex-purple/10" />
                  <CardBody className="p-4 relative z-10">
                    <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                      ⏰ Günün Fırsatları
                    </h3>
                    <div className="space-y-3">
                      {dailyDeals.map((deal, idx) => (
                        <div key={deal.id} className="bg-white/5 border border-white/10 rounded-lg p-3 text-white hover:bg-white/10 transition-colors">
                          <div className="flex items-start gap-2">
                            <deal.icon className="w-5 h-5 flex-shrink-0 mt-0.5 text-purple-400" />
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-sm">{deal.title}</p>
                              <p className="text-xs opacity-90">{deal.description}</p>
                              <p className="text-xs mt-1 opacity-75">⏳ {deal.timeLeft}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Yakındaki İşletmeler */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
              >
                <Card className="relative h-full bg-gradient-to-br from-qratex-magenta/15 to-qratex-cyan/15 dark:from-qratex-magenta/10 dark:to-qratex-cyan/10 border border-qratex-magenta/30 dark:border-qratex-magenta/20 backdrop-blur-2xl shadow-[0_8px_32px_rgba(200,64,255,0.3)] hover:shadow-[0_12px_48px_rgba(200,64,255,0.4)] transition-all duration-300 hover:scale-[1.02]">
                  <div className="absolute inset-0 bg-gradient-to-br from-qratex-magenta/10 to-qratex-cyan/10" />
                  <CardBody className="p-4 relative z-10">
                    <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                      📍 Yakındaki İşletmeler
                    </h3>
                    <div className="space-y-2">
                      {nearbyBusinesses.map((business) => (
                        <div key={business.id} className="flex items-center justify-between p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer border border-white/10">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">{business.icon}</span>
                            <div>
                              <p className="text-sm font-semibold text-white">{business.name}</p>
                              <p className="text-xs text-white/60">{business.distance}</p>
                            </div>
                          </div>
                          <Chip size="sm" className="bg-purple-500/30 border border-purple-400/50 text-purple-200 font-semibold">
                            +{business.points}
                          </Chip>
                        </div>
                      ))}
                    </div>
                    <Button
                      size="sm"
                      variant="bordered"
                      className="w-full mt-3 border-white/20 text-white hover:bg-white/10 backdrop-blur-sm"
                      endContent={<MapPin className="w-3 h-3" />}
                      onClick={() => navigate('/customer/map-explorer')}
                    >
                      Haritayı Aç
                    </Button>
                  </CardBody>
                </Card>
              </motion.div>

            </div>

            {/* Main Content Grid - Düzenlenmiş */}
            <div className="grid lg:grid-cols-1 gap-6">
              {/* Feedback History - Tam Genişlik */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card className="h-full bg-gradient-to-br from-qratex-purple/15 to-qratex-magenta/15 dark:from-qratex-purple/10 dark:to-qratex-magenta/10 border border-qratex-purple/30 dark:border-qratex-purple/20 backdrop-blur-2xl shadow-[0_8px_32px_rgba(122,59,255,0.3)] hover:shadow-[0_12px_48px_rgba(122,59,255,0.4)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-qratex-purple/10 to-qratex-magenta/10" />
                  <CardBody className="p-6 relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                          <MessageCircle className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">
                            Feedback History
                          </h3>
                          <p className="text-sm text-white/70">
                            Your recent submissions
                          </p>
                        </div>
                      </div>
                      <Button size="sm" variant="light" className="text-purple-300">
                        View All
                      </Button>
                    </div>

                    <div className="space-y-4">
                      {feedbackHistory.map((feedback, index) => (
                        <motion.div
                          key={feedback.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="p-4 rounded-lg border border-white/10 hover:bg-white/5 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-medium text-white text-sm">
                              {feedback.title}
                            </h4>
                            <div className="flex items-center space-x-1">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`w-3 h-3 ${
                                    i < feedback.rating ? 'text-purple-400 fill-current' : 'text-gray-500'
                                  }`} 
                                />
                              ))}
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <Chip 
                                size="sm" 
                                className="bg-purple-500/20 border border-purple-400/50 text-purple-200"
                              >
                                {feedback.category}
                              </Chip>
                              <Chip 
                                size="sm" 
                                className={
                                  feedback.status === 'reviewed' ? 'bg-purple-500/20 border border-purple-400/50 text-purple-200' :
                                  feedback.status === 'resolved' ? 'bg-pink-500/20 border border-pink-400/50 text-pink-200' :
                                  'bg-purple-500/20 border border-purple-400/50 text-purple-200'
                                }
                              >
                                {feedback.status}
                              </Chip>
                              <Chip 
                                size="sm" 
                                className={
                                  feedback.impact === 'high' ? 'bg-pink-500/20 border border-pink-400/50 text-pink-200' :
                                  'bg-gray-500/20 border border-gray-400/50 text-gray-300'
                                }
                              >
                                {feedback.impact} impact
                              </Chip>
                            </div>
                            <span className="text-xs text-white/60">
                              {feedback.date}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
                      </div>
                      




            {/* 🎰 Günlük Ödül Çarkı & 📊 Kategori Analizi - Yan Yana */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 🎰 Günlük Ödül Çarkı */}
              {widgetSettings.dailyRewards && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.5 }}
                >
                  <DailyRewardsWheel />
                </motion.div>
              )}

              {/* 📊 Kategori Analizi - Küçük Widget */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 }}
              >
                <Card className="relative overflow-hidden h-full min-h-[500px] bg-black/40 border border-white/10 backdrop-blur-2xl shadow-[0_8px_32px_rgba(139,92,246,0.2)] hover:shadow-[0_12px_48px_rgba(139,92,246,0.3)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10" />
                  <CardBody className="p-4 relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <TrendingUpIcon className="w-5 h-5 text-purple-400" />
                        <h3 className="text-base font-bold text-white">📊 Kategori Analizi</h3>
                      </div>
                    </div>

                    {/* Radar Chart SVG */}
                    <div className="relative w-full h-80 flex items-center justify-center mb-4">
                      <svg width="100%" height="100%" viewBox="0 0 280 280" className="overflow-visible max-w-md mx-auto">
                        {/* Grid circles */}
                        {[1, 0.75, 0.5, 0.25].map((scale, i) => (
                          <circle
                            key={i}
                            cx="140"
                            cy="140"
                            r={100 * scale}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                            className="text-gray-300 dark:text-gray-600"
                            opacity="0.3"
                          />
                        ))}
                        
                        {/* Grid lines */}
                        {categoryStats.map((cat, i) => {
                          const angle = (i * 72 - 90) * (Math.PI / 180)
                          const x = 140 + Math.cos(angle) * 100
                          const y = 140 + Math.sin(angle) * 100
                          return (
                            <line
                              key={i}
                              x1="140"
                              y1="140"
                              x2={x}
                              y2={y}
                              stroke="currentColor"
                              strokeWidth="1"
                              className="text-gray-300 dark:text-gray-600"
                              opacity="0.3"
                            />
                          )
                        })}
                        
                        {/* Data polygon */}
                        <motion.polygon
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 0.6, scale: 1 }}
                          transition={{ duration: 0.8, delay: 1.2 }}
                          points={categoryStats.map((cat, i) => {
                            const angle = (i * 72 - 90) * (Math.PI / 180)
                            const distance = (cat.score / cat.max) * 100
                            const x = 140 + Math.cos(angle) * distance
                            const y = 140 + Math.sin(angle) * distance
                            return `${x},${y}`
                          }).join(' ')}
                          fill="url(#radarGradient)"
                          stroke="#a855f7"
                          strokeWidth="2"
                        />
                        
                        {/* Data points */}
                        {categoryStats.map((cat, i) => {
                          const angle = (i * 72 - 90) * (Math.PI / 180)
                          const distance = (cat.score / cat.max) * 100
                          const x = 140 + Math.cos(angle) * distance
                          const y = 140 + Math.sin(angle) * distance
                          return (
                            <motion.circle
                              key={i}
                              initial={{ opacity: 0, scale: 0 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.3, delay: 1.2 + i * 0.1 }}
                              cx={x}
                              cy={y}
                              r="5"
                              fill={cat.color}
                              stroke="white"
                              strokeWidth="2"
                            />
                          )
                        })}
                        
                        {/* Category labels */}
                        {categoryStats.map((cat, i) => {
                          const angle = (i * 72 - 90) * (Math.PI / 180)
                          const x = 140 + Math.cos(angle) * 120
                          const y = 140 + Math.sin(angle) * 120
                          return (
                            <text
                              key={i}
                              x={x}
                              y={y}
                              textAnchor="middle"
                              dominantBaseline="middle"
                              className="text-sm font-semibold fill-current"
                              style={{ fill: cat.color }}
                            >
                              {cat.category}
                            </text>
                          )
                        })}
                        
                        {/* Gradient definition */}
                        <defs>
                          <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.6" />
                            <stop offset="100%" stopColor="#ec4899" stopOpacity="0.3" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>

                    {/* Legend */}
                    <div className="grid grid-cols-2 gap-2">
                      {categoryStats.map((cat) => (
                        <div key={cat.category} className="flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: cat.color }}
                          />
                          <span className="text-xs font-medium text-white/80">
                            {cat.category}: {cat.score}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            </div>

          </div>
        </main>
      </div>

      {/* Badge Unlock Animation */}
      <BadgeUnlockAnimation
        badge={selectedBadge}
        isVisible={showUnlockAnimation}
        onClose={() => {
          setShowUnlockAnimation(false)
          setSelectedBadge(null)
        }}
      />

      {/* Widget Customization Modal */}
      <WidgetCustomization
        isOpen={showWidgetCustomization}
        onClose={() => setShowWidgetCustomization(false)}
        widgets={widgets}
        onToggleWidget={handleToggleWidget}
      />

      {/* 🎁 Sürpriz Kutu Bildirimi */}
      {hasSurpriseBox && (
        <SurpriseBoxNotification
          isOpen={showSurpriseBox}
          onClose={handleSurpriseBoxClose}
          box={surpriseBoxData}
        />
      )}

      {/* Floating Widget Customization Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <Button
          isIconOnly
          size="lg"
          className="w-14 h-14 bg-gradient-to-r from-qratex-cyan via-qratex-purple to-qratex-magenta text-white shadow-2xl"
          onClick={() => setShowWidgetCustomization(true)}
        >
          <Settings className="w-6 h-6" />
        </Button>
      </motion.div>
    </div>
  )
}

export default CustomerDashboard

// Global NeoCharity Engine Styles
const neoStyles = `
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
`
