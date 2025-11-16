import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardBody, Avatar, Chip, Button } from '@nextui-org/react'
import { MessageSquare, ThumbsUp, Camera, MapPin, Star, Clock, ChevronRight, Zap, Gift, Award } from 'lucide-react'

interface Activity {
  id: string
  type: 'comment' | 'like' | 'photo' | 'checkin' | 'review' | 'badge' | 'reward'
  title: string
  description: string
  location?: string
  timestamp: string
  points?: number
  icon: any
  color: string
  image?: string
}

function ActivityTimeline() {
  const [showAll, setShowAll] = useState(false)

  const activities: Activity[] = [
    {
      id: '1',
      type: 'badge',
      title: 'Yeni Rozet Kazandın!',
      description: '"Yorumcu" rozetini açtın',
      timestamp: '5 dk önce',
      points: 100,
      icon: Award,
      color: 'from-purple-500 to-pink-500',
      image: '/images/badges/İLK SES.svg'
    },
    {
      id: '2',
      type: 'comment',
      title: 'Yorum Yaptın',
      description: 'Starbucks Bağdat Caddesi şubesine yorum bıraktın',
      location: 'Starbucks - Bağdat Cad.',
      timestamp: '2 saat önce',
      points: 25,
      icon: MessageSquare,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: '3',
      type: 'photo',
      title: 'Fotoğraf Paylaştın',
      description: '3 fotoğraf yükledin',
      location: 'Nusr-Et Steakhouse',
      timestamp: '5 saat önce',
      points: 50,
      icon: Camera,
      color: 'from-pink-500 to-rose-500'
    },
    {
      id: '4',
      type: 'like',
      title: 'Beğeni Aldın',
      description: 'Yorumun 12 beğeni aldı',
      location: 'Mado - Kadıköy',
      timestamp: '1 gün önce',
      points: 12,
      icon: ThumbsUp,
      color: 'from-red-500 to-pink-500'
    },
    {
      id: '5',
      type: 'review',
      title: 'Değerlendirme Yaptın',
      description: '5 yıldız verdin',
      location: 'Arabica Coffee',
      timestamp: '2 gün önce',
      points: 30,
      icon: Star,
      color: 'from-amber-500 to-orange-500'
    },
    {
      id: '6',
      type: 'reward',
      title: 'Ödül Kazandın!',
      description: 'Günlük görevleri tamamladın',
      timestamp: '2 gün önce',
      points: 150,
      icon: Gift,
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: '7',
      type: 'checkin',
      title: 'Check-in Yaptın',
      description: 'Lokasyonu ziyaret ettin',
      location: 'Zorlu Center',
      timestamp: '3 gün önce',
      points: 20,
      icon: MapPin,
      color: 'from-teal-500 to-cyan-500'
    }
  ]

  const displayedActivities = showAll ? activities : activities.slice(0, 4)

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      comment: 'Yorum',
      like: 'Beğeni',
      photo: 'Fotoğraf',
      checkin: 'Check-in',
      review: 'Değerlendirme',
      badge: 'Rozet',
      reward: 'Ödül'
    }
    return labels[type] || type
  }

  return (
    <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-gray-900 border-2 border-blue-200 dark:border-blue-800">
      <CardBody className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                Son Aktiviteler
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Son 7 günlük hareketlerin
              </p>
            </div>
          </div>
          <Chip
            size="sm"
            className="bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold"
            startContent={<Zap className="w-3 h-3" />}
          >
            +{activities.reduce((sum, a) => sum + (a.points || 0), 0)} puan
          </Chip>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-300 via-cyan-300 to-transparent dark:from-blue-700 dark:via-cyan-700" />

          {/* Activities */}
          <div className="space-y-4">
            <AnimatePresence>
              {displayedActivities.map((activity, index) => {
                const Icon = activity.icon
                return (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="relative pl-16 group"
                  >
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      className={`absolute left-0 w-12 h-12 rounded-full bg-gradient-to-br ${activity.color} flex items-center justify-center shadow-lg z-10`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </motion.div>

                    {/* Content Card */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border-2 border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 cursor-pointer">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          {/* Title and Type */}
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-sm text-gray-900 dark:text-white">
                              {activity.title}
                            </h4>
                            <Chip
                              size="sm"
                              className={`bg-gradient-to-r ${activity.color} text-white text-xs`}
                            >
                              {getTypeLabel(activity.type)}
                            </Chip>
                          </div>

                          {/* Description */}
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            {activity.description}
                          </p>

                          {/* Location */}
                          {activity.location && (
                            <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-500 mb-2">
                              <MapPin className="w-3 h-3" />
                              <span>{activity.location}</span>
                            </div>
                          )}

                          {/* Footer */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-500">
                              <Clock className="w-3 h-3" />
                              <span>{activity.timestamp}</span>
                            </div>
                            {activity.points && (
                              <Chip
                                size="sm"
                                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-xs"
                              >
                                +{activity.points}
                              </Chip>
                            )}
                          </div>
                        </div>

                        {/* Badge Image */}
                        {activity.image && (
                          <motion.div
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            className="flex-shrink-0"
                          >
                            <img
                              src={activity.image}
                              alt="Badge"
                              className="w-16 h-16 object-contain"
                            />
                          </motion.div>
                        )}

                        {/* Chevron */}
                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" />
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>

          {/* Show More Button */}
          {activities.length > 4 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-4 text-center"
            >
              <Button
                size="sm"
                className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold"
                onClick={() => setShowAll(!showAll)}
              >
                {showAll ? 'Daha Az Göster' : `+${activities.length - 4} Aktivite Daha`}
              </Button>
            </motion.div>
          )}
        </div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-800"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {activities.filter(a => a.type === 'comment').length}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Yorum
              </p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-pink-600 dark:text-pink-400">
                {activities.filter(a => a.type === 'photo').length}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Fotoğraf
              </p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                {activities.filter(a => a.type === 'badge').length}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Rozet
              </p>
            </div>
          </div>
        </motion.div>
      </CardBody>
    </Card>
  )
}

export default ActivityTimeline




