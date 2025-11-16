import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardBody, Button, Chip, Avatar } from '@nextui-org/react'
import { Sparkles, TrendingUp, Users, MapPin, Camera, MessageSquare, ArrowRight, RefreshCw, Star, Heart, Zap } from 'lucide-react'

interface Recommendation {
  id: string
  type: 'location' | 'activity' | 'social' | 'achievement'
  title: string
  description: string
  reason: string
  action: string
  icon: any
  color: string
  image?: string
  points?: number
}

function AIRecommendationsWidget() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const recommendations: Recommendation[] = [
    {
      id: '1',
      type: 'location',
      title: 'Yeni Bir Kafe Keşfet',
      description: 'Kadıköy\'de sık gittiğin kafelere benzer yeni bir yer bulduk!',
      reason: 'Kahve sevgin ve Kadıköy\'deki aktivitene göre',
      action: 'Keşfet',
      icon: MapPin,
      color: 'from-blue-500 to-cyan-500',
      image: '☕',
      points: 50
    },
    {
      id: '2',
      type: 'activity',
      title: 'Fotoğraf Paylaş',
      description: 'Son ziyaret ettiğin 3 yerden fotoğraf paylaşmadın',
      reason: 'Aktif kullanıcılar genelde %80 fotoğraf paylaşıyor',
      action: 'Fotoğraf Ekle',
      icon: Camera,
      color: 'from-pink-500 to-rose-500',
      image: '📸',
      points: 75
    },
    {
      id: '3',
      type: 'social',
      title: 'Yorumlara Katıl',
      description: 'Takip ettiğin kullanıcılar ilginç tartışmalar başlattı',
      reason: 'İlgi alanlarına göre önerildi',
      action: 'Yorumları Gör',
      icon: MessageSquare,
      color: 'from-purple-500 to-indigo-500',
      image: '💬',
      points: 30
    },
    {
      id: '4',
      type: 'achievement',
      title: 'Rozet Kazanma Zamanı',
      description: '"Fotoğrafçı" rozeti için sadece 2 fotoğraf kaldı!',
      reason: 'Hedefe çok yakınsın',
      action: 'İlerlemeyi Gör',
      icon: Star,
      color: 'from-amber-500 to-orange-500',
      image: '🏆',
      points: 100
    },
    {
      id: '5',
      type: 'location',
      title: 'Popüler Restoran',
      description: 'Bu hafta çok konuşulan yeni açılan restoran Beşiktaş\'ta',
      reason: 'Arkadaşların da ziyaret etti',
      action: 'İncele',
      icon: Users,
      color: 'from-green-500 to-emerald-500',
      image: '🍽️',
      points: 40
    }
  ]

  const currentRec = recommendations[currentIndex]

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % recommendations.length)
  }

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + recommendations.length) % recommendations.length)
  }

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setCurrentIndex(Math.floor(Math.random() * recommendations.length))
      setIsRefreshing(false)
    }, 500)
  }

  const Icon = currentRec.icon

  return (
    <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 border-2 border-indigo-200 dark:border-indigo-800 overflow-hidden">
      <CardBody className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <motion.div
              className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-5 h-5 text-white" />
            </motion.div>
            <div>
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                AI Önerileri
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Senin için özel seçildi
              </p>
            </div>
          </div>
          <Button
            isIconOnly
            size="sm"
            className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700"
            onClick={handleRefresh}
            isDisabled={isRefreshing}
          >
            <motion.div
              animate={{ rotate: isRefreshing ? 360 : 0 }}
              transition={{ duration: 0.5 }}
            >
              <RefreshCw className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </motion.div>
          </Button>
        </div>

        {/* Recommendation Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRec.id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="mb-4"
          >
            {/* Main Card */}
            <div className={`relative p-6 rounded-2xl bg-gradient-to-br ${currentRec.color} overflow-hidden`}>
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
              </div>

              {/* Content */}
              <div className="relative z-10">
                {/* Icon and Image */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/30">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  {currentRec.image && (
                    <motion.div
                      animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-4xl"
                    >
                      {currentRec.image}
                    </motion.div>
                  )}
                </div>

                {/* Title */}
                <h4 className="text-xl font-bold text-white mb-2">
                  {currentRec.title}
                </h4>

                {/* Description */}
                <p className="text-white/90 text-sm mb-3">
                  {currentRec.description}
                </p>

                {/* Reason */}
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-4 h-4 text-white/80" />
                  <p className="text-white/80 text-xs italic">
                    {currentRec.reason}
                  </p>
                </div>

                {/* Points Badge */}
                {currentRec.points && (
                  <Chip
                    size="sm"
                    className="bg-white/20 backdrop-blur-sm text-white font-bold border-2 border-white/30"
                    startContent={<Zap className="w-3 h-3" />}
                  >
                    +{currentRec.points} puan kazanabilirsin
                  </Chip>
                )}
              </div>
            </div>

            {/* Action Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-3"
            >
              <Button
                size="lg"
                className={`w-full bg-gradient-to-r ${currentRec.color} text-white font-bold shadow-lg`}
                endContent={<ArrowRight className="w-5 h-5" />}
              >
                {currentRec.action}
              </Button>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Dots */}
        <div className="flex items-center justify-center gap-2 mb-4">
          {recommendations.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'w-8 bg-gradient-to-r from-indigo-500 to-purple-500'
                  : 'w-2 bg-gray-300 dark:bg-gray-600'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            className="flex-1 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 font-semibold"
            onClick={handlePrevious}
          >
            ← Önceki
          </Button>
          <Button
            size="sm"
            className="flex-1 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 font-semibold"
            onClick={handleNext}
          >
            Sonraki →
          </Button>
        </div>

        {/* AI Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-4 p-3 bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-start gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-700 dark:text-gray-300 font-medium mb-1">
                💡 Akıllı Öneriler
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Bu öneriler senin aktivitelerine, ilgi alanlarına ve arkadaşlarının davranışlarına göre özelleştirildi.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="text-center p-2 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-lg">
            <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
              85%
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Uyum
            </p>
          </div>
          <div className="text-center p-2 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg">
            <p className="text-lg font-bold text-green-600 dark:text-green-400">
              12
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Tamamlandı
            </p>
          </div>
          <div className="text-center p-2 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
            <p className="text-lg font-bold text-purple-600 dark:text-purple-400">
              +420
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Puan
            </p>
          </div>
        </div>
      </CardBody>
    </Card>
  )
}

export default AIRecommendationsWidget




