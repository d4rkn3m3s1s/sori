import { motion } from 'framer-motion'
import { Card, CardBody, Button, Chip, Progress, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure, Textarea, Select, SelectItem } from '@nextui-org/react'
import { 
  Brain, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle,
  Lightbulb,
  Target,
  Zap,
  BarChart3,
  MessageSquare,
  Users,
  RefreshCw,
  Download,
  Settings,
  Play,
  Pause,
  Eye,
  Sparkles
} from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import StatCard from '../../components/ui/StatCard'
import GradientCard from '../../components/ui/GradientCard'
import { useState } from 'react'

function AIInsightsPage() {
  const { isOpen: isConfigOpen, onOpen: onConfigOpen, onClose: onConfigClose } = useDisclosure()
  const { isOpen: isDetailOpen, onOpen: onDetailOpen, onClose: onDetailClose } = useDisclosure()
  const { isOpen: isActionOpen, onOpen: onActionOpen, onClose: onActionClose } = useDisclosure()
  const [selectedInsight, setSelectedInsight] = useState<any>(null)
  const [isRetraining, setIsRetraining] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [actionNote, setActionNote] = useState('')
  const [actionType, setActionType] = useState('')
  const stats = [
    {
      title: 'AI Tahminleri',
      value: '127',
      change: '+23%',
      changeType: 'positive' as const,
      icon: Brain,
      gradient: 'primary' as const
    },
    {
      title: 'Doğruluk Oranı',
      value: '%94.2',
      change: '+2.1%',
      changeType: 'positive' as const,
      icon: Target,
      gradient: 'success' as const
    },
    {
      title: 'Üretilen İçgörüler',
      value: '45',
      change: '+18%',
      changeType: 'positive' as const,
      icon: Lightbulb,
      gradient: 'secondary' as const
    },
    {
      title: 'Alınan Aksiyonlar',
      value: '32',
      change: '+12%',
      changeType: 'positive' as const,
      icon: CheckCircle,
      gradient: 'tertiary' as const
    }
  ]

  const handleRetrain = () => {
    setIsRetraining(true)
    setTimeout(() => {
      setIsRetraining(false)
      alert('✅ AI Modeli başarıyla yeniden eğitildi!')
    }, 3000)
  }

  const handleExport = () => {
    setIsExporting(true)
    setTimeout(() => {
      const data = JSON.stringify(aiInsights, null, 2)
      const blob = new Blob([data], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `ai-insights-${new Date().toISOString().split('T')[0]}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      setIsExporting(false)
    }, 1000)
  }

  const handleViewDetails = (insight: any) => {
    setSelectedInsight(insight)
    onDetailOpen()
  }

  const handleTakeAction = (insight: any) => {
    setSelectedInsight(insight)
    setActionNote('')
    setActionType('')
    onActionOpen()
  }

  const handleSubmitAction = () => {
    if (actionType && actionNote) {
      alert(`✅ Aksiyon alındı!\n\nTip: ${actionType}\nNot: ${actionNote}`)
      onActionClose()
      setActionNote('')
      setActionType('')
    } else {
      alert('⚠️ Lütfen aksiyon tipi ve not giriniz!')
    }
  }

  const aiInsights = [
    {
      id: 1,
      type: 'trend',
      priority: 'high',
      title: 'Mobil Performans Sorunları Artışta',
      description: 'AI, geçen hafta mobil uygulama performans şikayetlerinde %23 artış tespit etti. Bu trend hızlanıyor ve acil dikkat gerektiriyor.',
      confidence: 94,
      impact: 'Yüksek',
      category: 'Performans',
      recommendations: [
        'Mobil uygulama yüklenme sürelerini optimize edin',
        'Son uygulama güncellemelerini performans gerilemeleri için inceleyin',
        'Performans izleme araçlarını uygulayın'
      ],
      status: 'Aktif',
      createdAt: '2 saat önce'
    },
    {
      id: 2,
      type: 'positive',
      priority: 'medium',
      title: 'Müşteri Destek Memnuniyeti Artıyor',
      description: 'Son eğitim girişimlerinin ardından müşteri destek memnuniyeti %15 arttı. AI, sürekli iyileşme öngörüyor.',
      confidence: 87,
      impact: 'Orta',
      category: 'Destek',
      recommendations: [
        'Mevcut eğitim programlarına devam edin',
        'Başarılı uygulamaları diğer ekiplere genişletin',
        'Memnuniyet metriklerini yakından izleyin'
      ],
      status: 'İzleniyor',
      createdAt: '4 saat önce'
    },
    {
      id: 3,
      type: 'prediction',
      priority: 'medium',
      title: 'Mevsimsel Talep Tahmini',
      description: 'AI, geçmiş paternler ve mevcut trendlere dayanarak yaklaşan tatil sezonunda geri bildirim hacminde %35 artış öngörüyor.',
      confidence: 91,
      impact: 'Orta',
      category: 'Planlama',
      recommendations: [
        'Müşteri destek ekibini ölçeklendirin',
        'Ek QR kodları hazırlayın',
        'Otomatik yanıt sistemlerini uygulayın'
      ],
      status: 'Planlanıyor',
      createdAt: '6 saat önce'
    },
    {
      id: 4,
      type: 'anomaly',
      priority: 'low',
      title: 'Olağandışı Geri Bildirim Paterni Tespit Edildi',
      description: 'Belirli bir ürün kategorisi için pozitif yorumlarda olağandışı bir artış tespit edildi. Bu, başarılı bir pazarlama kampanyası veya ürün iyileştirmesi göstergesi olabilir.',
      confidence: 78,
      impact: 'Düşük',
      category: 'Ürün',
      recommendations: [
        'Pozitif geri bildirimlerin nedenini araştırın',
        'Başarılı uygulamaları belgeleyin',
        'Diğer ürünler için tekrarlamayı düşünün'
      ],
      status: 'Araştırılıyor',
      createdAt: '1 gün önce'
    }
  ]

  const aiModels = [
    {
      name: 'Duygu Analizi',
      status: 'active',
      accuracy: 96.2,
      lastTrained: '2 gün önce',
      predictions: 1247
    },
    {
      name: 'Trend Tespiti',
      status: 'active',
      accuracy: 89.7,
      lastTrained: '1 hafta önce',
      predictions: 89
    },
    {
      name: 'Anomali Tespiti',
      status: 'training',
      accuracy: 92.1,
      lastTrained: '3 gün önce',
      predictions: 156
    },
    {
      name: 'Tahminsel Analitik',
      status: 'active',
      accuracy: 87.4,
      lastTrained: '5 gün önce',
      predictions: 234
    }
  ]

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'trend': return TrendingUp
      case 'positive': return CheckCircle
      case 'prediction': return Brain
      case 'anomaly': return AlertTriangle
      default: return Lightbulb
    }
  }

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'trend': return 'warning'
      case 'positive': return 'success'
      case 'prediction': return 'primary'
      case 'anomaly': return 'danger'
      default: return 'default'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'danger'
      case 'medium': return 'warning'
      case 'low': return 'success'
      default: return 'default'
    }
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="AI İçgörüler" 
          subtitle="Yapay zeka destekli geri bildirim analizi"
          userType="dealer" 
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* AI Engine Status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <GradientCard gradient="primary">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center animate-pulse">
                      <Brain className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                        AI Motor Durumu 🤖
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400">
                        Gerçek zamanlı 1,047 geri bildirim işleniyor
                      </p>
                      <div className="flex items-center space-x-4 mt-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">Aktif</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Zap className="w-4 h-4 text-yellow-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">Yüksek Performans</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="bordered"
                      startContent={<Settings className="w-4 h-4" />}
                      className="border-white/20 text-gray-700 hover:bg-white/10"
                      onPress={onConfigOpen}
                    >
                      Yapılandır
                    </Button>
                    <Button
                      variant="bordered"
                      startContent={<RefreshCw className={`w-4 h-4 ${isRetraining ? 'animate-spin' : ''}`} />}
                      className="border-white/20 text-gray-700 hover:bg-white/10"
                      onPress={handleRetrain}
                      isLoading={isRetraining}
                    >
                      {isRetraining ? 'Eğitiliyor...' : 'Yeniden Eğit'}
                    </Button>
                  </div>
                </div>
              </GradientCard>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <StatCard {...stat} />
                </motion.div>
              ))}
            </div>

            {/* Main Content */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* AI Insights */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="lg:col-span-2"
              >
                <Card>
                  <CardBody className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                          <Lightbulb className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Son AI İçgörüler 💡
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Geri bildirim verilerinizden gerçek zamanlı zeka
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Chip
                          size="sm"
                          className="bg-green-100 text-green-800"
                          startContent={<div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />}
                        >
                          Canlı
                        </Chip>
                        <Button
                          size="sm"
                          variant="light"
                          startContent={<Download className="w-4 h-4" />}
                          onPress={handleExport}
                          isLoading={isExporting}
                        >
                          {isExporting ? 'İndiriliyor...' : 'Dışa Aktar'}
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {aiInsights.map((insight, index) => {
                        const IconComponent = getInsightIcon(insight.type)
                        return (
                          <motion.div
                            key={insight.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-md transition-shadow"
                          >
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex items-start space-x-4">
                                <div className={`p-3 rounded-lg ${
                                  insight.type === 'trend' ? 'bg-yellow-100 text-yellow-600' :
                                  insight.type === 'positive' ? 'bg-green-100 text-green-600' :
                                  insight.type === 'prediction' ? 'bg-blue-100 text-blue-600' :
                                  'bg-red-100 text-red-600'
                                }`}>
                                  <IconComponent className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center space-x-3 mb-2">
                                    <h4 className="font-semibold text-gray-900 dark:text-white">
                                      {insight.title}
                                    </h4>
                                    <Chip 
                                      size="sm" 
                                      color={getPriorityColor(insight.priority)}
                                      variant="flat"
                                    >
                                      {insight.priority}
                                    </Chip>
                                    <Chip size="sm" className="bg-gray-100 text-gray-800">
                                      {insight.category}
                                    </Chip>
                                  </div>
                                  <p className="text-gray-600 dark:text-gray-400 mb-3">
                                    {insight.description}
                                  </p>
                                  
                                  <div className="flex items-center space-x-6 mb-4">
                                    <div className="flex items-center space-x-2">
                                      <span className="text-sm text-gray-500">Güven:</span>
                                      <div className="flex items-center space-x-2">
                                        <Progress 
                                          value={insight.confidence} 
                                          className="w-20 h-2"
                                          classNames={{
                                            indicator: "bg-gradient-to-r from-green-400 to-green-600"
                                          }}
                                        />
                                        <span className="text-sm font-medium text-green-600">
                                          %{insight.confidence}
                                        </span>
                                      </div>
                                    </div>
                                    <div className="text-sm text-gray-500">
                                      Etki: <span className="font-medium">{insight.impact}</span>
                                    </div>
                                    <div className="text-sm text-gray-500">
                                      {insight.createdAt}
                                    </div>
                                  </div>

                                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                                    <h5 className="font-medium text-gray-900 dark:text-white mb-2">
                                      AI Önerileri: 🎯
                                    </h5>
                                    <ul className="space-y-1">
                                      {insight.recommendations.map((rec, idx) => (
                                        <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-center space-x-2">
                                          <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                                          <span>{rec}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <Chip 
                                size="sm" 
                                color={getInsightColor(insight.type)}
                                variant="dot"
                              >
                                {insight.status}
                              </Chip>
                              <div className="flex space-x-2">
                                <Button 
                                  size="sm" 
                                  variant="light"
                                  startContent={<Eye className="w-4 h-4" />}
                                  onPress={() => handleViewDetails(insight)}
                                >
                                  Detayları Gör
                                </Button>
                                <Button 
                                  size="sm" 
                                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                                  startContent={<Sparkles className="w-4 h-4" />}
                                  onPress={() => handleTakeAction(insight)}
                                >
                                  Aksiyon Al
                                </Button>
                              </div>
                            </div>
                          </motion.div>
                        )
                      })}
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* AI Models Status */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card className="h-full">
                  <CardBody className="p-6">
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                        <BarChart3 className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          AI Modelleri 🧠
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Model performansı ve durumu
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {aiModels.map((model, index) => (
                        <motion.div
                          key={model.name}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-medium text-gray-900 dark:text-white">
                              {model.name}
                            </h4>
                            <div className="flex items-center space-x-2">
                              <Chip 
                                size="sm" 
                                color={model.status === 'active' ? 'success' : 'warning'}
                                variant="flat"
                              >
                                {model.status === 'active' ? 'Aktif' : 'Eğitiliyor'}
                              </Chip>
                              <Button
                                isIconOnly
                                size="sm"
                                variant="light"
                                className="text-gray-500"
                                onPress={() => alert(`${model.name} modeli ${model.status === 'active' ? 'duraklatıldı' : 'başlatıldı'}!`)}
                              >
                                {model.status === 'active' ? 
                                  <Pause className="w-4 h-4" /> : 
                                  <Play className="w-4 h-4" />
                                }
                              </Button>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div>
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  Doğruluk
                                </span>
                                <span className="text-sm font-medium text-gray-900 dark:text-white">
                                  %{model.accuracy}
                                </span>
                              </div>
                              <Progress 
                                value={model.accuracy} 
                                className="h-2"
                                classNames={{
                                  indicator: "bg-gradient-to-r from-green-400 to-green-600"
                                }}
                              />
                            </div>

                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600 dark:text-gray-400">
                                Son eğitim: {model.lastTrained}
                              </span>
                              <span className="text-gray-900 dark:text-white font-medium">
                                {model.predictions} tahmin
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                      <Button
                        className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                        startContent={<Settings className="w-4 h-4" />}
                        onPress={onConfigOpen}
                      >
                        Modelleri Yönet
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            </div>

            {/* Modals */}
            {/* Config Modal */}
            <Modal isOpen={isConfigOpen} onClose={onConfigClose} size="2xl">
              <ModalContent>
                <ModalHeader>
                  <div className="flex items-center gap-3">
                    <Settings className="w-6 h-6 text-blue-500" />
                    <span>AI Yapılandırma ⚙️</span>
                  </div>
                </ModalHeader>
                <ModalBody>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <h4 className="font-bold mb-2">Otomatik Eğitim</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                        AI modellerini otomatik olarak güncelleyin
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Her gün saat 03:00'te eğit</span>
                        <Chip color="success">Aktif</Chip>
                      </div>
                    </div>

                    <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <h4 className="font-bold mb-2">Güven Eşiği</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                        Minimum güven seviyesi: %85
                      </p>
                      <Progress value={85} color="secondary" />
                    </div>

                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <h4 className="font-bold mb-2">Bildirimler</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        ✅ Yüksek öncelikli içgörüler için bildirim gönder
                      </p>
                    </div>
                  </div>
                </ModalBody>
                <ModalFooter>
                  <Button variant="light" onPress={onConfigClose}>
                    İptal
                  </Button>
                  <Button color="primary" onPress={() => { alert('✅ Ayarlar kaydedildi!'); onConfigClose(); }}>
                    Kaydet
                  </Button>
                </ModalFooter>
              </ModalContent>
            </Modal>

            {/* Detail Modal */}
            <Modal isOpen={isDetailOpen} onClose={onDetailClose} size="3xl" scrollBehavior="inside">
              <ModalContent>
                <ModalHeader>
                  <div className="flex items-center gap-3">
                    <Eye className="w-6 h-6 text-purple-500" />
                    <span>İçgörü Detayları 📊</span>
                  </div>
                </ModalHeader>
                <ModalBody>
                  {selectedInsight && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xl font-bold mb-2">{selectedInsight.title}</h3>
                        <div className="flex gap-2 mb-4">
                          <Chip size="sm" color={getPriorityColor(selectedInsight.priority)}>
                            {selectedInsight.priority}
                          </Chip>
                          <Chip size="sm">{selectedInsight.category}</Chip>
                          <Chip size="sm" variant="flat">Güven: %{selectedInsight.confidence}</Chip>
                        </div>
                      </div>

                      <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <h4 className="font-bold mb-2">Açıklama</h4>
                        <p className="text-gray-600 dark:text-gray-400">{selectedInsight.description}</p>
                      </div>

                      <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <h4 className="font-bold mb-3">AI Önerileri</h4>
                        <ul className="space-y-2">
                          {selectedInsight.recommendations?.map((rec: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700 dark:text-gray-300">{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center">
                          <p className="text-sm text-gray-500 mb-1">Etki</p>
                          <p className="font-bold text-blue-600">{selectedInsight.impact}</p>
                        </div>
                        <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg text-center">
                          <p className="text-sm text-gray-500 mb-1">Durum</p>
                          <p className="font-bold text-green-600">{selectedInsight.status}</p>
                        </div>
                        <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-center">
                          <p className="text-sm text-gray-500 mb-1">Zaman</p>
                          <p className="font-bold text-purple-600">{selectedInsight.createdAt}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </ModalBody>
                <ModalFooter>
                  <Button variant="light" onPress={onDetailClose}>
                    Kapat
                  </Button>
                  <Button 
                    color="primary" 
                    onPress={() => { onDetailClose(); handleTakeAction(selectedInsight); }}
                  >
                    Aksiyon Al
                  </Button>
                </ModalFooter>
              </ModalContent>
            </Modal>

            {/* Action Modal */}
            <Modal isOpen={isActionOpen} onClose={onActionClose} size="2xl">
              <ModalContent>
                <ModalHeader>
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-6 h-6 text-purple-500" />
                    <span>Aksiyon Al 🎯</span>
                  </div>
                </ModalHeader>
                <ModalBody>
                  <div className="space-y-4">
                    {selectedInsight && (
                      <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <p className="text-sm font-semibold text-purple-600 dark:text-purple-400">
                          {selectedInsight.title}
                        </p>
                      </div>
                    )}

                    <Select
                      label="Aksiyon Tipi"
                      placeholder="Bir aksiyon tipi seçin"
                      value={actionType}
                      onChange={(e) => setActionType(e.target.value)}
                    >
                      <SelectItem key="investigate" value="investigate">🔍 Araştır</SelectItem>
                      <SelectItem key="implement" value="implement">⚙️ Uygula</SelectItem>
                      <SelectItem key="monitor" value="monitor">👁️ İzle</SelectItem>
                      <SelectItem key="escalate" value="escalate">⬆️ Yükselt</SelectItem>
                      <SelectItem key="dismiss" value="dismiss">✖️ Reddet</SelectItem>
                    </Select>

                    <Textarea
                      label="Aksiyon Notu"
                      placeholder="Bu aksiyon hakkında notlarınızı yazın..."
                      value={actionNote}
                      onChange={(e) => setActionNote(e.target.value)}
                      minRows={4}
                    />

                    <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <p className="text-sm text-yellow-800 dark:text-yellow-400">
                        💡 Bu aksiyon ekibinize bildirilecek ve izlenecektir.
                      </p>
                    </div>
                  </div>
                </ModalBody>
                <ModalFooter>
                  <Button variant="light" onPress={onActionClose}>
                    İptal
                  </Button>
                  <Button 
                    color="primary" 
                    className="bg-gradient-to-r from-purple-500 to-pink-500"
                    onPress={handleSubmitAction}
                  >
                    Aksiyonu Kaydet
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

export default AIInsightsPage
