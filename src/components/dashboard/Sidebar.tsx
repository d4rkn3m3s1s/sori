import { motion, AnimatePresence } from 'framer-motion'
import { Button, Avatar, Divider, Chip, Progress } from '@nextui-org/react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useUserProfile } from '../../contexts/UserProfileContext'
import { useDealerProfile } from '../../contexts/DealerProfileContext'
import { 
  LayoutDashboard, 
  MessageSquare, 
  BarChart3, 
  Brain, 
  QrCode, 
  MessageCircle, 
  FileText, 
  Bell, 
  Shield, 
  Settings,
  Users,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Trophy,
  Award,
  Menu,
  X,
  Target,
  Palette,
  TrendingUp,
  Gift,
  Zap,
  Clock,
  Calendar,
  Heart,
  Receipt,
  Bot,
  Camera,
  MapPin,
  Package,
  CreditCard,
  PieChart,
  Briefcase,
  Megaphone,
  UserPlus,
  ShoppingCart,
  Wallet,
  LineChart,
  Activity,
  Database,
  FileSpreadsheet,
  Video,
  Mail,
  Phone,
  Globe,
  Rocket,
  Star,
  Crown,
  Sparkles,
  CheckCircle
} from 'lucide-react'
import Logo from '../ui/Logo'
import { useState, useEffect } from 'react'

interface SidebarProps {
  userType: 'dealer' | 'customer'
}

