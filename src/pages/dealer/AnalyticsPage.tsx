import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardBody, Button, Progress, Select, SelectItem, Chip, Tabs, Tab, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure, Tooltip } from '@nextui-org/react'
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Star,
  Calendar,
  Download,
  RefreshCw,
  Target,
  Activity,
  PieChart,
  LineChart,
  ArrowUp,
  ArrowDown,
  Minus,
  Eye,
  Filter,
  Zap,
  Clock,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  MapPin,
  Smartphone,
  Globe,
  Mail,
  Phone,
  TrendingDown,
  Sparkles,
  Award,
  AlertTriangle,
  CheckCircle,
  XCircle,
  FileText
} from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import StatCard from '../../components/ui/StatCard'
import { useState, useMemo } from 'react'

function AnalyticsPage() {
  const { isOpen: isExportOpen, onOpen: onExportOpen, onClose: onExportClose } = useDisclosure()
  const { isOpen: isCompareOpen, onOpen: onCompareOpen, onClose: onCompareClose } = useDisclosure()
  const [timeRange, setTimeRange] = useState('30d')
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [selectedTab, setSelectedTab] = useState('overview')
  const [compareMode, setCompareMode] = useState(false)

  const stats = [
    {
      title: 'Toplam Geri Bildirim',
      value: '2,847',
      change: '+12%',
      changeType: 'positive' as const,
      icon: BarChart3,
      gradient: 'primary' as const,
      details: 'Bu ay 305 yeni geri bildirim'
    },
    {
      title: 'Aktif Kullanıcılar',
      value: '1,234',
      change: '+8%',
      changeType: 'positive' as const,
      icon: Users,
      gradient: 'secondary' as const,
      details: 'Son 7 gün içinde aktif'
    },
    {
      title: 'Memnuniyet Skoru',
      value: '4.8',
      change: '+0.3',
      changeType: 'positive' as const,
      icon: Star,
      gradient: 'success' as const,
      details: '5 üzerinden ortalama'
    },
    {
      title: 'Yanıt Oranı',
      value: '89%',
      change: '+15%',
      changeType: 'positive' as const,
      icon: TrendingUp,
      gradient: 'tertiary' as const,
      details: '24 saat içinde yanıt'
    }
  ]

  const timeRanges = [
    { key: '7d', label: 'Son 7 Gün' },
    { key: '30d', label: 'Son 30 Gün' },
    { key: '90d', label: 'Son 3 Ay' },
    { key: '1y', label: 'Son 1 Yıl' },
    { key: 'custom', label: 'Özel Tarih' }
  ]

  const categoryData = [
    { name: 'Müşteri Hizmetleri', value: 35, count: 998, color: 'bg-purple-500', trend: '+5%' },
    { name: 'Ürün Kalitesi', value: 28, count: 797, color: 'bg-blue-500', trend: '+12%' },
    { name: 'Teslimat', value: 20, count: 569, color: 'bg-green-500', trend: '-3%' },
    { name: 'Web Sitesi', value: 12, count: 341, color: 'bg-yellow-500', trend: '+8%' },
    { name: 'Destek', value: 5, count: 142, color: 'bg-red-500', trend: '-15%' }
  ]

  const monthlyData = [
    { month: 'Oca', feedback: 180, satisfaction: 4.2, positive: 65, negative: 15, neutral: 20, users: 450 },
    { month: 'Şub', feedback: 220, satisfaction: 4.3, positive: 68, negative: 14, neutral: 18, users: 520 },
    { month: 'Mar', feedback: 280, satisfaction: 4.5, positive: 72, negative: 12, neutral: 16, users: 580 },
    { month: 'Nis', feedback: 320, satisfaction: 4.4, positive: 70, negative: 13, neutral: 17, users: 640 },
    { month: 'May', feedback: 380, satisfaction: 4.6, positive: 75, negative: 10, neutral: 15, users: 720 },
    { month: 'Haz', feedback: 420, satisfaction: 4.7, positive: 78, negative: 9, neutral: 13, users: 800 },
    { month: 'Tem', feedback: 450, satisfaction: 4.8, positive: 80, negative: 8, neutral: 12, users: 850 },
    { month: 'Ağu', feedback: 480, satisfaction: 4.8, positive: 82, negative: 7, neutral: 11, users: 920 },
    { month: 'Eyl', feedback: 520, satisfaction: 4.9, positive: 85, negative: 6, neutral: 9, users: 1000 },
    { month: 'Eki', feedback: 580, satisfaction: 4.8, positive: 83, negative: 7, neutral: 10, users: 1100 },
    { month: 'Kas', feedback: 620, satisfaction: 4.9, positive: 86, negative: 5, neutral: 9, users: 1180 },
    { month: 'Ara', feedback: 680, satisfaction: 4.8, positive: 84, negative: 6, neutral: 10, users: 1234 }
  ]

  const topIssues = [
    { issue: 'Mobil uygulama performansı', count: 45, trend: '+23%', type: 'negative', severity: 'high', resolved: 12 },
    { issue: 'Teslimat gecikmeleri', count: 32, trend: '-15%', type: 'positive', severity: 'medium', resolved: 28 },
    { issue: 'Ödeme sorunları', count: 28, trend: '+8%', type: 'negative', severity: 'high', resolved: 15 },
    { issue: 'Ürün stok durumu', count: 24, trend: '-5%', type: 'positive', severity: 'low', resolved: 20 },
    { issue: 'Müşteri destek yanıtı', count: 18, trend: '-12%', type: 'positive', severity: 'medium', resolved: 16 }
  ]

  const locationData = [
    { city: 'İstanbul', feedback: 847, satisfaction: 4.9, users: 1234, growth: '+15%' },
    { city: 'Ankara', feedback: 456, satisfaction: 4.7, users: 678, growth: '+12%' },
    { city: 'İzmir', feedback: 389, satisfaction: 4.8, users: 543, growth: '+18%' },
    { city: 'Antalya', feedback: 234, satisfaction: 4.6, users: 321, growth: '+22%' },
    { city: 'Bursa', feedback: 198, satisfaction: 4.7, users: 289, growth: '+8%' }
  ]

  const deviceData = [
    { device: 'Mobil', percentage: 68, count: 1937, color: 'from-blue-500 to-cyan-500' },
    { device: 'Desktop', percentage: 24, count: 683, color: 'from-purple-500 to-pink-500' },
    { device: 'Tablet', percentage: 8, count: 227, color: 'from-green-500 to-emerald-500' }
  ]

  const channelData = [
    { channel: 'QR Kod', count: 1245, percentage: 44, icon: Globe, color: 'text-blue-500' },
    { channel: 'Web Sitesi', count: 854, percentage: 30, icon: Globe, color: 'text-purple-500' },
    { channel: 'Mobil App', count: 512, percentage: 18, icon: Smartphone, color: 'text-green-500' },
    { channel: 'E-posta', count: 168, percentage: 6, icon: Mail, color: 'text-yellow-500' },
    { channel: 'Telefon', count: 68, percentage: 2, icon: Phone, color: 'text-red-500' }
  ]

  const hourlyActivity = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i.toString().padStart(2, '0')}:00`,
    activity: Math.floor(Math.random() * 100) + 20,
    peak: i >= 9 && i <= 17
  }))

  const weeklyComparison = {
    thisWeek: { feedback: 245, satisfaction: 4.8, resolved: 218, avgResponse: 2.3 },
    lastWeek: { feedback: 198, satisfaction: 4.6, resolved: 175, avgResponse: 3.1 }
  }

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setIsRefreshing(false)
      alert('✅ Veriler güncellendi!')
    }, 2000)
  }

  const handleExport = (format: string) => {
    const data = {
      timeRange,
      stats,
      categoryData,
      monthlyData,
      topIssues,
      locationData,
      generatedAt: new Date().toISOString()
    }
    
    const jsonData = JSON.stringify(data, null, 2)
    const blob = new Blob([jsonData], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `analitik-rapor-${new Date().toISOString().split('T')[0]}.${format}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    alert(`✅ Rapor ${format.toUpperCase()} formatında indirildi!`)
    onExportClose()
  }

  const sentimentData = useMemo(() => {
    const latest = monthlyData[monthlyData.length - 1]
    return {
      positive: { count: latest.positive, percentage: latest.positive },
      neutral: { count: latest.neutral, percentage: latest.neutral },
      negative: { count: latest.negative, percentage: latest.negative }
    }
  }, [])

  const getTrendIcon = (trend: string) => {
    if (trend.startsWith('+')) return <ArrowUp className="w-4 h-4 text-green-500" />
    if (trend.startsWith('-')) return <ArrowDown className="w-4 h-4 text-red-500" />
    return <Minus className="w-4 h-4 text-gray-500" />
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="Analitik Panosu" 
          subtitle="Kapsamlı geri bildirim analizi ve içgörüler"
          userType="dealer" 
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header Controls */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="border-2 border-purple-200 dark:border-purple-800 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                <CardBody className="p-6">
                  <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-xl">
                        <BarChart3 className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Gelişmiş Analitik 📊</h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Gerçek zamanlı veri analizi ve raporlama</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Select
                        placeholder="Zaman Aralığı"
                        className="max-w-[180px]"
                        variant="bordered"
                        selectedKeys={[timeRange]}
                        onChange={(e) => setTimeRange(e.target.value)}
                        startContent={<Calendar className="w-4 h-4 text-gray-400" />}
                      >
                        {timeRanges.map((range) => (
                          <SelectItem key={range.key} value={range.key}>
                            {range.label}
                          </SelectItem>
                        ))}
                      </Select>

                      <Button
                        variant="bordered"
                        startContent={<RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />}
                        onPress={handleRefresh}
                        isLoading={isRefreshing}
                      >
                        Yenile
                      </Button>

                      <Button
                        variant="bordered"
                        startContent={<Filter className="w-4 h-4" />}
                        onPress={onCompareOpen}
                      >
                        Karşılaştır
                      </Button>

                      <Button
                        className="bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                        startContent={<Download className="w-4 h-4" />}
                        onPress={onExportOpen}
                      >
                        Dışa Aktar
                      </Button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <Tooltip content={stat.details}>
                    <div>
                      <StatCard {...stat} />
                    </div>
                  </Tooltip>
                </motion.div>
              ))}
            </div>

            {/* Tabs for Different Views */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card>
                <CardBody className="p-0">
                  <Tabs
                    selectedKey={selectedTab}
                    onSelectionChange={(key) => setSelectedTab(key as string)}
                    variant="underlined"
                    classNames={{
                      tabList: "gap-6 w-full relative rounded-none p-4 border-b border-divider",
                      cursor: "w-full bg-gradient-to-r from-purple-500 to-pink-500",
                      tab: "max-w-fit px-4 h-12",
                      tabContent: "group-data-[selected=true]:text-purple-600"
                    }}
                  >
                    <Tab key="overview" title={
                      <div className="flex items-center gap-2">
                        <Eye className="w-4 h-4" />
                        <span>Genel Bakış</span>
                      </div>
                    } />
                    <Tab key="trends" title={
                      <div className="flex items-center gap-2">
                        <LineChart className="w-4 h-4" />
                        <span>Trendler</span>
                      </div>
                    } />
                    <Tab key="geography" title={
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>Coğrafya</span>
                      </div>
                    } />
                    <Tab key="performance" title={
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        <span>Performans</span>
                      </div>
                    } />
                  </Tabs>
                </CardBody>
              </Card>
            </motion.div>

            {/* Overview Tab Content */}
            <AnimatePresence mode="wait">
              {selectedTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  {/* Sentiment Analysis */}
                  <Card className="border-2 border-blue-200 dark:border-blue-800">
                    <CardBody className="p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                          <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Duygu Analizi 🎭</h3>
                          <p className="text-sm text-gray-500">Bu ayki genel müşteri duygusu</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          className="p-6 bg-green-50 dark:bg-green-900/20 rounded-xl border-2 border-green-200 dark:border-green-800"
                        >
                          <ThumbsUp className="w-8 h-8 text-green-500 mb-3" />
                          <p className="text-3xl font-bold text-green-600 mb-1">{sentimentData.positive.count}%</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Pozitif</p>
                          <Progress value={sentimentData.positive.percentage} color="success" size="sm" className="mt-2" />
                        </motion.div>

                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          className="p-6 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border-2 border-yellow-200 dark:border-yellow-800"
                        >
                          <MessageSquare className="w-8 h-8 text-yellow-500 mb-3" />
                          <p className="text-3xl font-bold text-yellow-600 mb-1">{sentimentData.neutral.count}%</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Nötr</p>
                          <Progress value={sentimentData.neutral.percentage} color="warning" size="sm" className="mt-2" />
                        </motion.div>

                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          className="p-6 bg-red-50 dark:bg-red-900/20 rounded-xl border-2 border-red-200 dark:border-red-800"
                        >
                          <ThumbsDown className="w-8 h-8 text-red-500 mb-3" />
                          <p className="text-3xl font-bold text-red-600 mb-1">{sentimentData.negative.count}%</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Negatif</p>
                          <Progress value={sentimentData.negative.percentage} color="danger" size="sm" className="mt-2" />
                        </motion.div>
                      </div>
                    </CardBody>
                  </Card>

                  {/* Charts Row */}
                  <div className="grid lg:grid-cols-2 gap-6">
                    {/* Category Distribution */}
                    <Card className="border-2 border-purple-200 dark:border-purple-800">
                      <CardBody className="p-6">
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                              <PieChart className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                Kategori Dağılımı 📊
                              </h3>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                Kategoriye göre geri bildirimler
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          {categoryData.map((category, index) => (
                            <motion.div
                              key={category.name}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              whileHover={{ scale: 1.02, x: 5 }}
                              className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl"
                            >
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-3">
                                  <div className={`w-3 h-3 rounded-full ${category.color}`} />
                                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                    {category.name}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-bold text-gray-900 dark:text-white">
                                    {category.count}
                                  </span>
                                  <Chip size="sm" variant="flat" color={category.trend.startsWith('+') ? 'success' : 'danger'}>
                                    {category.trend}
                                  </Chip>
                                </div>
                              </div>
                              <Progress 
                                value={category.value} 
                                className="h-2"
                                color="secondary"
                              />
                              <p className="text-xs text-gray-500 mt-1">%{category.value} toplam içinde</p>
                            </motion.div>
                          ))}
                        </div>
                      </CardBody>
                    </Card>

                    {/* Device & Channel Stats */}
                    <div className="space-y-6">
                      {/* Device Distribution */}
                      <Card className="border-2 border-blue-200 dark:border-blue-800">
                        <CardBody className="p-6">
                          <div className="flex items-center gap-3 mb-4">
                            <Smartphone className="w-6 h-6 text-blue-500" />
                            <div>
                              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Cihaz Dağılımı 📱</h3>
                              <p className="text-xs text-gray-500">Kullanılan cihaz türleri</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                            {deviceData.map((device, i) => (
                              <motion.div
                                key={device.device}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1, type: 'spring' }}
                                whileHover={{ scale: 1.1 }}
                                className={`p-4 bg-gradient-to-br ${device.color} rounded-xl text-white text-center`}
                              >
                                <p className="text-2xl font-bold mb-1">{device.percentage}%</p>
                                <p className="text-xs opacity-90">{device.device}</p>
                                <p className="text-[10px] opacity-75 mt-1">{device.count}</p>
                              </motion.div>
                            ))}
                          </div>
                        </CardBody>
                      </Card>

                      {/* Channel Distribution */}
                      <Card className="border-2 border-green-200 dark:border-green-800">
                        <CardBody className="p-6">
                          <div className="flex items-center gap-3 mb-4">
                            <Globe className="w-6 h-6 text-green-500" />
                            <div>
                              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Kanal Dağılımı 🌐</h3>
                              <p className="text-xs text-gray-500">Geri bildirim kaynakları</p>
                            </div>
                          </div>
                          <div className="space-y-3">
                            {channelData.map((channel, i) => {
                              const Icon = channel.icon
                              return (
                                <motion.div
                                  key={channel.channel}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: i * 0.05 }}
                                  className="flex items-center gap-3"
                                >
                                  <Icon className={`w-5 h-5 ${channel.color}`} />
                                  <div className="flex-1">
                                    <div className="flex items-center justify-between mb-1">
                                      <span className="text-sm font-medium">{channel.channel}</span>
                                      <span className="text-xs text-gray-500">{channel.count} ({channel.percentage}%)</span>
                                    </div>
                                    <Progress value={channel.percentage} size="sm" color="success" />
                                  </div>
                                </motion.div>
                              )
                            })}
                          </div>
                        </CardBody>
                      </Card>
                    </div>
                  </div>

                  {/* Top Issues */}
                  <Card className="border-2 border-red-200 dark:border-red-800">
                    <CardBody className="p-6">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center">
                            <Target className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                              En Çok Bildirilen Sorunlar 🎯
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              Dikkat gerektiren konular
                            </p>
                          </div>
                        </div>
                        <Button size="sm" variant="bordered">Tümünü Gör</Button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {topIssues.map((issue, index) => (
                          <motion.div
                            key={issue.issue}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            className="p-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all"
                          >
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="font-medium text-gray-900 dark:text-white">
                                    {issue.issue}
                                  </h4>
                                  <Chip 
                                    size="sm" 
                                    color={
                                      issue.severity === 'high' ? 'danger' : 
                                      issue.severity === 'medium' ? 'warning' : 
                                      'success'
                                    }
                                    variant="flat"
                                  >
                                    {issue.severity === 'high' ? 'Yüksek' : issue.severity === 'medium' ? 'Orta' : 'Düşük'}
                                  </Chip>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                  <span>{issue.count} rapor</span>
                                  <span>•</span>
                                  <span>{issue.resolved} çözüldü</span>
                                </div>
                              </div>
                              <div className={`flex items-center gap-1 text-sm font-medium ${
                                issue.type === 'positive' ? 'text-green-600' : 'text-red-600'
                              }`}>
                                {getTrendIcon(issue.trend)}
                                {issue.trend}
                              </div>
                            </div>
                            <Progress 
                              value={(issue.resolved / issue.count) * 100}
                              color={issue.type === 'positive' ? 'success' : 'danger'}
                              size="sm"
                            />
                            <p className="text-xs text-gray-500 mt-1">
                              %{Math.round((issue.resolved / issue.count) * 100)} çözüm oranı
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>
              )}

              {/* Trends Tab Content */}
              {selectedTab === 'trends' && (
                <motion.div
                  key="trends"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  {/* Monthly Trends */}
                  <Card className="border-2 border-blue-200 dark:border-blue-800">
                    <CardBody className="p-6">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                            <LineChart className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                              Aylık Trendler 📈
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              Geri bildirim hacmi ve memnuniyet skoru
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {monthlyData.map((data, index) => (
                          <motion.div
                            key={data.month}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.01, backgroundColor: 'rgba(147, 51, 234, 0.05)' }}
                            className="flex items-center gap-4 p-3 rounded-lg"
                          >
                            <div className="w-16 text-sm font-bold text-gray-700 dark:text-gray-300">
                              {data.month}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  {data.feedback} geri bildirim
                                </span>
                                <div className="flex items-center gap-4">
                                  <span className="text-sm font-bold text-yellow-600">
                                    ⭐ {data.satisfaction}
                                  </span>
                                  <span className="text-sm text-gray-500">
                                    {data.users} kullanıcı
                                  </span>
                                </div>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                                <Progress 
                                  value={(data.feedback / 700) * 100}
                                  size="sm"
                                  color="primary"
                                  label="Hacim"
                                  className="max-w-full"
                                />
                                <Progress 
                                  value={(data.satisfaction / 5) * 100}
                                  size="sm"
                                  color="warning"
                                  label="Memnuniyet"
                                  className="max-w-full"
                                />
                                <Progress 
                                  value={(data.users / 1300) * 100}
                                  size="sm"
                                  color="success"
                                  label="Kullanıcılar"
                                  className="max-w-full"
                                />
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </CardBody>
                  </Card>

                  {/* Hourly Activity Heat Map */}
                  <Card className="border-2 border-purple-200 dark:border-purple-800">
                    <CardBody className="p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <Clock className="w-6 h-6 text-purple-500" />
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Saatlik Aktivite Haritası 🕐</h3>
                          <p className="text-sm text-gray-500">24 saatlik aktivite dağılımı</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-12 gap-2">
                        {hourlyActivity.map((hour, i) => (
                          <Tooltip key={i} content={`${hour.hour}: ${hour.activity} aktivite`}>
                            <motion.div
                              initial={{ opacity: 0, scale: 0 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: i * 0.02 }}
                              whileHover={{ scale: 1.2, zIndex: 10 }}
                              className={`aspect-square rounded-lg cursor-pointer ${
                                hour.activity > 80 ? 'bg-purple-600' :
                                hour.activity > 60 ? 'bg-purple-400' :
                                hour.activity > 40 ? 'bg-purple-300' :
                                'bg-purple-100 dark:bg-purple-900/30'
                              }`}
                            />
                          </Tooltip>
                        ))}
                      </div>
                      <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
                        <span>00:00</span>
                        <span>06:00</span>
                        <span>12:00</span>
                        <span>18:00</span>
                        <span>23:00</span>
                      </div>
                      <div className="flex items-center justify-center gap-4 mt-4">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded bg-purple-100 dark:bg-purple-900/30"></div>
                          <span className="text-xs">Düşük</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded bg-purple-400"></div>
                          <span className="text-xs">Orta</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded bg-purple-600"></div>
                          <span className="text-xs">Yüksek</span>
                        </div>
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>
              )}

              {/* Geography Tab Content */}
              {selectedTab === 'geography' && (
                <motion.div
                  key="geography"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <Card className="border-2 border-green-200 dark:border-green-800">
                    <CardBody className="p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <MapPin className="w-6 h-6 text-green-500" />
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Şehir Bazlı Analiz 🏙️</h3>
                          <p className="text-sm text-gray-500">Coğrafi dağılım ve performans</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {locationData.map((location, index) => (
                          <motion.div
                            key={location.city}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.05, y: -5 }}
                            className="p-5 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border-2 border-green-200 dark:border-green-800"
                          >
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="text-lg font-bold text-gray-900 dark:text-white">{location.city}</h4>
                              <Chip size="sm" color="success" variant="flat">{location.growth}</Chip>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
                              <div className="text-center">
                                <p className="text-2xl font-bold text-green-600">{location.feedback}</p>
                                <p className="text-xs text-gray-500">Geri Bildirim</p>
                              </div>
                              <div className="text-center">
                                <p className="text-2xl font-bold text-yellow-600">{location.satisfaction}⭐</p>
                                <p className="text-xs text-gray-500">Memnuniyet</p>
                              </div>
                              <div className="text-center">
                                <p className="text-2xl font-bold text-blue-600">{location.users}</p>
                                <p className="text-xs text-gray-500">Kullanıcı</p>
                              </div>
                            </div>
                            <Progress 
                              value={(location.feedback / 1000) * 100}
                              color="success"
                              size="sm"
                            />
                          </motion.div>
                        ))}
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>
              )}

              {/* Performance Tab Content */}
              {selectedTab === 'performance' && (
                <motion.div
                  key="performance"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  {/* Weekly Comparison */}
                  <Card className="border-2 border-yellow-200 dark:border-yellow-800">
                    <CardBody className="p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <Award className="w-6 h-6 text-yellow-500" />
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Haftalık Karşılaştırma 📊</h3>
                          <p className="text-sm text-gray-500">Bu hafta vs Geçen hafta</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl">
                          <h4 className="font-bold text-sm text-gray-500 mb-4">BU HAFTA</h4>
                          <div className="space-y-4">
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm">Geri Bildirim</span>
                                <span className="text-2xl font-bold text-blue-600">{weeklyComparison.thisWeek.feedback}</span>
                              </div>
                              <Progress value={100} color="primary" size="sm" />
                            </div>
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm">Çözülen</span>
                                <span className="text-2xl font-bold text-green-600">{weeklyComparison.thisWeek.resolved}</span>
                              </div>
                              <Progress value={(weeklyComparison.thisWeek.resolved / weeklyComparison.thisWeek.feedback) * 100} color="success" size="sm" />
                            </div>
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm">Ortalama Yanıt</span>
                                <span className="text-2xl font-bold text-purple-600">{weeklyComparison.thisWeek.avgResponse}s</span>
                              </div>
                              <Progress value={80} color="secondary" size="sm" />
                            </div>
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm">Memnuniyet</span>
                                <span className="text-2xl font-bold text-yellow-600">{weeklyComparison.thisWeek.satisfaction}⭐</span>
                              </div>
                              <Progress value={(weeklyComparison.thisWeek.satisfaction / 5) * 100} color="warning" size="sm" />
                            </div>
                          </div>
                        </div>

                        <div className="p-6 bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-800 dark:to-slate-800 rounded-xl">
                          <h4 className="font-bold text-sm text-gray-500 mb-4">GEÇEN HAFTA</h4>
                          <div className="space-y-4 opacity-70">
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm">Geri Bildirim</span>
                                <div className="flex items-center gap-2">
                                  <span className="text-2xl font-bold text-gray-600">{weeklyComparison.lastWeek.feedback}</span>
                                  <ArrowUp className="w-4 h-4 text-green-500" />
                                  <span className="text-xs text-green-500">+24%</span>
                                </div>
                              </div>
                              <Progress value={81} color="default" size="sm" />
                            </div>
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm">Çözülen</span>
                                <div className="flex items-center gap-2">
                                  <span className="text-2xl font-bold text-gray-600">{weeklyComparison.lastWeek.resolved}</span>
                                  <ArrowUp className="w-4 h-4 text-green-500" />
                                  <span className="text-xs text-green-500">+25%</span>
                                </div>
                              </div>
                              <Progress value={(weeklyComparison.lastWeek.resolved / weeklyComparison.lastWeek.feedback) * 100} color="default" size="sm" />
                            </div>
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm">Ortalama Yanıt</span>
                                <div className="flex items-center gap-2">
                                  <span className="text-2xl font-bold text-gray-600">{weeklyComparison.lastWeek.avgResponse}s</span>
                                  <ArrowDown className="w-4 h-4 text-green-500" />
                                  <span className="text-xs text-green-500">-26%</span>
                                </div>
                              </div>
                              <Progress value={65} color="default" size="sm" />
                            </div>
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm">Memnuniyet</span>
                                <div className="flex items-center gap-2">
                                  <span className="text-2xl font-bold text-gray-600">{weeklyComparison.lastWeek.satisfaction}⭐</span>
                                  <ArrowUp className="w-4 h-4 text-green-500" />
                                  <span className="text-xs text-green-500">+4%</span>
                                </div>
                              </div>
                              <Progress value={(weeklyComparison.lastWeek.satisfaction / 5) * 100} color="default" size="sm" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardBody>
                  </Card>

                  {/* KPI Dashboard */}
                  <Card className="border-2 border-green-200 dark:border-green-800">
                    <CardBody className="p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <Activity className="w-6 h-6 text-green-500" />
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white">KPI Dashboard 🎯</h3>
                          <p className="text-sm text-gray-500">Ana performans göstergeleri</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <motion.div whileHover={{ scale: 1.05 }} className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border-2 border-green-200">
                          <CheckCircle className="w-8 h-8 text-green-500 mb-2" />
                          <p className="text-xs text-gray-500 mb-1">Çözüm Oranı</p>
                          <p className="text-3xl font-bold text-green-600">94%</p>
                          <Progress value={94} color="success" size="sm" className="mt-2" />
                        </motion.div>

                        <motion.div whileHover={{ scale: 1.05 }} className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border-2 border-blue-200">
                          <Clock className="w-8 h-8 text-blue-500 mb-2" />
                          <p className="text-xs text-gray-500 mb-1">Yanıt Süresi</p>
                          <p className="text-3xl font-bold text-blue-600">2.3s</p>
                          <Progress value={85} color="primary" size="sm" className="mt-2" />
                        </motion.div>

                        <motion.div whileHover={{ scale: 1.05 }} className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl border-2 border-purple-200">
                          <Star className="w-8 h-8 text-purple-500 mb-2" />
                          <p className="text-xs text-gray-500 mb-1">Memnuniyet</p>
                          <p className="text-3xl font-bold text-purple-600">4.8</p>
                          <Progress value={96} color="secondary" size="sm" className="mt-2" />
                        </motion.div>

                        <motion.div whileHover={{ scale: 1.05 }} className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl border-2 border-orange-200">
                          <TrendingUp className="w-8 h-8 text-orange-500 mb-2" />
                          <p className="text-xs text-gray-500 mb-1">Büyüme</p>
                          <p className="text-3xl font-bold text-orange-600">+12%</p>
                          <Progress value={112} color="warning" size="sm" className="mt-2" />
                        </motion.div>
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Export Modal */}
            <Modal isOpen={isExportOpen} onClose={onExportClose}>
              <ModalContent>
                <ModalHeader>
                  <div className="flex items-center gap-3">
                    <Download className="w-6 h-6 text-purple-500" />
                    <span>Rapor Dışa Aktar 📥</span>
                  </div>
                </ModalHeader>
                <ModalBody>
                  <p className="mb-4">Analitik raporunuzu hangi formatta indirmek istersiniz?</p>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      className="h-20"
                      variant="bordered"
                      onPress={() => handleExport('json')}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <FileText className="w-6 h-6" />
                        <span>JSON</span>
                      </div>
                    </Button>
                    <Button
                      className="h-20"
                      variant="bordered"
                      onPress={() => handleExport('csv')}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <BarChart3 className="w-6 h-6" />
                        <span>CSV</span>
                      </div>
                    </Button>
                    <Button
                      className="h-20"
                      variant="bordered"
                      onPress={() => handleExport('pdf')}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <FileText className="w-6 h-6" />
                        <span>PDF</span>
                      </div>
                    </Button>
                    <Button
                      className="h-20"
                      variant="bordered"
                      onPress={() => handleExport('xlsx')}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <BarChart3 className="w-6 h-6" />
                        <span>Excel</span>
                      </div>
                    </Button>
                  </div>
                </ModalBody>
                <ModalFooter>
                  <Button variant="light" onPress={onExportClose}>
                    İptal
                  </Button>
                </ModalFooter>
              </ModalContent>
            </Modal>

            {/* Compare Modal */}
            <Modal isOpen={isCompareOpen} onClose={onCompareClose}>
              <ModalContent>
                <ModalHeader>
                  <div className="flex items-center gap-3">
                    <Filter className="w-6 h-6 text-blue-500" />
                    <span>Dönem Karşılaştır 📊</span>
                  </div>
                </ModalHeader>
                <ModalBody>
                  <p className="mb-4">Hangi dönemleri karşılaştırmak istersiniz?</p>
                  <div className="space-y-4">
                    <Select label="İlk Dönem" defaultSelectedKeys={['30d']}>
                      {timeRanges.map((range) => (
                        <SelectItem key={range.key}>{range.label}</SelectItem>
                      ))}
                    </Select>
                    <Select label="İkinci Dönem" defaultSelectedKeys={['7d']}>
                      {timeRanges.map((range) => (
                        <SelectItem key={range.key}>{range.label}</SelectItem>
                      ))}
                    </Select>
                  </div>
                </ModalBody>
                <ModalFooter>
                  <Button variant="light" onPress={onCompareClose}>
                    İptal
                  </Button>
                  <Button 
                    color="primary"
                    onPress={() => {
                      alert('✅ Karşılaştırma raporu hazırlanıyor!')
                      onCompareClose()
                    }}
                  >
                    Karşılaştır
                  </Button>
                </ModalFooter>
              </ModalContent>
            </Modal>
          </div>
        </main>
      </div>
    </div>
  )
}

export default AnalyticsPage
