import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Card, CardBody, Button, Progress, Chip, Avatar, Tooltip, Tabs, Tab, Select, SelectItem } from '@nextui-org/react'
import { 
  MessageSquare, 
  Users, 
  Star, 
  TrendingUp, 
  Brain, 
  BarChart3, 
  QrCode, 
  MessageCircle, 
  UserCheck, 
  Settings,
  Plus,
  ExternalLink,
  AlertTriangle,
  CheckCircle,
  Clock,
  Award,
  Target,
  Zap,
  Sparkles,
  Crown,
  Edit,
  Camera,
  Mail,
  Phone,
  MapPin,
  Calendar,
  TrendingDown,
  Package,
  ShoppingBag,
  Trophy,
  Download,
  Filter,
  RefreshCw,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Meh,
  Activity,
  DollarSign,
  Percent,
  ArrowUpRight,
  ArrowDownRight,
  Smile,
  Frown,
  HeartHandshake,
  UserPlus,
  UserMinus,
  BarChart2,
  PieChart,
  LineChart,
  FileText,
  Globe,
  Bell
} from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import StatCard from '../../components/ui/StatCard'
import GradientCard from '../../components/ui/GradientCard'
import { useDealerProfile } from '../../contexts/DealerProfileContext'

function DealerDashboard() {
  const navigate = useNavigate()
  const { profile } = useDealerProfile()
  const [selectedPeriod, setSelectedPeriod] = useState('week')
  const [isRealTime, setIsRealTime] = useState(true)
  const [chartType, setChartType] = useState('bar')

  // Gerçek zamanlı veri simülasyonu
  const [liveStats, setLiveStats] = useState({
    totalFeedback: profile.stats.totalFeedback,
    activeUsers: profile.stats.activeUsers,
    todayFeedback: 47,
    onlineUsers: 23
  })

  useEffect(() => {
    if (!isRealTime) return
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        ...prev,
        todayFeedback: Math.max(0, prev.todayFeedback + Math.floor(Math.random() * 3 - 1)),
        onlineUsers: Math.max(0, prev.onlineUsers + Math.floor(Math.random() * 5 - 2))
      }))
    }, 3000)
    return () => clearInterval(interval)
  }, [isRealTime])
  
  const stats = [
    {
      title: 'Toplam Geri Bildirim',
      value: liveStats.totalFeedback.toLocaleString('tr-TR'),
      change: '+12%',
      changeType: 'positive' as const,
      icon: MessageSquare,
      gradient: 'primary' as const,
      description: 'Son 30 günde'
    },
    {
      title: 'Aktif Kullanıcılar',
      value: liveStats.activeUsers.toLocaleString('tr-TR'),
      change: '+8%',
      changeType: 'positive' as const,
      icon: Users,
      gradient: 'secondary' as const,
      description: 'Bu ay'
    },
    {
      title: 'Memnuniyet Skoru',
      value: profile.stats.satisfactionScore.toFixed(1),
      change: 'Mükemmel',
      changeType: 'positive' as const,
      icon: Star,
      gradient: 'success' as const,
      description: '5 üzerinden'
    },
    {
      title: 'Yanıt Oranı',
      value: `%${profile.stats.responseRate}`,
      change: '+15%',
      changeType: 'positive' as const,
      icon: TrendingUp,
      gradient: 'tertiary' as const,
      description: 'Ortalama yanıt süresi'
    }
  ]

  // Gelişmiş istatistikler
  const advancedStats = [
    {
      title: 'Bugünkü Geri Bildirim',
      value: liveStats.todayFeedback,
      icon: MessageCircle,
      color: 'from-blue-500 to-cyan-500',
      change: '+5',
      changePercent: '+12%'
    },
    {
      title: 'Çevrimiçi Kullanıcı',
      value: liveStats.onlineUsers,
      icon: Activity,
      color: 'from-green-500 to-emerald-500',
      change: '+3',
      changePercent: '+8%'
    },
    {
      title: 'Yeni Kayıtlar',
      value: 156,
      icon: UserPlus,
      color: 'from-purple-500 to-pink-500',
      change: '+12',
      changePercent: '+18%'
    },
    {
      title: 'Dönüşüm Oranı',
      value: '%78',
      icon: Percent,
      color: 'from-orange-500 to-red-500',
      change: '+5%',
      changePercent: '+15%'
    }
  ]

  // Sentiment Analysis - Gelişmiş
  const sentimentData = {
    positive: {
      count: 1847,
      percentage: 68,
      change: '+5%',
      keywords: ['Mükemmel', 'Harika', 'Çok iyi', 'Teşekkürler', 'Süper']
    },
    neutral: {
      count: 598,
      percentage: 22,
      change: '-2%',
      keywords: ['Normal', 'İdare eder', 'Orta', 'Fena değil']
    },
    negative: {
      count: 271,
      percentage: 10,
      change: '-3%',
      keywords: ['Kötü', 'Berbat', 'Sorun var', 'Memnun değilim']
    }
  }

  // Kategori bazlı analiz
  const categoryAnalysis = [
    { 
      category: 'Ürün Kalitesi', 
      score: 4.8, 
      trend: 'up',
      feedbackCount: 453,
      color: 'text-green-500'
    },
    { 
      category: 'Müşteri Hizmetleri', 
      score: 4.6, 
      trend: 'up',
      feedbackCount: 389,
      color: 'text-blue-500'
    },
    { 
      category: 'Teslimat Hızı', 
      score: 4.2, 
      trend: 'down',
      feedbackCount: 312,
      color: 'text-orange-500'
    },
    { 
      category: 'Fiyat/Performans', 
      score: 4.5, 
      trend: 'up',
      feedbackCount: 278,
      color: 'text-purple-500'
    },
    { 
      category: 'Uygulama Deneyimi', 
      score: 4.9, 
      trend: 'up',
      feedbackCount: 567,
      color: 'text-pink-500'
    }
  ]

  const aiInsights = [
    {
      type: 'critical',
      title: 'Acil Dikkat Gereken',
      description: 'Teslimat süreleri ile ilgili şikayetler %23 arttı. Lojistik ekibi ile görüşme önerilir.',
      icon: AlertTriangle,
      color: 'warning',
      action: 'Hemen İncele',
      priority: 'Yüksek'
    },
    {
      type: 'positive',
      title: 'Pozitif Trend',
      description: 'Müşteri hizmetleri memnuniyeti %15 arttı. Yeni eğitim programı başarılı!',
      icon: TrendingUp,
      color: 'success',
      action: 'Detayları Gör',
      priority: 'Bilgi'
    },
    {
      type: 'recommendation',
      title: 'AI Önerisi',
      description: 'Mobil optimizasyon performans sorunlarını çözmek için öncelik verilmeli.',
      icon: Brain,
      color: 'primary',
      action: 'Analiz Et',
      priority: 'Orta'
    },
    {
      type: 'opportunity',
      title: 'Fırsat',
      description: 'Akşam saatlerinde yorum sayısı artıyor. Kampanya başlatılabilir.',
      icon: Zap,
      color: 'info',
      action: 'Kampanya Oluştur',
      priority: 'Orta'
    }
  ]

  const recentActivity = [
    {
      id: 1,
      type: 'Ürün İncelemesi',
      user: 'Ayşe Yılmaz',
      time: '2 dakika önce',
      points: '+50 puan',
      status: 'completed',
      icon: MessageSquare,
      avatar: '/images/avatar/AVATAR KADIN 2.svg',
      sentiment: 'positive',
      comment: 'Ürün harika, çok memnun kaldım!'
    },
    {
      id: 2,
      type: 'Müşteri Deneyim Anketi',
      user: 'Mehmet Demir',
      time: '15 dakika önce',
      points: '+75 puan',
      status: 'completed',
      icon: UserCheck,
      avatar: '/images/avatar/AVATAR ERKEK 3.svg',
      sentiment: 'positive',
      comment: 'Hizmet çok hızlı, teşekkürler.'
    },
    {
      id: 3,
      type: 'Hizmet Değerlendirmesi',
      user: 'Zeynep Kaya',
      time: '45 dakika önce',
      points: '+25 puan',
      status: 'completed',
      icon: Star,
      avatar: '/images/avatar/AVATAR KADIN 1.svg',
      sentiment: 'neutral',
      comment: 'Normal, beklediğim gibi.'
    },
    {
      id: 4,
      type: 'Öneri/Şikayet',
      user: 'Ali Yıldız',
      time: '2 saat önce',
      points: '',
      status: 'pending',
      icon: AlertTriangle,
      avatar: '/images/avatar/AVATAR ERKEK 4.svg',
      sentiment: 'negative',
      comment: 'Teslimat geç geldi, sorun yaşadım.'
    },
    {
      id: 5,
      type: 'QR Kod Taraması',
      user: 'Fatma Öztürk',
      time: '3 saat önce',
      points: '+10 puan',
      status: 'completed',
      icon: QrCode,
      avatar: '/images/avatar/AVATAR KADIN 6.svg',
      sentiment: 'positive',
      comment: 'QR kod sistemi çok pratik!'
    }
  ]

  const quickActions = [
    {
      title: 'QR Kod Oluştur',
      description: 'Geri bildirim QR kodları',
      icon: QrCode,
      action: 'Oluştur',
      gradient: 'from-purple-500 to-pink-500',
      onClick: () => navigate('/dealer/qr-codes'),
      count: '24 aktif'
    },
    {
      title: 'Yorumlar',
      description: 'Analitik ve içgörüler',
      icon: MessageCircle,
      action: 'Raporları Gör',
      gradient: 'from-blue-500 to-cyan-500',
      onClick: () => navigate('/dealer/comments'),
      count: '847 yeni'
    },
    {
      title: 'Kullanıcı Yönetimi',
      description: 'Hesap ayarları',
      icon: Users,
      action: 'Yönet',
      gradient: 'from-green-500 to-emerald-500',
      onClick: () => navigate('/dealer/users'),
      count: '1,234 kullanıcı'
    },
    {
      title: 'AI Sohbet',
      description: 'Akıllı asistan',
      icon: Brain,
      action: 'Sohbet Başlat',
      gradient: 'from-orange-500 to-red-500',
      onClick: () => navigate('/dealer/ai-insights'),
      count: 'Yeni özellik'
    }
  ]

  // Top Customers
  const topCustomers = [
    { id: 1, name: 'Didar Mıhçı', avatar: '/images/avatar/AVATAR KADIN 1.svg', points: 2450, rank: 1, badge: '🏆' },
    { id: 2, name: 'Ahmet Yılmaz', avatar: '/images/avatar/AVATAR ERKEK 2.svg', points: 2100, rank: 2, badge: '🥈' },
    { id: 3, name: 'Ayşe Demir', avatar: '/images/avatar/AVATAR KADIN 3.svg', points: 1890, rank: 3, badge: '🥉' },
    { id: 4, name: 'Mehmet Kaya', avatar: '/images/avatar/AVATAR ERKEK 4.svg', points: 1650, rank: 4, badge: '⭐' },
    { id: 5, name: 'Zeynep Öz', avatar: '/images/avatar/AVATAR KADIN 6.svg', points: 1420, rank: 5, badge: '⭐' }
  ]

  // Gelişmiş performans verileri (30 günlük)
  const performanceData = [
    { day: 'Pzt', feedback: 32, satisfaction: 4.5, revenue: 12500, users: 89 },
    { day: 'Sal', feedback: 58, satisfaction: 4.7, revenue: 15200, users: 94 },
    { day: 'Çar', feedback: 41, satisfaction: 4.3, revenue: 11800, users: 76 },
    { day: 'Per', feedback: 67, satisfaction: 4.9, revenue: 18400, users: 102 },
    { day: 'Cum', feedback: 49, satisfaction: 4.6, revenue: 14300, users: 87 },
    { day: 'Cmt', feedback: 73, satisfaction: 5.0, revenue: 21500, users: 118 },
    { day: 'Paz', feedback: 62, satisfaction: 4.8, revenue: 16700, users: 95 }
  ]

  // Saatlik aktivite (bugün)
  const hourlyActivity = [
    { hour: '00-04', activity: 5 },
    { hour: '04-08', activity: 15 },
    { hour: '08-12', activity: 68 },
    { hour: '12-16', activity: 142 },
    { hour: '16-20', activity: 178 },
    { hour: '20-24', activity: 95 }
  ]

  // Aile Demografisi Analizi
  const familyDemographics = [
    { category: 'Bekar (18-30)', count: 345, percentage: 28, color: 'from-blue-500 to-cyan-500', icon: '👤' },
    { category: 'Genç Çift (25-35)', count: 289, percentage: 23, color: 'from-pink-500 to-rose-500', icon: '💑' },
    { category: 'Aile (30-45)', count: 423, percentage: 34, color: 'from-green-500 to-emerald-500', icon: '👨‍👩‍👧‍👦' },
    { category: 'Olgun Aile (45+)', count: 187, percentage: 15, color: 'from-purple-500 to-indigo-500', icon: '👪' }
  ]

  // Yaş Grupları
  const ageGroups = [
    { range: '18-24', count: 234, color: 'bg-blue-500' },
    { range: '25-34', count: 456, color: 'bg-cyan-500' },
    { range: '35-44', count: 389, color: 'bg-green-500' },
    { range: '45-54', count: 267, color: 'bg-yellow-500' },
    { range: '55+', count: 142, color: 'bg-purple-500' }
  ]

  // Gelir Dağılımı
  const incomeDistribution = [
    { range: '0-5K', percentage: 18, count: 223 },
    { range: '5-10K', percentage: 32, count: 396 },
    { range: '10-20K', percentage: 28, count: 347 },
    { range: '20-50K', percentage: 15, count: 186 },
    { range: '50K+', percentage: 7, count: 86 }
  ]

  // Şehir Bazlı Analiz
  const cityAnalysis = [
    { city: 'İstanbul', users: 487, feedback: 1245, satisfaction: 4.8, growth: '+12%' },
    { city: 'Ankara', users: 234, feedback: 623, satisfaction: 4.6, growth: '+8%' },
    { city: 'İzmir', users: 198, feedback: 534, satisfaction: 4.7, growth: '+15%' },
    { city: 'Antalya', users: 156, feedback: 412, satisfaction: 4.9, growth: '+22%' },
    { city: 'Bursa', users: 123, feedback: 334, satisfaction: 4.5, growth: '+5%' }
  ]

  // Cihaz Kullanım İstatistikleri
  const deviceStats = [
    { device: 'Mobil', percentage: 68, count: 841, icon: Phone },
    { device: 'Tablet', percentage: 18, count: 223, icon: Package },
    { device: 'Desktop', percentage: 14, count: 173, icon: Package }
  ]

  // Satış Performansı
  const salesPerformance = {
    today: { value: 12500, count: 47, avg: 266 },
    week: { value: 89300, count: 342, avg: 261 },
    month: { value: 342000, count: 1234, avg: 277 },
    growth: '+18%'
  }

  const maxFeedback = Math.max(...performanceData.map(d => d.feedback), 1)
  const maxActivity = Math.max(...hourlyActivity.map(d => d.activity), 1)

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return <Smile className="w-4 h-4 text-green-500" />
      case 'negative': return <Frown className="w-4 h-4 text-red-500" />
      default: return <Meh className="w-4 h-4 text-yellow-500" />
    }
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-50 border-green-200 dark:bg-green-900/20'
      case 'negative': return 'bg-red-50 border-red-200 dark:bg-red-900/20'
      default: return 'bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20'
    }
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <Sidebar userType="dealer" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="Yönetim Paneli" 
          subtitle="QR-tex Akıllı Geri Bildirim Platformuna Hoş Geldiniz"
          userType="dealer" 
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-[1920px] mx-auto space-y-6">
            {/* Enhanced Welcome Card with Profile Photo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <GradientCard gradient="primary" className="mb-6 overflow-hidden">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div className="flex items-center space-x-6">
                    {/* Enhanced Profile Photo */}
                    <motion.div
                      whileHover={{ scale: 1.05, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                      className="relative cursor-pointer group"
                      onClick={() => navigate('/dealer/settings')}
                    >
                      <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-2xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center transition-all duration-300 group-hover:border-purple-300 group-hover:shadow-purple-500/50">
                        {profile.avatar.startsWith('/images/') ? (
                          <img 
                            src={profile.avatar} 
                            alt={profile.displayName}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none'
                            }}
                          />
                        ) : (
                          <div className="text-5xl">{profile.avatar}</div>
                        )}
                      </div>
                      
                      {/* Online Status Badge */}
                      <div className="absolute bottom-0 right-0 w-8 h-8 bg-green-500 border-4 border-white rounded-full flex items-center justify-center shadow-lg">
                        <motion.div 
                          className="w-4 h-4 bg-white rounded-full"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </div>
                      
                      {/* Edit Icon */}
                      <motion.div 
                        className="absolute -top-1 -right-1 w-9 h-9 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center border-3 border-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                        whileHover={{ scale: 1.2, rotate: 180 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Edit className="w-4 h-4 text-white" />
                      </motion.div>

                      {/* Camera Icon on Hover */}
                      <motion.div
                        className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Camera className="w-10 h-10 text-white" />
                      </motion.div>
                    </motion.div>
                    
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                          Merhaba, {profile.displayName}! 👋
                        </h2>
                        {profile.subscription.plan === 'premium' && (
                          <motion.div
                            animate={{ 
                              rotate: [0, 15, -15, 0],
                              y: [0, -5, 0]
                            }}
                            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                          >
                            <Chip
                              className="bg-gradient-to-r from-yellow-400 to-orange-500"
                              startContent={<Crown className="w-4 h-4" />}
                              size="lg"
                            >
                              <span className="text-white font-bold">Premium Üye</span>
                            </Chip>
                          </motion.div>
                        )}
                      </div>
                      
                      <p className="text-lg text-gray-600 dark:text-gray-300 font-medium mb-1">
                        {profile.companyName}
                      </p>
                      
                      <p className="text-sm text-gray-500 dark:text-gray-400 italic mb-3">
                        {profile.bio}
                      </p>
                      
                      {/* Contact Info */}
                      <div className="flex items-center flex-wrap gap-4">
                        <div className="flex items-center space-x-2">
                          <Mail className="w-4 h-4 text-purple-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {profile.email}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Sparkles className="w-4 h-4 text-yellow-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                            {profile.subscription.plan.charAt(0).toUpperCase() + profile.subscription.plan.slice(1)} Plan
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Zap className="w-4 h-4 text-green-500" />
                          <span className="text-sm text-green-600 dark:text-green-400 font-medium">
                            {profile.subscription.status === 'active' ? 'Aktif' : 'Pasif'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-left md:text-right">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Toplam Geri Bildirim</p>
                    <motion.p 
                      className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      {liveStats.totalFeedback.toLocaleString('tr-TR')}
                    </motion.p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                      Bugün: <span className="font-bold text-purple-600">{liveStats.todayFeedback}</span> yeni geri bildirim
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Button
                        size="md"
                        className="bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-xl transition-shadow"
                        endContent={<QrCode className="w-4 h-4" />}
                        onClick={() => navigate('/dealer/qr-codes')}
                      >
                        QR Kod Oluştur
                      </Button>
                      <Button
                        size="md"
                        variant="bordered"
                        className="border-2 border-white text-white hover:bg-white/20"
                        startContent={<Download className="w-4 h-4" />}
                        onClick={() => {
                          const data = JSON.stringify({performanceData, sentimentData, categoryAnalysis}, null, 2)
                          const blob = new Blob([data], { type: 'application/json' })
                          const url = URL.createObjectURL(blob)
                          const a = document.createElement('a')
                          a.href = url
                          a.download = `bayi-dashboard-raporu-${new Date().toISOString().split('T')[0]}.json`
                          document.body.appendChild(a)
                          a.click()
                          document.body.removeChild(a)
                          URL.revokeObjectURL(url)
                        }}
                      >
                        Rapor İndir
                      </Button>
                    </div>
                  </div>
                </div>
              </GradientCard>
            </motion.div>

            {/* Period Selection & Real-time Toggle */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
            >
              <Tabs
                selectedKey={selectedPeriod}
                onSelectionChange={(key) => setSelectedPeriod(key as string)}
                size="lg"
                color="primary"
                variant="bordered"
              >
                <Tab key="today" title="Bugün" />
                <Tab key="week" title="Bu Hafta" />
                <Tab key="month" title="Bu Ay" />
                <Tab key="year" title="Bu Yıl" />
              </Tabs>

              <div className="flex items-center gap-4">
                <Button
                  size="sm"
                  variant={isRealTime ? "flat" : "bordered"}
                  color={isRealTime ? "success" : "default"}
                  startContent={isRealTime ? <Activity className="w-4 h-4 animate-pulse" /> : <Activity className="w-4 h-4" />}
                  onClick={() => setIsRealTime(!isRealTime)}
                >
                  {isRealTime ? 'Canlı Veri Aktif' : 'Canlı Veriyi Aç'}
                </Button>
                <Button
                  size="sm"
                  variant="bordered"
                  startContent={<RefreshCw className="w-4 h-4" />}
                  onClick={() => window.location.reload()}
                >
                  Yenile
                </Button>
                <Button
                  size="sm"
                  variant="bordered"
                  startContent={<Filter className="w-4 h-4" />}
                >
                  Filtrele
                </Button>
              </div>
            </motion.div>

            {/* Main Stats Grid - 4 cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="border-2 border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-700 transition-all shadow-lg hover:shadow-xl">
                    <CardBody className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-14 h-14 bg-gradient-to-br ${
                          stat.gradient === 'primary' ? 'from-purple-500 to-pink-500' :
                          stat.gradient === 'secondary' ? 'from-blue-500 to-cyan-500' :
                          stat.gradient === 'success' ? 'from-green-500 to-emerald-500' :
                          'from-orange-500 to-red-500'
                        } rounded-xl flex items-center justify-center shadow-lg`}>
                          <stat.icon className="w-7 h-7 text-white" />
                        </div>
                        <Chip 
                          size="sm" 
                          color={stat.changeType === 'positive' ? 'success' : 'danger'}
                          variant="flat"
                          startContent={stat.changeType === 'positive' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        >
                          {stat.change}
                        </Chip>
                      </div>
                      <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">{stat.title}</h3>
                      <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">{stat.description}</p>
                    </CardBody>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Advanced Stats - 4 mini cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {advancedStats.map((stat, index) => (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className={`bg-gradient-to-br ${stat.color} border-0`}>
                    <CardBody className="p-4">
                      <div className="flex items-center justify-between text-white">
                        <div>
                          <p className="text-xs opacity-90 mb-1">{stat.title}</p>
                          <motion.h3 
                            key={stat.value}
                            initial={{ scale: 1.2 }}
                            animate={{ scale: 1 }}
                            className="text-2xl font-bold"
                          >
                            {stat.value}
                          </motion.h3>
                          <p className="text-xs opacity-80 mt-1">{stat.changePercent} artış</p>
                        </div>
                        <stat.icon className="w-10 h-10 opacity-80" />
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Sentiment Analysis - ENHANCED */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="lg:col-span-2"
              >
                <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-xl">
                  <CardBody className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                          <Brain className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                            Duygu Analizi (Sentiment)
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            AI destekli duygu analiz sonuçları
                          </p>
                        </div>
                      </div>
                      <Chip
                        size="sm"
                        className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                        startContent={<div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />}
                      >
                        Canlı
                      </Chip>
                    </div>

                    {/* Sentiment Overview */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-4 rounded-xl border-2 border-green-200 dark:border-green-800"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <ThumbsUp className="w-6 h-6 text-green-600" />
                          <Chip size="sm" color="success" variant="flat">{sentimentData.positive.change}</Chip>
                        </div>
                        <h4 className="text-2xl font-bold text-green-600 mb-1">
                          {sentimentData.positive.count.toLocaleString('tr-TR')}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Pozitif Geri Bildirim</p>
                        <Progress 
                          value={sentimentData.positive.percentage} 
                          className="h-2"
                          classNames={{
                            indicator: "bg-gradient-to-r from-green-400 to-green-600"
                          }}
                        />
                        <p className="text-xs text-gray-500 mt-1">%{sentimentData.positive.percentage}</p>
                      </motion.div>

                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 p-4 rounded-xl border-2 border-yellow-200 dark:border-yellow-800"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <Meh className="w-6 h-6 text-yellow-600" />
                          <Chip size="sm" color="warning" variant="flat">{sentimentData.neutral.change}</Chip>
                        </div>
                        <h4 className="text-2xl font-bold text-yellow-600 mb-1">
                          {sentimentData.neutral.count.toLocaleString('tr-TR')}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Nötr Geri Bildirim</p>
                        <Progress 
                          value={sentimentData.neutral.percentage} 
                          className="h-2"
                          classNames={{
                            indicator: "bg-gradient-to-r from-yellow-400 to-yellow-600"
                          }}
                        />
                        <p className="text-xs text-gray-500 mt-1">%{sentimentData.neutral.percentage}</p>
                      </motion.div>

                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 p-4 rounded-xl border-2 border-red-200 dark:border-red-800"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <ThumbsDown className="w-6 h-6 text-red-600" />
                          <Chip size="sm" color="danger" variant="flat">{sentimentData.negative.change}</Chip>
                        </div>
                        <h4 className="text-2xl font-bold text-red-600 mb-1">
                          {sentimentData.negative.count.toLocaleString('tr-TR')}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Negatif Geri Bildirim</p>
                        <Progress 
                          value={sentimentData.negative.percentage} 
                          className="h-2"
                          classNames={{
                            indicator: "bg-gradient-to-r from-red-400 to-red-600"
                          }}
                        />
                        <p className="text-xs text-gray-500 mt-1">%{sentimentData.negative.percentage}</p>
                      </motion.div>
                    </div>

                    {/* Keywords */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="font-semibold text-green-600">Popüler Pozitif Kelimeler:</span>
                        <div className="flex flex-wrap gap-1">
                          {sentimentData.positive.keywords.map((keyword, i) => (
                            <Chip key={i} size="sm" color="success" variant="flat">{keyword}</Chip>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="font-semibold text-red-600">Popüler Negatif Kelimeler:</span>
                        <div className="flex flex-wrap gap-1">
                          {sentimentData.negative.keywords.map((keyword, i) => (
                            <Chip key={i} size="sm" color="danger" variant="flat">{keyword}</Chip>
                          ))}
                        </div>
                      </div>
                    </div>

                    <Button
                      className="w-full mt-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                      endContent={<ExternalLink className="w-4 h-4" />}
                      onClick={() => navigate('/dealer/ai-insights')}
                    >
                      Detaylı Sentiment Analizi
                    </Button>
                  </CardBody>
                </Card>
              </motion.div>

              {/* AI Insights - ENHANCED */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card className="h-full border-2 border-gray-200 dark:border-gray-700 shadow-xl">
                  <CardBody className="p-6">
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                        <Zap className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          AI Önerileri
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Akıllı içgörüler
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {aiInsights.map((insight, index) => (
                        <motion.div
                          key={insight.type}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ scale: 1.02, x: 5 }}
                          className={`p-4 rounded-xl border-l-4 cursor-pointer transition-all ${
                            insight.color === 'warning' ? 'bg-yellow-50 border-yellow-400 dark:bg-yellow-900/20 hover:bg-yellow-100 dark:hover:bg-yellow-900/30' :
                            insight.color === 'success' ? 'bg-green-50 border-green-400 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30' :
                            insight.color === 'primary' ? 'bg-blue-50 border-blue-400 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30' :
                            'bg-purple-50 border-purple-400 dark:bg-purple-900/20 hover:bg-purple-100 dark:hover:bg-purple-900/30'
                          }`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className={`p-2 rounded-lg shadow-md ${
                              insight.color === 'warning' ? 'bg-yellow-100 text-yellow-600' :
                              insight.color === 'success' ? 'bg-green-100 text-green-600' :
                              insight.color === 'primary' ? 'bg-blue-100 text-blue-600' :
                              'bg-purple-100 text-purple-600'
                            }`}>
                              <insight.icon className="w-5 h-5" />
                            </div>
                            <Chip size="sm" variant="flat" color={
                              insight.priority === 'Yüksek' ? 'danger' :
                              insight.priority === 'Orta' ? 'warning' :
                              'success'
                            }>
                              {insight.priority}
                            </Chip>
                          </div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-1 text-sm">
                            {insight.title}
                          </h4>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">
                            {insight.description}
                          </p>
                          <Button size="sm" variant="flat" color="primary" className="w-full">
                            {insight.action}
                          </Button>
                        </motion.div>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            </div>

            {/* Category Analysis */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-xl">
                <CardBody className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                        <BarChart2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                          Kategori Bazlı Performans
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Detaylı kategori analizi
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {categoryAnalysis.map((category, index) => (
                      <motion.div
                        key={category.category}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full ${
                              category.score >= 4.5 ? 'bg-green-500' :
                              category.score >= 4.0 ? 'bg-yellow-500' :
                              'bg-red-500'
                            }`} />
                            <h4 className="font-semibold text-gray-900 dark:text-white">
                              {category.category}
                            </h4>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`text-2xl font-bold ${category.color}`}>
                              {category.score}
                            </span>
                            {category.trend === 'up' ? (
                              <TrendingUp className="w-5 h-5 text-green-500" />
                            ) : (
                              <TrendingDown className="w-5 h-5 text-red-500" />
                            )}
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <Progress 
                            value={(category.score / 5) * 100} 
                            className="flex-1 mr-4"
                            classNames={{
                              indicator: `bg-gradient-to-r ${
                                category.score >= 4.5 ? 'from-green-400 to-green-600' :
                                category.score >= 4.0 ? 'from-yellow-400 to-yellow-600' :
                                'from-red-400 to-red-600'
                              }`
                            }}
                          />
                          <span className="text-sm text-gray-500">
                            {category.feedbackCount} geri bildirim
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Charts Section */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Weekly Performance Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-xl">
                  <CardBody className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          Haftalık Performans
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Geri bildirim trendi
                        </p>
                      </div>
                      <Chip size="sm" color="success" variant="flat">
                        +18% artış
                      </Chip>
                    </div>

                    <div className="h-64 relative">
                      <div className="flex items-end justify-between h-full gap-2">
                        {performanceData.map((data, index) => {
                          const barHeight = Math.max((data.feedback / maxFeedback) * 100, 10)
                          return (
                            <Tooltip
                              key={index}
                              content={
                                <div className="p-2">
                                  <p className="font-bold">{data.day}</p>
                                  <p className="text-xs">Geri Bildirim: {data.feedback}</p>
                                  <p className="text-xs">Puan: {data.satisfaction}⭐</p>
                                  <p className="text-xs">Kullanıcı: {data.users}</p>
                                </div>
                              }
                            >
                              <div className="flex-1 flex flex-col items-center justify-end h-full min-w-0">
                                <div
                                  style={{ 
                                    height: `${barHeight}%`,
                                    minHeight: '24px'
                                  }}
                                  className="w-full bg-gradient-to-t from-purple-500 via-pink-500 to-blue-500 rounded-t-lg cursor-pointer hover:from-purple-600 hover:via-pink-600 hover:to-blue-600 transition-colors shadow-lg relative overflow-hidden group/bar"
                                >
                                  <div className="absolute inset-0 bg-white opacity-0 group-hover/bar:opacity-20 transition-opacity" />
                                </div>
                                <span className="text-xs text-gray-600 dark:text-gray-400 mt-2 font-medium whitespace-nowrap">
                                  {data.day}
                                </span>
                              </div>
                            </Tooltip>
                          )
                        })}
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">Geri Bildirim</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="w-4 h-4 text-green-500" />
                        <span className="text-sm text-green-600 font-medium">
                          Ort: {(performanceData.reduce((sum, d) => sum + d.feedback, 0) / 7).toFixed(0)}/gün
                        </span>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Hourly Activity */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-xl">
                  <CardBody className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          Saatlik Aktivite (Bugün)
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          En aktif saatler
                        </p>
                      </div>
                      <Chip size="sm" color="primary" variant="flat">
                        Canlı
                      </Chip>
                    </div>

                    <div className="h-64 relative">
                      <div className="flex items-end justify-between h-full gap-2">
                        {hourlyActivity.map((data, index) => {
                          const barHeight = Math.max((data.activity / maxActivity) * 100, 10)
                          return (
                            <Tooltip
                              key={index}
                              content={
                                <div className="p-2">
                                  <p className="font-bold">{data.hour}</p>
                                  <p className="text-xs">Aktivite: {data.activity}</p>
                                </div>
                              }
                            >
                              <div className="flex-1 flex flex-col items-center justify-end h-full min-w-0">
                                <div
                                  style={{ 
                                    height: `${barHeight}%`,
                                    minHeight: '24px'
                                  }}
                                  className="w-full bg-gradient-to-t from-cyan-500 via-blue-500 to-indigo-500 rounded-t-xl cursor-pointer hover:from-cyan-600 hover:via-blue-600 hover:to-indigo-600 transition-colors shadow-lg"
                                />
                                <span className="text-[10px] text-gray-600 dark:text-gray-400 mt-2 font-medium whitespace-nowrap">
                                  {data.hour}
                                </span>
                              </div>
                            </Tooltip>
                          )
                        })}
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">Aktivite</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-blue-500" />
                        <span className="text-sm text-blue-600 font-medium">
                          En Yoğun: 16:00-20:00
                        </span>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            </div>

            {/* Recent Activity with Sentiment */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-xl">
                <CardBody className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center shadow-lg">
                        <Activity className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          Son Aktiviteler
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          En son müşteri etkileşimleri
                        </p>
                      </div>
                    </div>
                    <Button 
                      size="sm" 
                      variant="flat" 
                      color="primary"
                      endContent={<ExternalLink className="w-3 h-3" />}
                      onClick={() => navigate('/dealer/activity')}
                    >
                      Tümünü Gör
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {recentActivity.map((activity, index) => (
                      <motion.div
                        key={activity.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.01, x: 5 }}
                        className={`flex items-start space-x-4 p-4 rounded-xl transition-all cursor-pointer border-2 ${getSentimentColor(activity.sentiment)} hover:shadow-md`}
                      >
                        {/* User Avatar */}
                        <div className="relative flex-shrink-0">
                          <div className="w-14 h-14 rounded-full overflow-hidden border-3 border-white dark:border-gray-800 shadow-lg">
                            <img 
                              src={activity.avatar} 
                              alt={activity.user}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none'
                              }}
                            />
                          </div>
                          <div className={`absolute -bottom-1 -right-1 p-1.5 rounded-full border-2 border-white dark:border-gray-800 ${
                            activity.status === 'completed' ? 'bg-green-500' : 'bg-yellow-500'
                          }`}>
                            <activity.icon className="w-3 h-3 text-white" />
                          </div>
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <p className="text-sm font-bold text-gray-900 dark:text-white">
                              {activity.user}
                            </p>
                            {getSentimentIcon(activity.sentiment)}
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                            {activity.type}
                          </p>
                          <p className="text-sm text-gray-700 dark:text-gray-300 italic mb-2">
                            "{activity.comment}"
                          </p>
                          <div className="flex items-center justify-between">
                            <p className="text-xs text-gray-500">
                              {activity.time}
                            </p>
                            {activity.points && (
                              <Chip size="sm" color="secondary" variant="flat">
                                {activity.points}
                              </Chip>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Quick Actions Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Card className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 border-0 shadow-2xl">
                <CardBody className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Hızlı İşlemler
                  </h3>
                  <p className="text-white/80 mb-6 text-sm">
                    Sık kullanılan özellikler
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {quickActions.map((action, index) => (
                      <motion.div
                        key={action.title}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        className="cursor-pointer"
                        onClick={action.onClick}
                      >
                        <Card className="h-full bg-white/10 backdrop-blur-md border-2 border-white/20 hover:bg-white/20 transition-all shadow-xl">
                          <CardBody className="p-5 text-center">
                            <div className={`w-16 h-16 bg-gradient-to-br ${action.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                              <action.icon className="w-8 h-8 text-white" />
                            </div>
                            <h4 className="font-bold text-white text-sm mb-1">
                              {action.title}
                            </h4>
                            <p className="text-xs text-white/70 mb-3">
                              {action.description}
                            </p>
                            <Chip size="sm" className="bg-white/20 text-white">
                              {action.count}
                            </Chip>
                          </CardBody>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Practical Widgets Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Quick Notes Widget */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.0 }}
              >
                <Card className="border-2 border-blue-200 dark:border-blue-800 shadow-xl h-full">
                  <CardBody className="p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-blue-500" />
                        <h3 className="font-bold text-gray-900 dark:text-white">Hızlı Notlar</h3>
                      </div>
                      <Button size="sm" isIconOnly variant="light" className="text-blue-500">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      <div className="p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg text-sm">
                        📝 Yarın toplantı saat 14:00
                      </div>
                      <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg text-sm">
                        ✅ Yeni kampanya başlat
                      </div>
                      <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-sm">
                        💡 AI raporunu incele
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Weather Widget */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.05 }}
              >
                <Card className="border-2 border-cyan-200 dark:border-cyan-800 shadow-xl h-full bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
                  <CardBody className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Globe className="w-5 h-5 text-cyan-500" />
                        <h3 className="font-bold text-gray-900 dark:text-white">Hava Durumu</h3>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-5xl mb-2">☀️</div>
                      <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">24°C</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">İstanbul, Türkiye</p>
                      <div className="flex justify-center gap-3 text-xs">
                        <span>💧 %45</span>
                        <span>💨 12 km/s</span>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Today's Tasks */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1 }}
              >
                <Card className="border-2 border-green-200 dark:border-green-800 shadow-xl h-full">
                  <CardBody className="p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <h3 className="font-bold text-gray-900 dark:text-white">Bugünün Görevleri</h3>
                      </div>
                      <Chip size="sm" color="success">3/7</Chip>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                          <CheckCircle className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-sm line-through text-gray-500">Raporları kontrol et</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                          <CheckCircle className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-sm line-through text-gray-500">Email gönder</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                        <span className="text-sm text-gray-700 dark:text-gray-300">Takım toplantısı</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                        <span className="text-sm text-gray-700 dark:text-gray-300">QR kodları güncelle</span>
                      </div>
                    </div>
                    <Progress value={43} size="sm" color="success" className="mt-3" />
                  </CardBody>
                </Card>
              </motion.div>

              {/* Calendar Widget */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.15 }}
              >
                <Card className="border-2 border-purple-200 dark:border-purple-800 shadow-xl h-full">
                  <CardBody className="p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-purple-500" />
                        <h3 className="font-bold text-gray-900 dark:text-white">Takvim</h3>
                      </div>
                    </div>
                    <div className="text-center mb-3">
                      <p className="text-4xl font-bold text-purple-600">01</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Kasım 2025</p>
                      <p className="text-xs text-gray-500">Cuma</p>
                    </div>
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center gap-2 p-2 bg-purple-50 dark:bg-purple-900/20 rounded">
                        <Clock className="w-3 h-3 text-purple-500" />
                        <span>14:00 - Toplantı</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
                        <Clock className="w-3 h-3 text-blue-500" />
                        <span>16:30 - Demo</span>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            </div>

            {/* System Health & Notifications */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* System Health */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
              >
                <Card className="border-2 border-emerald-200 dark:border-emerald-800 shadow-xl">
                  <CardBody className="p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Activity className="w-5 h-5 text-emerald-500" />
                        <h3 className="font-bold text-gray-900 dark:text-white">Sistem Durumu</h3>
                      </div>
                      <Chip size="sm" color="success" startContent={<CheckCircle className="w-3 h-3" />}>
                        Sağlıklı
                      </Chip>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-xs text-gray-600 dark:text-gray-400">API Yanıt Süresi</span>
                          <span className="text-xs font-bold text-green-600">142ms</span>
                        </div>
                        <Progress value={95} size="sm" color="success" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-xs text-gray-600 dark:text-gray-400">Veritabanı</span>
                          <span className="text-xs font-bold text-green-600">98%</span>
                        </div>
                        <Progress value={98} size="sm" color="success" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-xs text-gray-600 dark:text-gray-400">Sunucu Yükü</span>
                          <span className="text-xs font-bold text-yellow-600">65%</span>
                        </div>
                        <Progress value={65} size="sm" color="warning" />
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.25 }}
              >
                <Card className="border-2 border-orange-200 dark:border-orange-800 shadow-xl">
                  <CardBody className="p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <Zap className="w-5 h-5 text-orange-500" />
                      <h3 className="font-bold text-gray-900 dark:text-white">Hızlı İstatistikler</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-lg">
                        <Users className="w-5 h-5 text-blue-500 mb-1" />
                        <p className="text-xs text-gray-600 dark:text-gray-400">Çevrimiçi</p>
                        <p className="text-lg font-bold text-blue-600">{liveStats.onlineUsers}</p>
                      </div>
                      <div className="p-3 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
                        <MessageCircle className="w-5 h-5 text-purple-500 mb-1" />
                        <p className="text-xs text-gray-600 dark:text-gray-400">Yeni Yorum</p>
                        <p className="text-lg font-bold text-purple-600">847</p>
                      </div>
                      <div className="p-3 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg">
                        <Star className="w-5 h-5 text-green-500 mb-1" />
                        <p className="text-xs text-gray-600 dark:text-gray-400">Ort. Puan</p>
                        <p className="text-lg font-bold text-green-600">4.8</p>
                      </div>
                      <div className="p-3 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg">
                        <TrendingUp className="w-5 h-5 text-yellow-500 mb-1" />
                        <p className="text-xs text-gray-600 dark:text-gray-400">Artış</p>
                        <p className="text-lg font-bold text-yellow-600">+18%</p>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Recent Notifications */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3 }}
              >
                <Card className="border-2 border-red-200 dark:border-red-800 shadow-xl">
                  <CardBody className="p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Bell className="w-5 h-5 text-red-500" />
                        <h3 className="font-bold text-gray-900 dark:text-white">Bildirimler</h3>
                      </div>
                      <Chip size="sm" color="danger">8</Chip>
                    </div>
                    <div className="space-y-2 max-h-32 overflow-y-auto">
                      <div className="flex items-start gap-2 p-2 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5" />
                        <div>
                          <p className="text-xs font-medium text-gray-900 dark:text-white">Acil Müşteri Şikayeti</p>
                          <p className="text-[10px] text-gray-500">5 dakika önce</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <MessageCircle className="w-4 h-4 text-blue-500 mt-0.5" />
                        <div>
                          <p className="text-xs font-medium text-gray-900 dark:text-white">47 yeni yorum</p>
                          <p className="text-[10px] text-gray-500">15 dakika önce</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                        <div>
                          <p className="text-xs font-medium text-gray-900 dark:text-white">Rapor hazır</p>
                          <p className="text-[10px] text-gray-500">1 saat önce</p>
                        </div>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            </div>

            {/* Top Customers Leaderboard */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.35 }}
            >
              <Card className="border-2 border-yellow-200 dark:border-yellow-800 shadow-2xl bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20">
                <CardBody className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-xl">
                        <Trophy className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                          En Aktif Müşteriler 🏆
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          En çok geri bildirim yapan kullanıcılar
                        </p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white"
                      endContent={<Crown className="w-4 h-4" />}
                      onClick={() => navigate('/dealer/leaderboard')}
                    >
                      Tam Liste
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {topCustomers.map((customer, index) => (
                      <motion.div
                        key={customer.id}
                        initial={{ opacity: 0, scale: 0, rotate: -180 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ delay: index * 0.15, type: "spring", stiffness: 200 }}
                        whileHover={{ scale: 1.1, y: -10 }}
                        className="group cursor-pointer"
                      >
                        <Card className={`h-full transition-all shadow-lg hover:shadow-2xl ${
                          index === 0 ? 'bg-gradient-to-br from-yellow-100 to-orange-100 dark:from-yellow-900/40 dark:to-orange-900/40 border-3 border-yellow-400 ring-4 ring-yellow-200' :
                          index === 1 ? 'bg-gradient-to-br from-gray-100 to-slate-100 dark:from-gray-800 dark:to-slate-800 border-3 border-gray-400' :
                          index === 2 ? 'bg-gradient-to-br from-orange-100 to-amber-100 dark:from-orange-900/40 dark:to-amber-900/40 border-3 border-orange-400' :
                          'bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700'
                        }`}>
                          <CardBody className="p-5 text-center relative">
                            {/* Rank Badge */}
                            <div className={`absolute -top-3 -right-3 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shadow-xl ${
                              index === 0 ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white ring-4 ring-yellow-200' :
                              index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500 text-white' :
                              index === 2 ? 'bg-gradient-to-br from-orange-400 to-amber-500 text-white' :
                              'bg-purple-500 text-white'
                            }`}>
                              {customer.rank}
                            </div>

                            {/* Avatar with animation */}
                            <div className="relative inline-block mb-3">
                              <motion.div
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.6 }}
                                className={`w-20 h-20 rounded-full overflow-hidden border-4 shadow-xl ${
                                  index === 0 ? 'border-yellow-400' :
                                  index === 1 ? 'border-gray-400' :
                                  index === 2 ? 'border-orange-400' :
                                  'border-purple-400'
                                }`}
                              >
                                <img 
                                  src={customer.avatar} 
                                  alt={customer.name}
                                  className="w-full h-full object-cover"
                                  onError={(e) => {
                                    e.currentTarget.style.display = 'none'
                                  }}
                                />
                              </motion.div>
                              <div className="absolute -bottom-1 -right-1 text-2xl">
                                {customer.badge}
                              </div>
                            </div>

                            <p className="font-bold text-sm text-gray-900 dark:text-white mb-2">
                              {customer.name}
                            </p>
                            <Chip 
                              size="sm" 
                              className={
                                index === 0 ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold' :
                                index === 1 ? 'bg-gradient-to-r from-gray-400 to-gray-600 text-white font-bold' :
                                index === 2 ? 'bg-gradient-to-r from-orange-400 to-amber-500 text-white font-bold' :
                                'bg-purple-500 text-white'
                              }
                            >
                              {customer.points} puan
                            </Chip>
                          </CardBody>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Aile & Demografik Analiz */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
            >
              <Card className="border-2 border-indigo-200 dark:border-indigo-800 shadow-2xl">
                <CardBody className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-xl">
                        <Users className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                          Aile & Demografik Analiz 👨‍👩‍👧‍👦
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Müşteri segmentasyonu ve aile yapıları
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    {familyDemographics.map((demo, index) => (
                      <motion.div
                        key={demo.category}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.4 + (index * 0.1) }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <Card className={`bg-gradient-to-br ${demo.color} border-0`}>
                          <CardBody className="p-5 text-white">
                            <div className="text-center">
                              <div className="text-4xl mb-2">{demo.icon}</div>
                              <h4 className="font-bold text-sm mb-2">{demo.category}</h4>
                              <p className="text-3xl font-bold mb-1">{demo.count}</p>
                              <div className="flex items-center justify-center gap-2">
                                <Progress 
                                  value={demo.percentage} 
                                  size="sm"
                                  className="max-w-[80px]"
                                  classNames={{
                                    indicator: "bg-white"
                                  }}
                                />
                                <span className="text-sm font-bold">%{demo.percentage}</span>
                              </div>
                            </div>
                          </CardBody>
                        </Card>
                      </motion.div>
                    ))}
                  </div>

                  {/* Yaş Grupları Chart */}
                  <div className="bg-gray-50 dark:bg-gray-800 p-5 rounded-xl">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-indigo-500" />
                      Yaş Grupları Dağılımı
                    </h4>
                    <div className="space-y-3">
                      {ageGroups.map((group, index) => (
                        <motion.div
                          key={group.range}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 1.5 + (index * 0.05) }}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 w-16">{group.range}</span>
                            <div className="flex-1 relative">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(group.count / 456) * 100}%` }}
                                transition={{ delay: 1.5 + (index * 0.05), duration: 0.5 }}
                                className={`h-8 ${group.color} rounded-lg flex items-center justify-end px-3`}
                              >
                                <span className="text-white font-bold text-sm">{group.count}</span>
                              </motion.div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Şehir Bazlı & Gelir Analizi */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Şehir Analizi */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.5 }}
              >
                <Card className="border-2 border-teal-200 dark:border-teal-800 shadow-xl h-full">
                  <CardBody className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <MapPin className="w-6 h-6 text-teal-500" />
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Şehir Bazlı Analiz 🏙️</h3>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {cityAnalysis.map((city, index) => (
                        <motion.div
                          key={city.city}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1.5 + (index * 0.05) }}
                          whileHover={{ scale: 1.02, x: 5 }}
                          className="p-4 bg-gradient-to-r from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 rounded-xl border border-teal-200 dark:border-teal-800"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-bold text-gray-900 dark:text-white">{city.city}</h4>
                            <Chip size="sm" color="success" variant="flat">{city.growth}</Chip>
                          </div>
                          <div className="grid grid-cols-3 gap-2 text-sm">
                            <div>
                              <p className="text-xs text-gray-500">Kullanıcı</p>
                              <p className="font-bold text-teal-600">{city.users}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Geri Bildirim</p>
                              <p className="font-bold text-blue-600">{city.feedback}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Memnuniyet</p>
                              <p className="font-bold text-green-600">{city.satisfaction}⭐</p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Gelir Dağılımı & Cihaz İstatistikleri */}
              <div className="space-y-6">
                {/* Gelir Dağılımı */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.55 }}
                >
                  <Card className="border-2 border-amber-200 dark:border-amber-800 shadow-xl">
                    <CardBody className="p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <DollarSign className="w-6 h-6 text-amber-500" />
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Gelir Dağılımı 💰</h3>
                      </div>

                      <div className="space-y-3">
                        {incomeDistribution.map((income, index) => (
                          <motion.div
                            key={income.range}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.55 + (index * 0.05) }}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{income.range} ₺</span>
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-500">{income.count} kişi</span>
                                <span className="text-sm font-bold text-amber-600">%{income.percentage}</span>
                              </div>
                            </div>
                            <Progress 
                              value={income.percentage} 
                              size="md"
                              classNames={{
                                indicator: "bg-gradient-to-r from-amber-400 to-orange-500"
                              }}
                            />
                          </motion.div>
                        ))}
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>

                {/* Cihaz İstatistikleri */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.6 }}
                >
                  <Card className="border-2 border-violet-200 dark:border-violet-800 shadow-xl">
                    <CardBody className="p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <Phone className="w-6 h-6 text-violet-500" />
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Cihaz Kullanımı 📱</h3>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        {deviceStats.map((device, index) => (
                          <motion.div
                            key={device.device}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.6 + (index * 0.1), type: "spring" }}
                            whileHover={{ scale: 1.1 }}
                          >
                            <div className="p-4 bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20 rounded-xl text-center border-2 border-violet-200 dark:border-violet-800">
                              <device.icon className="w-8 h-8 text-violet-500 mx-auto mb-2" />
                              <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{device.device}</p>
                              <p className="text-2xl font-bold text-violet-600 mb-1">%{device.percentage}</p>
                              <p className="text-[10px] text-gray-500">{device.count} kişi</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      <div className="mt-4 p-3 bg-violet-100 dark:bg-violet-900/30 rounded-lg">
                        <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
                          💡 <span className="font-bold">Mobil kullanım %68</span> - Mobil optimizasyon öncelikli!
                        </p>
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>
              </div>
            </div>

            {/* Satış Performansı Dashboard */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.65 }}
            >
              <Card className="border-2 border-emerald-200 dark:border-emerald-800 shadow-2xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20">
                <CardBody className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-xl">
                        <DollarSign className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                          Satış Performansı 💎
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Gelir ve işlem analizleri
                        </p>
                      </div>
                    </div>
                    <Chip 
                      size="lg" 
                      className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold"
                      startContent={<TrendingUp className="w-4 h-4" />}
                    >
                      {salesPerformance.growth}
                    </Chip>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Bugün */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.7 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                    >
                      <Card className="bg-gradient-to-br from-blue-500 to-cyan-500 border-0 shadow-xl">
                        <CardBody className="p-5 text-white">
                          <p className="text-sm opacity-90 mb-2">Bugün 🌅</p>
                          <p className="text-4xl font-bold mb-2">₺{salesPerformance.today.value.toLocaleString('tr-TR')}</p>
                          <div className="flex items-center justify-between text-sm">
                            <span>{salesPerformance.today.count} işlem</span>
                            <span>Ort: ₺{salesPerformance.today.avg}</span>
                          </div>
                        </CardBody>
                      </Card>
                    </motion.div>

                    {/* Bu Hafta */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.75 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                    >
                      <Card className="bg-gradient-to-br from-purple-500 to-pink-500 border-0 shadow-xl">
                        <CardBody className="p-5 text-white">
                          <p className="text-sm opacity-90 mb-2">Bu Hafta 📅</p>
                          <p className="text-4xl font-bold mb-2">₺{salesPerformance.week.value.toLocaleString('tr-TR')}</p>
                          <div className="flex items-center justify-between text-sm">
                            <span>{salesPerformance.week.count} işlem</span>
                            <span>Ort: ₺{salesPerformance.week.avg}</span>
                          </div>
                        </CardBody>
                      </Card>
                    </motion.div>

                    {/* Bu Ay */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.8 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                    >
                      <Card className="bg-gradient-to-br from-green-500 to-emerald-500 border-0 shadow-xl">
                        <CardBody className="p-5 text-white">
                          <p className="text-sm opacity-90 mb-2">Bu Ay 📊</p>
                          <p className="text-4xl font-bold mb-2">₺{salesPerformance.month.value.toLocaleString('tr-TR')}</p>
                          <div className="flex items-center justify-between text-sm">
                            <span>{salesPerformance.month.count} işlem</span>
                            <span>Ort: ₺{salesPerformance.month.avg}</span>
                          </div>
                        </CardBody>
                      </Card>
                    </motion.div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default DealerDashboard