function Sidebar({ userType }: SidebarProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const customerContext = userType === 'customer' ? useUserProfile() : null
  const dealerContext = userType === 'dealer' ? useDealerProfile() : null
  
  const profile = userType === 'customer' ? customerContext?.profile : dealerContext?.profile
  
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false)
      }
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  const dealerMenuItems = [
    { 
      icon: LayoutDashboard, 
      label: 'Kontrol Paneli', 
      path: '/dealer/dashboard',
      description: 'Genel bakış ve özet'
    },
    { 
      icon: MessageSquare, 
      label: 'Geri Bildirimler', 
      path: '/dealer/feedback', 
      count: 47,
      description: 'Müşteri yorumları'
    },
    { 
      icon: BarChart3, 
      label: 'Analitik', 
      path: '/dealer/analytics',
      description: 'Detaylı raporlar'
    },
    { 
      icon: Brain, 
      label: 'AI İçgörüler', 
      path: '/dealer/ai-insights', 
      badge: 'AI',
      description: 'Yapay zeka analizi'
    },
    { 
      icon: PieChart, 
      label: 'İstatistikler', 
      path: '/dealer/statistics', 
      badge: 'Yeni',
      description: 'Detaylı istatistikler'
    },
    { 
      icon: Users, 
      label: 'Kullanıcılar', 
      path: '/dealer/users',
      count: 1234,
      description: 'Kullanıcı yönetimi'
    },
    { 
      icon: QrCode, 
      label: 'QR Kodlar', 
      path: '/dealer/qr-codes', 
      count: 24,
      description: 'QR kod oluştur'
    },
    { 
      icon: MessageCircle, 
      label: 'Yorumlar', 
      path: '/dealer/comments',
      count: 847,
      description: 'Yorum yönetimi'
    },
    { 
      icon: FileText, 
      label: 'Anketler', 
      path: '/dealer/surveys',
      description: 'Anket oluştur'
    },
    { 
      icon: FileSpreadsheet, 
      label: 'Raporlar', 
      path: '/dealer/reports',
      description: 'Excel/PDF raporlar'
    },
    { 
      icon: Megaphone, 
      label: 'Kampanyalar', 
      path: '/dealer/campaigns', 
      badge: 'Yeni',
      description: 'Pazarlama kampanyaları'
    },
    { 
      icon: UserPlus, 
      label: 'Takım Yönetimi', 
      path: '/dealer/team', 
      badge: 'Yeni',
      description: 'Ekip üyeleri'
    },
    { 
      icon: Package, 
      label: 'Ürünler', 
      path: '/dealer/products',
      description: 'Ürün yönetimi'
    },
    { 
      icon: ShoppingCart, 
      label: 'Siparişler', 
      path: '/dealer/orders',
      count: 156,
      description: 'Sipariş takibi'
    },
    { 
      icon: Wallet, 
      label: 'Ödemeler', 
      path: '/dealer/payments',
      description: 'Ödeme geçmişi'
    },
    { 
      icon: LineChart, 
      label: 'Trend Analizi', 
      path: '/dealer/trends', 
      badge: 'Hot',
      description: 'Pazar trendleri'
    },
    { 
      icon: Target, 
      label: 'Hedefler & KPI', 
      path: '/dealer/goals', 
      badge: 'Yeni',
      description: 'Performans hedefleri'
    },
    { 
      icon: Activity, 
      label: 'Canlı Aktivite', 
      path: '/dealer/live-activity', 
      badge: 'Canlı',
      description: 'Gerçek zamanlı izleme'
    },
    { 
      icon: Database, 
      label: 'Veri Yönetimi', 
      path: '/dealer/data-management',
      description: 'Veri tabanı yönetimi'
    },
    { 
      icon: Video, 
      label: 'Video Analizleri', 
      path: '/dealer/video-analytics', 
      badge: 'Premium',
      description: 'Video feedback analizi'
    },
    { 
      icon: Mail, 
      label: 'Email Kampanyaları', 
      path: '/dealer/email-campaigns',
      description: 'Toplu email gönder'
    },
    { 
      icon: Phone, 
      label: 'SMS Bildirimleri', 
      path: '/dealer/sms',
      description: 'SMS gönderimi'
    },
    { 
      icon: Globe, 
      label: 'Web Entegrasyonları', 
      path: '/dealer/integrations',
      description: 'API & webhook'
    },
    { 
      icon: Bell, 
      label: 'Bildirimler', 
      path: '/dealer/notifications', 
      count: 8,
      description: 'Sistem bildirimleri'
    },
    { 
      icon: Shield, 
      label: 'Güvenlik', 
      path: '/dealer/security',
      description: 'Güvenlik ayarları'
    },
    { 
      icon: CreditCard, 
      label: 'Abonelik', 
      path: '/dealer/subscription', 
      badge: 'Premium',
      description: 'Plan yönetimi'
    },
    { 
      icon: Settings, 
      label: 'Ayarlar', 
      path: '/dealer/settings',
      description: 'Genel ayarlar'
    }
  ]

  const customerMenuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/customer/dashboard' },
    { icon: MessageSquare, label: 'My Feedback', path: '/customer/feedback' },
    { icon: Trophy, label: 'Rozetler', path: '/customer/badges', badge: 'New' },
    { icon: Award, label: 'Liderlik Tablosu', path: '/customer/leaderboard' },
    { icon: TrendingUp, label: 'Canlı Liderlik', path: '/customer/live-leaderboard', badge: 'Hot' },
    { icon: BarChart3, label: 'İstatistik Dashboard', path: '/customer/stats-dashboard', badge: 'New' },
    { icon: Heart, label: 'Sosyal Sorumluluk', path: '/customer/donations', badge: 'Hot' },
    { icon: Gift, label: 'Ödül Havuzu', path: '/customer/reward-pool', badge: 'Hot' },
    { icon: Gift, label: 'Sürpriz Kutular', path: '/customer/surprise-gifts', badge: 'New' },
    { icon: Bot, label: 'AI Asistan', path: '/customer/ai-assistant', badge: 'AI' },
    { icon: Camera, label: 'AR Tarayıcı', path: '/customer/ar-scanner', badge: 'AR' },
    { icon: MapPin, label: 'Harita & Keşif', path: '/customer/map-explorer', badge: 'New' },
    { icon: Brain, label: 'AI Trainer', path: '/customer/ai-trainer', badge: 'AI' },
    { icon: Receipt, label: 'Fişlerim', path: '/customer/receipts', badge: 'New' },
    { icon: BarChart3, label: 'Analytics', path: '/customer/analytics' },
    { icon: TrendingUp, label: 'Gelişmiş Analitik', path: '/customer/enhanced-analytics', badge: 'New' },
    { icon: Target, label: 'Hedeflerim', path: '/customer/goals', badge: 'New' },
    { icon: Palette, label: 'Profil Özelleştir', path: '/customer/profile-customization', badge: 'New' },
    { icon: Gift, label: 'Ödül Dükkanı', path: '/customer/reward-store', badge: 'New' },
    { icon: Zap, label: 'Günlük Görevler', path: '/customer/quests', badge: 'New' },
    { icon: Clock, label: 'Etkinlik Geçmişi', path: '/customer/activity-log', badge: 'New' },
    { icon: Bell, label: 'Gelişmiş Bildirimler', path: '/customer/enhanced-notifications', badge: 'New' },
    { icon: TrendingUp, label: 'Analiz & Takip', path: '/customer/trends', badge: 'Hot' },
    { icon: QrCode, label: 'QR Scanner', path: '/customer/scanner' },
    { icon: Settings, label: 'Settings', path: '/customer/settings' }
  ]

  const menuItems = userType === 'dealer' ? dealerMenuItems : customerMenuItems

  // Group menu items for dealer
  const dealerMenuGroups = [
    {
      title: '📊 Ana Menü',
      items: dealerMenuItems.slice(0, 5)
    },
    {
      title: '👥 Kullanıcı & İçerik',
      items: dealerMenuItems.slice(5, 10)
    },
    {
      title: '🚀 Pazarlama & Satış',
      items: dealerMenuItems.slice(10, 16)
    },
    {
      title: '📈 Analiz & Raporlama',
      items: dealerMenuItems.slice(16, 20)
    },
    {
      title: '⚙️ Sistem & Ayarlar',
      items: dealerMenuItems.slice(20)
    }
  ]

  const handleNavigation = (path: string) => {
    navigate(path)
  }

  const handleLogout = () => {
    navigate('/')
  }

  return (
    <>
      {/* Mobile Menu Button */}
      {isMobile && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="fixed top-4 left-4 z-50 lg:hidden bg-white dark:bg-gray-800 p-3 rounded-xl shadow-lg"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6 text-gray-900 dark:text-white" />
          ) : (
            <Menu className="w-6 h-6 text-gray-900 dark:text-white" />
          )}
        </motion.button>
      )}

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobile && isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div
        initial={{ x: isMobile ? -280 : 0 }}
        animate={{
          x: isMobile && !isMobileMenuOpen ? -280 : 0
        }}
        className={`
          ${isCollapsed && !isMobile ? 'w-20' : 'w-72'} h-screen 
          fixed lg:relative z-40
          ${isMobile ? 'left-0 top-0' : ''}
          relative overflow-hidden
          bg-white/10 dark:bg-black/10
          backdrop-blur-xl
          border-r border-white/20 dark:border-white/10
          shadow-2xl shadow-black/10 dark:shadow-black/30
          flex flex-col transition-all duration-300
          before:absolute before:inset-0
          before:bg-gradient-to-b before:from-white/5 before:to-transparent
          before:opacity-50
        `}
      >
      {/* Header with Premium Badge */}
      <div className="relative z-10 p-6 border-b border-white/20 dark:border-white/10 bg-gradient-to-r from-purple-500/10 to-pink-500/10">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center space-x-3">
              <Logo size="sm" animated={true} showText={true} />
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-xs font-bold text-gray-900 dark:text-white">
                    {userType === 'dealer' ? 'Bayi Paneli' : 'Müşteri Portalı'}
                  </p>
                  {userType === 'dealer' && (
                    <Chip size="sm" className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white h-5">
                      <span className="text-[10px] font-bold">Premium</span>
                    </Chip>
                  )}
                </div>
                <p className="text-[10px] text-gray-500 dark:text-gray-400">
                  v3.0 Ultra
                </p>
              </div>
            </div>
          )}
          
          {!isMobile && (
            <Button
              isIconOnly
              variant="light"
              size="sm"
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="text-gray-500 hover:text-gray-700"
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </Button>
          )}
        </div>
      </div>

      {/* Enhanced User Profile */}
      {!isCollapsed && (
        <div className="p-5 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-900/10 dark:to-pink-900/10">
          <div className="flex items-center space-x-3 mb-4">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="relative cursor-pointer"
              onClick={() => navigate(userType === 'dealer' ? '/dealer/settings' : '/customer/profile-customization')}
            >
              <div className="w-14 h-14 rounded-full border-3 border-purple-300 dark:border-purple-700 overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100 shadow-lg">
                {profile?.avatar?.startsWith('/images/') ? (
                  <img 
                    src={profile.avatar} 
                    alt={profile.displayName || 'User'}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                ) : (
                  <img 
                    src="/images/avatar-girl-braids.png" 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              {userType === 'dealer' ? (
                <motion.div
                  className="absolute -bottom-1 -right-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full p-1.5 border-2 border-white shadow-lg"
                  animate={{
                    rotate: [0, 15, -15, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity
                  }}
                >
                  <Crown className="w-3 h-3 text-white" />
                </motion.div>
              ) : (
                <motion.div
                  className="absolute -bottom-1 -right-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full p-1"
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity
                  }}
                >
                  <Award className="w-3 h-3 text-white" />
                </motion.div>
              )}
            </motion.div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                {profile?.displayName || (userType === 'dealer' ? 'Sarah Johnson' : 'Didar Mıhçı')}
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                {userType === 'dealer' ? (
                  <Chip size="sm" className="h-5 bg-gradient-to-r from-purple-500 to-pink-500">
                    <span className="text-[10px] font-bold text-white">Admin</span>
                  </Chip>
                ) : (
                  <>
                    <Sparkles className="w-3 h-3 text-yellow-500" />
                    <span className="text-xs font-semibold text-yellow-600">Gold Member</span>
                  </>
                )}
              </div>
            </div>
          </div>
          
          {userType === 'dealer' && dealerContext?.profile && (
            <div className="space-y-2">
              <div className="p-3 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">Toplam Puan</span>
                  <span className="text-lg font-bold text-purple-600">2,840</span>
                </div>
                <Progress 
                  value={72} 
                  size="sm"
                  classNames={{
                    indicator: "bg-gradient-to-r from-purple-500 to-pink-500"
                  }}
                />
                <p className="text-[10px] text-gray-500 mt-1">Sonraki seviyeye %28</p>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg text-center">
                  <p className="text-lg font-bold text-green-600">{dealerContext.profile.stats.totalFeedback}</p>
                  <p className="text-[10px] text-gray-600 dark:text-gray-400">Geri Bildirim</p>
                </div>
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center">
                  <p className="text-lg font-bold text-blue-600">{dealerContext.profile.stats.activeUsers}</p>
                  <p className="text-[10px] text-gray-600 dark:text-gray-400">Kullanıcı</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Navigation with Groups */}
      <nav className="relative z-10 flex-1 p-3 space-y-1 overflow-y-auto custom-scrollbar">
        {userType === 'dealer' ? (
          // Grouped menu for dealer
          dealerMenuGroups.map((group, groupIndex) => (
            <div key={group.title} className="mb-4">
              {!isCollapsed && (
                <motion.h3 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: groupIndex * 0.1 }}
                  className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider px-3 mb-2 flex items-center gap-2"
                >
                  <span>{group.title}</span>
                  <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700"></div>
                </motion.h3>
              )}
              {group.items.map((item, index) => {
                const isActive = location.pathname === item.path
                
                return (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (groupIndex * 0.1) + (index * 0.03) }}
                    whileHover={{ x: 5 }}
                  >
                    <Button
                      variant={isActive ? "flat" : "light"}
                      className={`w-full justify-start h-auto py-2.5 ${
                        isActive 
                          ? 'bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300 shadow-md' 
                          : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800'
                      } ${isCollapsed ? 'px-2' : 'px-3'}`}
                      startContent={
                        <item.icon className={`${isCollapsed ? 'w-5 h-5' : 'w-4 h-4'} flex-shrink-0 ${isActive ? 'text-purple-600' : ''}`} />
                      }
                      onClick={() => handleNavigation(item.path)}
                    >
                      {!isCollapsed && (
                        <div className="flex flex-col items-start w-full">
                          <div className="flex items-center justify-between w-full">
                            <span className="text-xs font-semibold">{item.label}</span>
                            <div className="flex items-center space-x-1">
                              {item.count && item.count > 0 && (
                                <Chip size="sm" className="h-5 min-w-[20px] px-1 bg-red-500 text-white">
                                  <span className="text-[10px] font-bold">{item.count}</span>
                                </Chip>
                              )}
                              {item.badge && (
                                <span className={`px-1.5 py-0.5 text-[9px] rounded-full font-bold ${
                                  item.badge === 'Hot'
                                    ? 'bg-gradient-to-r from-orange-400 to-red-500 text-white animate-pulse'
                                    : item.badge === 'Premium'
                                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white animate-pulse shadow-lg'
                                    : item.badge === 'Yeni'
                                    ? 'bg-green-500 text-white'
                                    : item.badge === 'Canlı'
                                    ? 'bg-red-500 text-white animate-pulse'
                                    : 'bg-blue-500 text-white'
                                }`}>
                                  {item.badge}
                                </span>
                              )}
                            </div>
                          </div>
                          {'description' in item && (
                            <span className="text-[10px] text-gray-500 dark:text-gray-500 mt-0.5">
                              {item.description}
                            </span>
                          )}
                        </div>
                      )}
                    </Button>
                  </motion.div>
                )
              })}
            </div>
          ))
        ) : (
          // Regular menu for customer
          menuItems.map((item, index) => {
            const isActive = location.pathname === item.path
            
            return (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                whileHover={{ x: 5 }}
              >
                <Button
                  variant={isActive ? "flat" : "light"}
                  className={`w-full justify-start h-11 ${
                    isActive 
                      ? 'bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800'
                  } ${isCollapsed ? 'px-2' : 'px-3'}`}
                  startContent={
                    <item.icon className={`${isCollapsed ? 'w-5 h-5' : 'w-4 h-4'} ${isActive ? 'text-purple-600' : ''}`} />
                  }
                  onClick={() => handleNavigation(item.path)}
                >
                  {!isCollapsed && (
                    <div className="flex items-center justify-between w-full">
                      <span className="text-sm font-medium">{item.label}</span>
                      <div className="flex items-center space-x-2">
                        {item.badge && (
                          <span className={`px-2 py-1 text-xs rounded-full font-bold ${
                            item.badge === 'Hot'
                              ? 'bg-gradient-to-r from-orange-400 to-red-500 text-white animate-pulse'
                              : item.badge === 'Premium'
                              ? 'bg-gradient-to-r from-yellow-400 via-yellow-500 to-amber-500 text-white animate-pulse shadow-lg'
                              : item.badge === 'New'
                              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                              : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </Button>
              </motion.div>
            )
          })
        )}
      </nav>

      {/* Enhanced AI Engine Status (for dealer) */}
      {userType === 'dealer' && !isCollapsed && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-4 rounded-xl border-2 border-green-200 dark:border-green-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <motion.div 
                  className="w-3 h-3 bg-green-500 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">AI Motoru</p>
                  <p className="text-[10px] text-green-600 font-medium">Aktif & Çalışıyor</p>
                </div>
              </div>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>
            <Progress 
              value={87} 
              size="sm"
              classNames={{
                indicator: "bg-gradient-to-r from-green-400 to-emerald-500"
              }}
            />
            <div className="flex items-center justify-between mt-2">
              <p className="text-[10px] text-gray-600 dark:text-gray-400">
                1,047 geri bildirim işleniyor
              </p>
              <p className="text-[10px] font-bold text-green-600">87%</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-2 mt-3">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="flex items-center gap-1 mb-1">
                <Activity className="w-3 h-3 text-blue-500" />
                <p className="text-[10px] text-gray-600 dark:text-gray-400">Bugün</p>
              </div>
              <p className="text-sm font-bold text-blue-600">47</p>
            </div>
            <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <div className="flex items-center gap-1 mb-1">
                <Star className="w-3 h-3 text-purple-500" />
                <p className="text-[10px] text-gray-600 dark:text-gray-400">Puan</p>
              </div>
              <p className="text-sm font-bold text-purple-600">4.8</p>
            </div>
          </div>
        </div>
      )}

      {/* Logout */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <Button
          variant="light"
          className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 h-11"
          startContent={<LogOut className="w-4 h-4" />}
          onClick={handleLogout}
        >
          {!isCollapsed && <span className="text-sm font-semibold">Çıkış Yap</span>}
        </Button>
      </div>
    </motion.div>

    <style dangerouslySetInnerHTML={{__html: `
      .custom-scrollbar::-webkit-scrollbar {
        width: 6px;
      }
      .custom-scrollbar::-webkit-scrollbar-track {
        background: transparent;
      }
      .custom-scrollbar::-webkit-scrollbar-thumb {
        background: rgba(156, 163, 175, 0.3);
        border-radius: 3px;
      }
      .custom-scrollbar::-webkit-scrollbar-thumb:hover {
        background: rgba(156, 163, 175, 0.5);
      }
    `}} />
    </>
  )
}

export default Sidebar
