import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardBody, Button, Chip, Select, SelectItem } from '@nextui-org/react'
import { MessageSquare, Star, Clock, CheckCircle, AlertCircle, ThumbsUp, ThumbsDown, Filter } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

function FeedbackPage() {
  const [filterType, setFilterType] = useState('all')
  const [expandedComments, setExpandedComments] = useState<number[]>([])

  const feedbackHistory = [
    {
      id: 1,
      business: 'McDonald\'s Kadıköy',
      date: '2024-01-15',
      rating: 4.5,
      type: 'positive',
      comment: 'Hizmet çok hızlıydı, personel güler yüzlüydü. Siparişim tam zamanında geldi ve her şey sıcaktı. Çalışanlar çok ilgili ve güler yüzlüydü.',
      status: 'responded',
      response: 'Geri bildiriminiz için teşekkürler! Müşteri memnuniyeti bizim için çok önemli.'
    },
    {
      id: 2,
      business: 'Starbucks Bağdat Caddesi',
      date: '2024-01-12',
      rating: 5,
      type: 'positive',
      comment: 'Kahve mükemmeldi, ortam çok rahat. Wifi hızı da gayet iyiydi, laptop ile çalışmak için ideal bir mekan. Çalışma alanları geniş ve konforlu.',
      status: 'responded',
      response: 'Harika bir deneyim yaşattığımız için mutluyuz!'
    },
    {
      id: 3,
      business: 'Nike Store Zorlu',
      date: '2024-01-10',
      rating: 3,
      type: 'neutral',
      comment: 'Ürün kalitesi iyi ama fiyatlar biraz yüksek. Personel yardımcı olmaya çalışıyor ancak mağaza biraz kalabalıktı.',
      status: 'pending',
      response: null
    },
    {
      id: 4,
      business: 'Burger King Kadıköy',
      date: '2024-01-08',
      rating: 2,
      type: 'negative',
      comment: 'Siparişim yanlış geldi ve bekleme süresi çok uzundu. Personel özür diledi ama problem tekrar etti. Hijyen konusunda da bazı eksiklikler gözlemledim.',
      status: 'responded',
      response: 'Yaşattığımız bu olumsuz deneyim için özür dileriz. Konuyu ele aldık ve gerekli önlemleri aldık.'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'responded': return 'success'
      case 'pending': return 'warning'
      default: return 'default'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'responded': return <CheckCircle className="w-4 h-4" />
      case 'pending': return <Clock className="w-4 h-4" />
      default: return <AlertCircle className="w-4 h-4" />
    }
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-white to-gray-50 dark:from-qratex-dark dark:to-qratex-surface">
      <Sidebar userType="customer" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 dark:bg-qratex-dark p-6">
          <div className="max-w-7xl mx-auto">
            {/* Page Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Geri Bildirimlerim
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Verdiğiniz geri bildirimleri ve işletme yanıtlarını görüntüleyin
              </p>
            </motion.div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="bg-white dark:bg-qratex-surface border border-gray-200 dark:border-qratex-cyan/20">
                  <CardBody className="p-4 md:p-5">
                    <div className="flex flex-col space-y-2">
                      <MessageSquare className="w-7 h-7 md:w-8 md:h-8 text-qratex-cyan" />
                      <div>
                        <p className="text-xs md:text-sm text-gray-600 dark:text-white/70 mb-1">Toplam Geri Bildirim</p>
                        <p className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">47</p>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="bg-white dark:bg-qratex-surface border border-gray-200 dark:border-qratex-purple/20">
                  <CardBody className="p-4 md:p-5">
                    <div className="flex flex-col space-y-2">
                      <Star className="w-7 h-7 md:w-8 md:h-8 text-qratex-purple" />
                      <div>
                        <p className="text-xs md:text-sm text-gray-600 dark:text-white/70 mb-1">Ortalama Puan</p>
                        <p className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">4.2</p>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="bg-white dark:bg-qratex-surface border border-gray-200 dark:border-qratex-magenta/20">
                  <CardBody className="p-4 md:p-5">
                    <div className="flex flex-col space-y-2">
                      <CheckCircle className="w-7 h-7 md:w-8 md:h-8 text-qratex-magenta" />
                      <div>
                        <p className="text-xs md:text-sm text-gray-600 dark:text-white/70 mb-1">Yanıtlanan</p>
                        <p className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">32</p>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="bg-white dark:bg-qratex-surface border border-gray-200 dark:border-qratex-cyan/20">
                  <CardBody className="p-4 md:p-5">
                    <div className="flex flex-col space-y-2">
                      <Clock className="w-7 h-7 md:w-8 md:h-8 text-qratex-cyan" />
                      <div>
                        <p className="text-xs md:text-sm text-gray-600 dark:text-white/70 mb-1">Bekleyen</p>
                        <p className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">15</p>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            </div>

            {/* Feedback History */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card>
                <CardBody className="p-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                      Geri Bildirim Geçmişi
                    </h2>
                    
                    {/* Filter Dropdown */}
                    <Select
                      label="Filtrele"
                      placeholder="Tümü"
                      selectedKeys={[filterType]}
                      onChange={(e) => setFilterType(e.target.value)}
                      className="max-w-xs"
                      startContent={<Filter className="w-4 h-4" />}
                      classNames={{
                        trigger: "bg-white dark:bg-qratex-surface border-gray-200 dark:border-white/10"
                      }}
                    >
                      <SelectItem key="all" value="all">Tümü</SelectItem>
                      <SelectItem key="positive" value="positive" startContent={<ThumbsUp className="w-4 h-4 text-qratex-cyan" />}>
                        Pozitif
                      </SelectItem>
                      <SelectItem key="neutral" value="neutral" startContent={<Star className="w-4 h-4 text-qratex-purple" />}>
                        Nötr
                      </SelectItem>
                      <SelectItem key="negative" value="negative" startContent={<ThumbsDown className="w-4 h-4 text-qratex-magenta" />}>
                        Negatif
                      </SelectItem>
                    </Select>
                  </div>
                  
                  <div className="space-y-6">
                    {feedbackHistory
                      .filter(f => filterType === 'all' || f.type === filterType)
                      .map((feedback, index) => {
                        const isExpanded = expandedComments.includes(feedback.id)
                        const shouldTruncate = feedback.comment.length > 100
                        const displayComment = !shouldTruncate || isExpanded 
                          ? feedback.comment 
                          : feedback.comment.substring(0, 100) + '...'
                        
                        return (
                        <motion.div
                          key={feedback.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.6 + index * 0.1 }}
                          className="bg-white dark:bg-qratex-surface border border-gray-200 dark:border-white/10 rounded-lg p-6 hover:border-qratex-cyan/30 dark:hover:border-qratex-cyan/30 transition-all"
                        >
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-start gap-3">
                              {/* Type Icon */}
                              {feedback.type === 'positive' && (
                                <div className="p-2 bg-qratex-cyan/10 rounded-lg">
                                  <ThumbsUp className="w-5 h-5 text-qratex-cyan" />
                                </div>
                              )}
                              {feedback.type === 'negative' && (
                                <div className="p-2 bg-qratex-magenta/10 rounded-lg">
                                  <ThumbsDown className="w-5 h-5 text-qratex-magenta" />
                                </div>
                              )}
                              {feedback.type === 'neutral' && (
                                <div className="p-2 bg-qratex-purple/10 rounded-lg">
                                  <Star className="w-5 h-5 text-qratex-purple" />
                                </div>
                              )}
                              
                              <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">
                                  {feedback.business}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-white/60">
                                  {feedback.date}
                                </p>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-4 h-4 ${
                                      i < Math.floor(feedback.rating)
                                        ? 'text-qratex-purple fill-current'
                                        : 'text-gray-300 dark:text-gray-600'
                                    }`}
                                  />
                                ))}
                                <span className="text-sm text-gray-600 dark:text-white/60 ml-1">
                                  {feedback.rating}
                                </span>
                              </div>
                              <Chip
                                color={getStatusColor(feedback.status)}
                                variant="flat"
                                startContent={getStatusIcon(feedback.status)}
                              >
                                {feedback.status === 'responded' ? 'Yanıtlandı' : 'Bekliyor'}
                              </Chip>
                            </div>
                          </div>
                          
                          <p className="text-gray-700 dark:text-white/80 mb-2">
                            {displayComment}
                          </p>
                          
                          {/* Expand/Collapse Button */}
                          {shouldTruncate && (
                            <Button
                              size="sm"
                              variant="light"
                              className="text-qratex-cyan hover:text-qratex-purple -ml-2"
                              onPress={() => {
                                if (isExpanded) {
                                  setExpandedComments(expandedComments.filter(id => id !== feedback.id))
                                } else {
                                  setExpandedComments([...expandedComments, feedback.id])
                                }
                              }}
                            >
                              {isExpanded ? 'Daha Az Göster' : 'Devamını Oku'}
                            </Button>
                          )}
                          
                          {feedback.response && (
                            <div className="bg-qratex-cyan/10 dark:bg-qratex-cyan/5 border-l-4 border-qratex-cyan p-4 rounded mt-4">
                              <p className="text-sm font-medium text-qratex-cyan dark:text-qratex-cyan mb-1">
                                İşletme Yanıtı:
                              </p>
                              <p className="text-gray-700 dark:text-white/70">
                                {feedback.response}
                              </p>
                            </div>
                          )}
                        </motion.div>
                      )})}
                  </div>
                  
                  <div className="flex justify-center mt-8">
                    <Button variant="bordered">
                      Daha Fazla Yükle
                    </Button>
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

export default FeedbackPage
