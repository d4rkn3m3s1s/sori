import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardBody, Button, Chip, Input, Select, SelectItem, Pagination, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure, Avatar, Textarea, Progress, Checkbox, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Tabs, Tab } from '@nextui-org/react'
import { 
  MessageSquare, 
  Star, 
  Calendar, 
  Filter,
  Search,
  Download,
  Eye,
  MoreVertical,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Send,
  Trash2,
  Edit,
  Reply,
  ThumbsUp,
  ThumbsDown,
  X,
  Check,
  Clock,
  User,
  Mail,
  Smile,
  Meh,
  Frown,
  BarChart3,
  FileText,
  Archive,
  Flag,
  RefreshCw,
  Sparkles
} from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import StatCard from '../../components/ui/StatCard'
import { useState, useMemo } from 'react'

function FeedbackPage() {
  const { isOpen: isDetailOpen, onOpen: onDetailOpen, onClose: onDetailClose } = useDisclosure()
  const { isOpen: isReplyOpen, onOpen: onReplyOpen, onClose: onReplyClose } = useDisclosure()
  const { isOpen: isDeleteOpen, onOpen: onDeleteOpen, onClose: onDeleteClose } = useDisclosure()
  const [selectedFeedback, setSelectedFeedback] = useState<any>(null)
  const [replyText, setReplyText] = useState('')
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set())
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [ratingFilter, setRatingFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [view, setView] = useState<'table' | 'cards'>('table')
  const itemsPerPage = 5

  const stats = [
    {
      title: 'Toplam Geri Bildirim',
      value: '2,847',
      change: '+12%',
      changeType: 'positive' as const,
      icon: MessageSquare,
      gradient: 'primary' as const
    },
    {
      title: 'İnceleme Bekleyen',
      value: '47',
      change: '+5%',
      changeType: 'positive' as const,
      icon: AlertTriangle,
      gradient: 'tertiary' as const
    },
    {
      title: 'Çözüldü',
      value: '2,756',
      change: '+8%',
      changeType: 'positive' as const,
      icon: CheckCircle,
      gradient: 'success' as const
    },
    {
      title: 'Ortalama Puan',
      value: '4.8',
      change: 'Mükemmel',
      changeType: 'positive' as const,
      icon: Star,
      gradient: 'secondary' as const
    }
  ]

  const feedbackData = [
    {
      id: 1,
      customer: 'Ahmet Yılmaz',
      email: 'ahmet@email.com',
      avatar: '/images/avatar/AVATAR ERKEK 1.svg',
      rating: 5,
      category: 'Müşteri Hizmetleri',
      message: 'Harika bir deneyim yaşadım. Personel çok yardımseverdi ve tüm sorularımı sabırla yanıtladılar. Kesinlikle tekrar geleceğim!',
      date: '2024-12-15',
      time: '14:30',
      status: 'resolved',
      priority: 'high',
      sentiment: 'positive',
      tags: ['Hizmet', 'Personel'],
      response: 'Teşekkür ederiz! Geri bildiriminiz bizim için çok değerli.',
      location: 'İstanbul',
      source: 'QR Kod'
    },
    {
      id: 2,
      customer: 'Elif Kaya',
      email: 'elif@email.com',
      avatar: '/images/avatar/AVATAR KADIN 2.svg',
      rating: 3,
      category: 'Ürün Kalitesi',
      message: 'Ürün kalitesi beklediğim gibi değildi. İyileştirme gerekli. Özellikle paketleme konusunda sorun vardı.',
      date: '2024-12-14',
      time: '10:15',
      status: 'pending',
      priority: 'medium',
      sentiment: 'neutral',
      tags: ['Kalite', 'Paketleme'],
      response: null,
      location: 'Ankara',
      source: 'Web Sitesi'
    },
    {
      id: 3,
      customer: 'Mehmet Demir',
      email: 'mehmet@email.com',
      avatar: '/images/avatar/AVATAR ERKEK 3.svg',
      rating: 5,
      category: 'Teslimat',
      message: 'Hızlı teslimat ve mükemmel paketleme. Teşekkürler! Ürün zamanında ve hasar görmeden geldi.',
      date: '2024-12-13',
      time: '16:45',
      status: 'resolved',
      priority: 'low',
      sentiment: 'positive',
      tags: ['Teslimat', 'Hızlı'],
      response: 'Memnuniyetiniz bizim en büyük ödülümüz!',
      location: 'İzmir',
      source: 'Mobil Uygulama'
    },
    {
      id: 4,
      customer: 'Zeynep Özkan',
      email: 'zeynep@email.com',
      avatar: '/images/avatar/AVATAR KADIN 4.svg',
      rating: 4,
      category: 'Web Sitesi',
      message: 'Web sitesi kullanımı kolay ama mobil versiyonu yavaş. Sayfa yükleme süreleri uzun.',
      date: '2024-12-12',
      time: '09:20',
      status: 'in-progress',
      priority: 'medium',
      sentiment: 'neutral',
      tags: ['Web', 'Mobil', 'Performans'],
      response: 'Sorunla ilgileniyoruz, teşekkürler!',
      location: 'Bursa',
      source: 'Web Sitesi'
    },
    {
      id: 5,
      customer: 'Can Arslan',
      email: 'can@email.com',
      avatar: '/images/avatar/AVATAR ERKEK 1.svg',
      rating: 2,
      category: 'Destek',
      message: 'Destek ekibine ulaşmakta zorlandım. Yanıt süresi çok uzun. 3 gün bekledim.',
      date: '2024-12-11',
      time: '11:30',
      status: 'pending',
      priority: 'high',
      sentiment: 'negative',
      tags: ['Destek', 'Yanıt Süresi'],
      response: null,
      location: 'Antalya',
      source: 'E-posta'
    },
    {
      id: 6,
      customer: 'Ayşe Yıldız',
      email: 'ayse@email.com',
      avatar: '/images/avatar/AVATAR KADIN 2.svg',
      rating: 5,
      category: 'Ürün Kalitesi',
      message: 'Ürün beklentilerimin üzerinde çıktı. Kalite mükemmel ve fiyat performans dengesi çok iyi!',
      date: '2024-12-10',
      time: '13:15',
      status: 'resolved',
      priority: 'low',
      sentiment: 'positive',
      tags: ['Kalite', 'Fiyat'],
      response: 'Teşekkürler, sizlerle olmaktan mutluyuz!',
      location: 'İstanbul',
      source: 'QR Kod'
    },
    {
      id: 7,
      customer: 'Burak Kaya',
      email: 'burak@email.com',
      avatar: '/images/avatar/AVATAR ERKEK 3.svg',
      rating: 1,
      category: 'Teslimat',
      message: 'Kargo gecikmesi yaşandı ve ürün hasarlı geldi. Çok memnun kalmadım.',
      date: '2024-12-09',
      time: '15:40',
      status: 'in-progress',
      priority: 'high',
      sentiment: 'negative',
      tags: ['Kargo', 'Hasar'],
      response: 'Özür dileriz, sorunu çözüyoruz.',
      location: 'Ankara',
      source: 'Mobil Uygulama'
    },
    {
      id: 8,
      customer: 'Selin Demir',
      email: 'selin@email.com',
      avatar: '/images/avatar/AVATAR KADIN 4.svg',
      rating: 4,
      category: 'Müşteri Hizmetleri',
      message: 'Genel olarak memnunum ama bazı iyileştirmeler yapılabilir. Personel güler yüzlü.',
      date: '2024-12-08',
      time: '12:00',
      status: 'resolved',
      priority: 'low',
      sentiment: 'positive',
      tags: ['Hizmet'],
      response: 'Önerileriniz için teşekkürler!',
      location: 'İzmir',
      source: 'Web Sitesi'
    }
  ]

  const categories = [
    { key: 'all', label: 'Tüm Kategoriler' },
    { key: 'customer-service', label: 'Müşteri Hizmetleri' },
    { key: 'product-quality', label: 'Ürün Kalitesi' },
    { key: 'delivery', label: 'Teslimat' },
    { key: 'website', label: 'Web Sitesi' },
    { key: 'support', label: 'Destek' }
  ]

  const statuses = [
    { key: 'all', label: 'Tüm Durumlar' },
    { key: 'pending', label: 'Beklemede' },
    { key: 'in-progress', label: 'İşlemde' },
    { key: 'resolved', label: 'Çözüldü' }
  ]

  const ratings = [
    { key: 'all', label: 'Tüm Puanlar' },
    { key: '5', label: '5 Yıldız' },
    { key: '4', label: '4 Yıldız' },
    { key: '3', label: '3 Yıldız' },
    { key: '2', label: '2 Yıldız' },
    { key: '1', label: '1 Yıldız' }
  ]

  // Filtering logic
  const filteredData = useMemo(() => {
    return feedbackData.filter(item => {
      const matchesSearch = item.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.email.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = categoryFilter === 'all' || item.category.toLowerCase().includes(categoryFilter.replace('-', ' '))
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter
      const matchesRating = ratingFilter === 'all' || item.rating === parseInt(ratingFilter)
      
      return matchesSearch && matchesCategory && matchesStatus && matchesRating
    })
  }, [searchQuery, categoryFilter, statusFilter, ratingFilter])

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredData.slice(start, start + itemsPerPage)
  }, [filteredData, currentPage])

  const totalPages = Math.ceil(filteredData.length / itemsPerPage)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved': return 'success'
      case 'in-progress': return 'warning'
      case 'pending': return 'danger'
      default: return 'default'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'resolved': return 'Çözüldü'
      case 'in-progress': return 'İşlemde'
      case 'pending': return 'Beklemede'
      default: return status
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

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'high': return 'Yüksek'
      case 'medium': return 'Orta'
      case 'low': return 'Düşük'
      default: return priority
    }
  }

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return <Smile className="w-5 h-5 text-green-500" />
      case 'neutral': return <Meh className="w-5 h-5 text-yellow-500" />
      case 'negative': return <Frown className="w-5 h-5 text-red-500" />
      default: return null
    }
  }

  const getSentimentLabel = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'Pozitif'
      case 'neutral': return 'Nötr'
      case 'negative': return 'Negatif'
      default: return sentiment
    }
  }

  const handleViewDetails = (feedback: any) => {
    setSelectedFeedback(feedback)
    onDetailOpen()
  }

  const handleReply = (feedback: any) => {
    setSelectedFeedback(feedback)
    setReplyText('')
    onReplyOpen()
  }

  const handleSendReply = () => {
    if (replyText.trim()) {
      alert(`✅ Yanıt gönderildi!\n\nMüşteri: ${selectedFeedback.customer}\nYanıt: ${replyText}`)
      onReplyClose()
      setReplyText('')
    } else {
      alert('⚠️ Lütfen bir yanıt yazın!')
    }
  }

  const handleDelete = (feedback: any) => {
    setSelectedFeedback(feedback)
    onDeleteOpen()
  }

  const confirmDelete = () => {
    alert(`✅ Geri bildirim silindi!\n\nMüşteri: ${selectedFeedback.customer}`)
    onDeleteClose()
  }

  const handleExport = () => {
    const data = JSON.stringify(filteredData, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `geri-bildirimler-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleBulkAction = (action: string) => {
    if (selectedItems.size === 0) {
      alert('⚠️ Lütfen en az bir öğe seçin!')
      return
    }
    alert(`✅ Toplu işlem uygulandı!\n\nAksiyon: ${action}\nSeçilen: ${selectedItems.size} öğe`)
    setSelectedItems(new Set())
  }

  const toggleSelectAll = () => {
    if (selectedItems.size === paginatedData.length) {
      setSelectedItems(new Set())
    } else {
      setSelectedItems(new Set(paginatedData.map(item => item.id)))
    }
  }

  const toggleSelectItem = (id: number) => {
    const newSelected = new Set(selectedItems)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedItems(newSelected)
  }

  const sentimentStats = useMemo(() => {
    const positive = filteredData.filter(f => f.sentiment === 'positive').length
    const neutral = filteredData.filter(f => f.sentiment === 'neutral').length
    const negative = filteredData.filter(f => f.sentiment === 'negative').length
    const total = filteredData.length
    
    return {
      positive: { count: positive, percentage: Math.round((positive / total) * 100) },
      neutral: { count: neutral, percentage: Math.round((neutral / total) * 100) },
      negative: { count: negative, percentage: Math.round((negative / total) * 100) }
    }
  }, [filteredData])

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="Geri Bildirim Yönetimi" 
          subtitle="Müşteri geri bildirimlerini yönet ve analiz et"
          userType="dealer" 
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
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

            {/* Sentiment Analysis Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="border-2 border-purple-200 dark:border-purple-800">
                <CardBody className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                      <BarChart3 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">Duygu Analizi 🎭</h3>
                      <p className="text-sm text-gray-500">Filtrelenmiş geri bildirimler üzerinden</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <Smile className="w-6 h-6 text-green-500" />
                        <span className="text-2xl font-bold text-green-600">{sentimentStats.positive.count}</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Pozitif</p>
                      <Progress value={sentimentStats.positive.percentage} color="success" size="sm" />
                      <p className="text-xs text-gray-500 mt-1">%{sentimentStats.positive.percentage}</p>
                    </div>

                    <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <Meh className="w-6 h-6 text-yellow-500" />
                        <span className="text-2xl font-bold text-yellow-600">{sentimentStats.neutral.count}</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Nötr</p>
                      <Progress value={sentimentStats.neutral.percentage} color="warning" size="sm" />
                      <p className="text-xs text-gray-500 mt-1">%{sentimentStats.neutral.percentage}</p>
                    </div>

                    <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <Frown className="w-6 h-6 text-red-500" />
                        <span className="text-2xl font-bold text-red-600">{sentimentStats.negative.count}</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Negatif</p>
                      <Progress value={sentimentStats.negative.percentage} color="danger" size="sm" />
                      <p className="text-xs text-gray-500 mt-1">%{sentimentStats.negative.percentage}</p>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Filters and Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card>
                <CardBody className="p-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                      <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full">
                        <Input
                          placeholder="Ara... (isim, email, mesaj)"
                          startContent={<Search className="w-4 h-4 text-gray-400" />}
                          className="max-w-xs"
                          variant="bordered"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          isClearable
                          onClear={() => setSearchQuery('')}
                        />
                        
                        <Select
                          placeholder="Kategori"
                          className="max-w-xs"
                          variant="bordered"
                          startContent={<Filter className="w-4 h-4 text-gray-400" />}
                          selectedKeys={[categoryFilter]}
                          onChange={(e) => setCategoryFilter(e.target.value)}
                        >
                          {categories.map((category) => (
                            <SelectItem key={category.key} value={category.key}>
                              {category.label}
                            </SelectItem>
                          ))}
                        </Select>

                        <Select
                          placeholder="Durum"
                          className="max-w-xs"
                          variant="bordered"
                          selectedKeys={[statusFilter]}
                          onChange={(e) => setStatusFilter(e.target.value)}
                        >
                          {statuses.map((status) => (
                            <SelectItem key={status.key} value={status.key}>
                              {status.label}
                            </SelectItem>
                          ))}
                        </Select>

                        <Select
                          placeholder="Puan"
                          className="max-w-xs"
                          variant="bordered"
                          startContent={<Star className="w-4 h-4 text-gray-400" />}
                          selectedKeys={[ratingFilter]}
                          onChange={(e) => setRatingFilter(e.target.value)}
                        >
                          {ratings.map((rating) => (
                            <SelectItem key={rating.key} value={rating.key}>
                              {rating.label}
                            </SelectItem>
                          ))}
                        </Select>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          variant="bordered"
                          startContent={<RefreshCw className="w-4 h-4" />}
                          onPress={() => {
                            setSearchQuery('')
                            setCategoryFilter('all')
                            setStatusFilter('all')
                            setRatingFilter('all')
                          }}
                        >
                          Sıfırla
                        </Button>
                        <Button
                          variant="bordered"
                          startContent={<Download className="w-4 h-4" />}
                          onPress={handleExport}
                        >
                          Dışa Aktar
                        </Button>
                        <Button
                          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                          startContent={<TrendingUp className="w-4 h-4" />}
                        >
                          Analiz
                        </Button>
                      </div>
                    </div>

                    {/* Bulk Actions */}
                    <AnimatePresence>
                      {selectedItems.size > 0 && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="flex items-center gap-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg"
                        >
                          <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">
                            {selectedItems.size} öğe seçildi
                          </span>
                          <div className="flex gap-2 ml-auto">
                            <Button size="sm" color="success" variant="flat" onPress={() => handleBulkAction('Onayla')}>
                              <Check className="w-4 h-4 mr-1" /> Onayla
                            </Button>
                            <Button size="sm" color="warning" variant="flat" onPress={() => handleBulkAction('Arşivle')}>
                              <Archive className="w-4 h-4 mr-1" /> Arşivle
                            </Button>
                            <Button size="sm" color="danger" variant="flat" onPress={() => handleBulkAction('Sil')}>
                              <Trash2 className="w-4 h-4 mr-1" /> Sil
                            </Button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>Toplam {filteredData.length} sonuç bulundu</span>
                      <Tabs
                        selectedKey={view}
                        onSelectionChange={(key) => setView(key as 'table' | 'cards')}
                        size="sm"
                      >
                        <Tab key="table" title="Tablo" />
                        <Tab key="cards" title="Kartlar" />
                      </Tabs>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Feedback List - Table View */}
            {view === 'table' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card>
                  <CardBody className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50 dark:bg-gray-800">
                          <tr>
                            <th className="px-6 py-4 text-left">
                              <Checkbox
                                isSelected={selectedItems.size === paginatedData.length && paginatedData.length > 0}
                                onChange={toggleSelectAll}
                              />
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                              Müşteri
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                              Puan
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                              Kategori
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                              Mesaj
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                              Durum
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                              Duygu
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                              Tarih
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                              İşlemler
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                          {paginatedData.map((feedback, index) => (
                            <motion.tr
                              key={feedback.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                            >
                              <td className="px-6 py-4">
                                <Checkbox
                                  isSelected={selectedItems.has(feedback.id)}
                                  onChange={() => toggleSelectItem(feedback.id)}
                                />
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-3">
                                  <Avatar src={feedback.avatar} size="sm" />
                                  <div>
                                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                                      {feedback.customer}
                                    </div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">
                                      {feedback.email}
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center space-x-1">
                                  {[...Array(5)].map((_, i) => (
                                    <Star 
                                      key={i} 
                                      className={`w-4 h-4 ${
                                        i < feedback.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                      }`} 
                                    />
                                  ))}
                                  <span className="text-sm text-gray-600 ml-2">
                                    {feedback.rating}/5
                                  </span>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <Chip size="sm" className="bg-blue-100 text-blue-800">
                                  {feedback.category}
                                </Chip>
                              </td>
                              <td className="px-6 py-4">
                                <div className="text-sm text-gray-900 dark:text-white max-w-xs truncate">
                                  {feedback.message}
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex flex-col gap-1">
                                  <Chip 
                                    size="sm" 
                                    color={getStatusColor(feedback.status)}
                                    variant="flat"
                                  >
                                    {getStatusLabel(feedback.status)}
                                  </Chip>
                                  <Chip 
                                    size="sm" 
                                    color={getPriorityColor(feedback.priority)}
                                    variant="dot"
                                  >
                                    {getPriorityLabel(feedback.priority)}
                                  </Chip>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-2">
                                  {getSentimentIcon(feedback.sentiment)}
                                  <span className="text-xs">{getSentimentLabel(feedback.sentiment)}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                <div className="flex flex-col">
                                  <div className="flex items-center space-x-1">
                                    <Calendar className="w-3 h-3" />
                                    <span className="text-xs">{feedback.date}</span>
                                  </div>
                                  <div className="flex items-center space-x-1">
                                    <Clock className="w-3 h-3" />
                                    <span className="text-xs">{feedback.time}</span>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <div className="flex items-center space-x-2">
                                  <Button
                                    isIconOnly
                                    size="sm"
                                    variant="light"
                                    className="text-blue-600 hover:text-blue-800"
                                    onPress={() => handleViewDetails(feedback)}
                                  >
                                    <Eye className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    isIconOnly
                                    size="sm"
                                    variant="light"
                                    className="text-green-600 hover:text-green-800"
                                    onPress={() => handleReply(feedback)}
                                  >
                                    <Reply className="w-4 h-4" />
                                  </Button>
                                  <Dropdown>
                                    <DropdownTrigger>
                                      <Button
                                        isIconOnly
                                        size="sm"
                                        variant="light"
                                        className="text-gray-600 hover:text-gray-800"
                                      >
                                        <MoreVertical className="w-4 h-4" />
                                      </Button>
                                    </DropdownTrigger>
                                    <DropdownMenu>
                                      <DropdownItem key="edit" startContent={<Edit className="w-4 h-4" />}>
                                        Düzenle
                                      </DropdownItem>
                                      <DropdownItem key="flag" startContent={<Flag className="w-4 h-4" />}>
                                        İşaretle
                                      </DropdownItem>
                                      <DropdownItem key="archive" startContent={<Archive className="w-4 h-4" />}>
                                        Arşivle
                                      </DropdownItem>
                                      <DropdownItem 
                                        key="delete" 
                                        className="text-danger" 
                                        color="danger"
                                        startContent={<Trash2 className="w-4 h-4" />}
                                        onPress={() => handleDelete(feedback)}
                                      >
                                        Sil
                                      </DropdownItem>
                                    </DropdownMenu>
                                  </Dropdown>
                                </div>
                              </td>
                            </motion.tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        Gösterilen {((currentPage - 1) * itemsPerPage) + 1} - {Math.min(currentPage * itemsPerPage, filteredData.length)} / {filteredData.length} sonuç
                      </div>
                      <Pagination
                        total={totalPages}
                        page={currentPage}
                        onChange={setCurrentPage}
                        size="sm"
                        showControls
                        classNames={{
                          cursor: "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                        }}
                      />
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            )}

            {/* Feedback List - Cards View */}
            {view === 'cards' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="space-y-4"
              >
                {paginatedData.map((feedback, index) => (
                  <motion.div
                    key={feedback.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardBody className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-4">
                            <Checkbox
                              isSelected={selectedItems.has(feedback.id)}
                              onChange={() => toggleSelectItem(feedback.id)}
                            />
                            <Avatar src={feedback.avatar} size="lg" />
                            <div>
                              <h4 className="font-bold text-lg">{feedback.customer}</h4>
                              <p className="text-sm text-gray-500">{feedback.email}</p>
                              <div className="flex items-center gap-2 mt-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star 
                                    key={i} 
                                    className={`w-4 h-4 ${
                                      i < feedback.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                    }`} 
                                  />
                                ))}
                                <span className="text-sm text-gray-600 ml-1">{feedback.rating}/5</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col gap-2 items-end">
                            <Chip size="sm" color={getStatusColor(feedback.status)} variant="flat">
                              {getStatusLabel(feedback.status)}
                            </Chip>
                            <Chip size="sm" color={getPriorityColor(feedback.priority)} variant="dot">
                              {getPriorityLabel(feedback.priority)}
                            </Chip>
                          </div>
                        </div>

                        <div className="mb-4">
                          <p className="text-gray-700 dark:text-gray-300">{feedback.message}</p>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                          <Chip size="sm" className="bg-blue-100 text-blue-800">{feedback.category}</Chip>
                          {feedback.tags.map((tag, i) => (
                            <Chip key={i} size="sm" variant="flat">{tag}</Chip>
                          ))}
                          <Chip size="sm" startContent={getSentimentIcon(feedback.sentiment)}>
                            {getSentimentLabel(feedback.sentiment)}
                          </Chip>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span>{feedback.date} {feedback.time}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <User className="w-4 h-4" />
                              <span>{feedback.location}</span>
                            </div>
                            <span>📱 {feedback.source}</span>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="light"
                              color="primary"
                              startContent={<Eye className="w-4 h-4" />}
                              onPress={() => handleViewDetails(feedback)}
                            >
                              Detay
                            </Button>
                            <Button
                              size="sm"
                              variant="light"
                              color="success"
                              startContent={<Reply className="w-4 h-4" />}
                              onPress={() => handleReply(feedback)}
                            >
                              Yanıtla
                            </Button>
                          </div>
                        </div>

                        {feedback.response && (
                          <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              <strong>Yanıt:</strong> {feedback.response}
                            </p>
                          </div>
                        )}
                      </CardBody>
                    </Card>
                  </motion.div>
                ))}

                {/* Pagination for Cards */}
                <Card>
                  <CardBody className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        Gösterilen {((currentPage - 1) * itemsPerPage) + 1} - {Math.min(currentPage * itemsPerPage, filteredData.length)} / {filteredData.length} sonuç
                      </div>
                      <Pagination
                        total={totalPages}
                        page={currentPage}
                        onChange={setCurrentPage}
                        size="sm"
                        showControls
                        classNames={{
                          cursor: "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                        }}
                      />
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            )}

            {/* Empty State */}
            {filteredData.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Card>
                  <CardBody className="p-6 sm:p-8 md:p-12 text-center">
                    <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      Geri Bildirim Bulunamadı
                    </h3>
                    <p className="text-gray-500 mb-4">
                      Arama kriterlerinize uygun geri bildirim bulunamadı.
                    </p>
                    <Button
                      color="primary"
                      onPress={() => {
                        setSearchQuery('')
                        setCategoryFilter('all')
                        setStatusFilter('all')
                        setRatingFilter('all')
                      }}
                    >
                      Filtreleri Sıfırla
                    </Button>
                  </CardBody>
                </Card>
              </motion.div>
            )}

            {/* Detail Modal */}
            <Modal isOpen={isDetailOpen} onClose={onDetailClose} size="3xl" scrollBehavior="inside">
              <ModalContent>
                <ModalHeader>
                  <div className="flex items-center gap-3">
                    <Eye className="w-6 h-6 text-blue-500" />
                    <span>Geri Bildirim Detayları</span>
                  </div>
                </ModalHeader>
                <ModalBody>
                  {selectedFeedback && (
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <Avatar src={selectedFeedback.avatar} size="lg" />
                        <div className="flex-1">
                          <h3 className="text-xl font-bold">{selectedFeedback.customer}</h3>
                          <p className="text-sm text-gray-500">{selectedFeedback.email}</p>
                          <div className="flex items-center gap-4 mt-2">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`w-5 h-5 ${
                                    i < selectedFeedback.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                  }`} 
                                />
                              ))}
                              <span className="ml-2 font-bold">{selectedFeedback.rating}/5</span>
                            </div>
                            <Chip size="sm" color={getStatusColor(selectedFeedback.status)}>
                              {getStatusLabel(selectedFeedback.status)}
                            </Chip>
                            <Chip size="sm" color={getPriorityColor(selectedFeedback.priority)}>
                              {getPriorityLabel(selectedFeedback.priority)}
                            </Chip>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Kategori</p>
                          <p className="font-semibold">{selectedFeedback.category}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Tarih & Saat</p>
                          <p className="font-semibold">{selectedFeedback.date} {selectedFeedback.time}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Konum</p>
                          <p className="font-semibold">{selectedFeedback.location}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Kaynak</p>
                          <p className="font-semibold">{selectedFeedback.source}</p>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-bold mb-2 flex items-center gap-2">
                          <MessageSquare className="w-5 h-5" />
                          Mesaj
                        </h4>
                        <p className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          {selectedFeedback.message}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-bold mb-2">Etiketler</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedFeedback.tags.map((tag: string, i: number) => (
                            <Chip key={i} size="sm" variant="flat">{tag}</Chip>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        {getSentimentIcon(selectedFeedback.sentiment)}
                        <div>
                          <p className="text-sm font-semibold">Duygu Analizi</p>
                          <p className="text-lg font-bold">{getSentimentLabel(selectedFeedback.sentiment)}</p>
                        </div>
                      </div>

                      {selectedFeedback.response && (
                        <div>
                          <h4 className="font-bold mb-2 flex items-center gap-2">
                            <Reply className="w-5 h-5 text-green-500" />
                            Verilen Yanıt
                          </h4>
                          <p className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                            {selectedFeedback.response}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </ModalBody>
                <ModalFooter>
                  <Button variant="light" onPress={onDetailClose}>
                    Kapat
                  </Button>
                  <Button 
                    color="success"
                    startContent={<Reply className="w-4 h-4" />}
                    onPress={() => {
                      onDetailClose()
                      handleReply(selectedFeedback)
                    }}
                  >
                    Yanıtla
                  </Button>
                </ModalFooter>
              </ModalContent>
            </Modal>

            {/* Reply Modal */}
            <Modal isOpen={isReplyOpen} onClose={onReplyClose} size="2xl">
              <ModalContent>
                <ModalHeader>
                  <div className="flex items-center gap-3">
                    <Reply className="w-6 h-6 text-green-500" />
                    <span>Yanıt Gönder</span>
                  </div>
                </ModalHeader>
                <ModalBody>
                  {selectedFeedback && (
                    <div className="space-y-4">
                      <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Avatar src={selectedFeedback.avatar} size="sm" />
                          <div>
                            <p className="font-bold text-sm">{selectedFeedback.customer}</p>
                            <p className="text-xs text-gray-500">{selectedFeedback.email}</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 dark:text-gray-300">"{selectedFeedback.message}"</p>
                      </div>

                      <Textarea
                        label="Yanıtınız"
                        placeholder="Müşteriye yanıtınızı yazın..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        minRows={6}
                        description="Nazik ve profesyonel bir yanıt yazın"
                      />

                      <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                        <p className="text-sm text-yellow-800 dark:text-yellow-400">
                          💡 İpucu: Müşteriye teşekkür edin, sorunu onaylayın ve çözüm sunun.
                        </p>
                      </div>
                    </div>
                  )}
                </ModalBody>
                <ModalFooter>
                  <Button variant="light" onPress={onReplyClose}>
                    İptal
                  </Button>
                  <Button 
                    color="success"
                    startContent={<Send className="w-4 h-4" />}
                    onPress={handleSendReply}
                  >
                    Gönder
                  </Button>
                </ModalFooter>
              </ModalContent>
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal isOpen={isDeleteOpen} onClose={onDeleteClose}>
              <ModalContent>
                <ModalHeader>
                  <div className="flex items-center gap-3">
                    <Trash2 className="w-6 h-6 text-red-500" />
                    <span>Geri Bildirimi Sil</span>
                  </div>
                </ModalHeader>
                <ModalBody>
                  {selectedFeedback && (
                    <div>
                      <p className="mb-4">Bu geri bildirimi silmek istediğinizden emin misiniz?</p>
                      <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <p className="font-bold">{selectedFeedback.customer}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">"{selectedFeedback.message}"</p>
                      </div>
                      <p className="mt-4 text-sm text-red-600 dark:text-red-400">
                        ⚠️ Bu işlem geri alınamaz!
                      </p>
                    </div>
                  )}
                </ModalBody>
                <ModalFooter>
                  <Button variant="light" onPress={onDeleteClose}>
                    İptal
                  </Button>
                  <Button 
                    color="danger"
                    startContent={<Trash2 className="w-4 h-4" />}
                    onPress={confirmDelete}
                  >
                    Sil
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

export default FeedbackPage
