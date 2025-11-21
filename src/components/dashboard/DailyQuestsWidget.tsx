import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardBody, Progress, Chip } from '@nextui-org/react'
import { Target, CheckCircle2, Star, Zap, MessageSquare, ThumbsUp, Camera, Gift } from 'lucide-react'
import confetti from 'canvas-confetti'

interface Quest {
  id: string
  title: string
  description: string
  progress: number
  target: number
  reward: number
  icon: any
  color: string
  completed: boolean
}

interface DailyQuestsWidgetProps {
  onQuestComplete?: (questId: string) => void
}

function DailyQuestsWidget({ onQuestComplete }: DailyQuestsWidgetProps) {
  const [quests, setQuests] = useState<Quest[]>([
    {
      id: 'comments',
      title: '3 Yorum Yap',
      description: 'Farklı işletmelere yorum bırak',
      progress: 2,
      target: 3,
      reward: 50,
      icon: MessageSquare,
      color: 'from-blue-500 to-cyan-500',
      completed: false
    },
    {
      id: 'likes',
      title: '5 Beğeni',
      description: 'Diğer yorumları beğen',
      progress: 5,
      target: 5,
      reward: 30,
      icon: ThumbsUp,
      color: 'from-pink-500 to-rose-500',
      completed: true
    },
    {
      id: 'photos',
      title: 'Fotoğraf Paylaş',
      description: 'Bir işletmeye fotoğraf ekle',
      progress: 0,
      target: 1,
      reward: 75,
      icon: Camera,
      color: 'from-purple-500 to-indigo-500',
      completed: false
    },
    {
      id: 'scan',
      title: 'QR Kod Tara',
      description: 'Herhangi bir QR kod tara',
      progress: 1,
      target: 1,
      reward: 40,
      icon: Zap,
      color: 'from-amber-500 to-orange-500',
      completed: true
    }
  ])

  const completedCount = quests.filter(q => q.completed).length
  const totalRewards = quests.filter(q => q.completed).reduce((sum, q) => sum + q.reward, 0)

  const handleQuestClick = (quest: Quest) => {
    if (!quest.completed && quest.progress >= quest.target) {
      // Complete the quest
      setQuests(prev => prev.map(q => 
        q.id === quest.id ? { ...q, completed: true } : q
      ))

      // Trigger confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ffd700', '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4']
      })

      onQuestComplete?.(quest.id)
    }
  }

  return (
    <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 border-2 border-indigo-200 dark:border-indigo-800">
      <CardBody className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                Günlük Görevler
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {completedCount}/{quests.length} Tamamlandı
              </p>
            </div>
          </div>
          <Chip
            size="lg"
            className="bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold"
            startContent={<Gift className="w-4 h-4" />}
          >
            +{totalRewards} Puan
          </Chip>
        </div>

        {/* Overall Progress */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Toplam İlerleme
            </span>
            <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
              {Math.round((completedCount / quests.length) * 100)}%
            </span>
          </div>
          <Progress
            value={(completedCount / quests.length) * 100}
            className="h-2"
            classNames={{
              indicator: "bg-gradient-to-r from-indigo-500 to-purple-500"
            }}
            label={`Toplam ilerleme: ${completedCount} / ${quests.length} görev tamamlandı`}
            aria-label={`Toplam ilerleme: ${completedCount} / ${quests.length} görev tamamlandı (%${Math.round((completedCount / quests.length) * 100)})`}
          />
        </div>

        {/* Quest List */}
        <div className="space-y-3">
          <AnimatePresence>
            {quests.map((quest, index) => {
              const Icon = quest.icon
              const percentage = Math.min((quest.progress / quest.target) * 100, 100)
              const isReady = quest.progress >= quest.target && !quest.completed

              return (
                <motion.div
                  key={quest.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => handleQuestClick(quest)}
                  className={`
                    relative p-4 rounded-xl border-2 transition-all duration-300
                    ${quest.completed 
                      ? 'bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700 opacity-75' 
                      : isReady
                      ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-300 dark:border-amber-700 cursor-pointer hover:scale-105 hover:shadow-lg'
                      : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600'
                    }
                  `}
                >
                  {/* Completed Badge */}
                  {quest.completed && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="absolute -top-2 -right-2 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full p-1.5 shadow-lg"
                    >
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </motion.div>
                  )}

                  {/* Ready to Claim Badge */}
                  {isReady && (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="absolute -top-2 -right-2 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full p-1.5 shadow-lg"
                    >
                      <Star className="w-4 h-4 text-white" />
                    </motion.div>
                  )}

                  <div className="flex items-center gap-3">
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${quest.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className={`font-semibold text-sm ${quest.completed ? 'line-through text-gray-500' : 'text-gray-900 dark:text-white'}`}>
                          {quest.title}
                        </h4>
                        <Chip
                          size="sm"
                          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-xs"
                        >
                          +{quest.reward}
                        </Chip>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                        {quest.description}
                      </p>
                      
                      {/* Progress Bar */}
                      <div className="flex items-center gap-2">
                        <Progress
                          value={percentage}
                          className="flex-1 h-1.5"
                          classNames={{
                            indicator: `bg-gradient-to-r ${quest.color}`
                          }}
                          label={`${quest.title} ilerlemesi`}
                          aria-label={`${quest.title} ilerlemesi: ${quest.progress} / ${quest.target}`}
                        />
                        <span className={`text-xs font-bold ${quest.completed ? 'text-green-600' : 'text-gray-700 dark:text-gray-300'}`}>
                          {quest.progress}/{quest.target}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        {/* All Completed Message */}
        {completedCount === quests.length && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl text-center"
          >
            <p className="text-white font-bold flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              Tüm Görevler Tamamlandı! 🎉
            </p>
            <p className="text-white/90 text-sm mt-1">
              Yarın yeni görevler seni bekliyor!
            </p>
          </motion.div>
        )}
      </CardBody>
    </Card>
  )
}

export default DailyQuestsWidget









