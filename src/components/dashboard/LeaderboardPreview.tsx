import { motion } from 'framer-motion'
import { Card, CardBody, Avatar, Chip, Button } from '@nextui-org/react'
import { Trophy, Crown, Medal, TrendingUp, ArrowRight, Zap } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface LeaderboardUser {
  rank: number
  name: string
  avatar: string
  points: number
  badges: number
  trend: 'up' | 'down' | 'same'
  isCurrentUser?: boolean
}

function LeaderboardPreview() {
  const navigate = useNavigate()

  const topUsers: LeaderboardUser[] = [
    {
      rank: 1,
      name: 'Ahmet Y.',
      avatar: '👨‍💼',
      points: 2850,
      badges: 42,
      trend: 'up'
    },
    {
      rank: 2,
      name: 'Didar Mıhçı',
      avatar: '/images/avatar-girl-braids.png',
      points: 2640,
      badges: 38,
      trend: 'up',
      isCurrentUser: true
    },
    {
      rank: 3,
      name: 'Mehmet K.',
      avatar: '👨‍🎓',
      points: 2420,
      badges: 35,
      trend: 'down'
    }
  ]

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500" />
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />
      case 3:
        return <Medal className="w-6 h-6 text-amber-600" />
      default:
        return <Trophy className="w-5 h-5 text-gray-400" />
    }
  }

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1:
        return 'from-yellow-400 to-amber-500'
      case 2:
        return 'from-gray-300 to-gray-400'
      case 3:
        return 'from-amber-500 to-orange-600'
      default:
        return 'from-gray-200 to-gray-300'
    }
  }

  return (
    <Card className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-900 border-2 border-purple-200 dark:border-purple-800">
      <CardBody className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                Liderlik Tablosu
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Bu haftanın liderleri
              </p>
            </div>
          </div>
          <Button
            size="sm"
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold"
            endContent={<ArrowRight className="w-4 h-4" />}
            onClick={() => navigate('/customer/leaderboard')}
          >
            Tümü
          </Button>
        </div>

        {/* Top 3 List */}
        <div className="space-y-3">
          {topUsers.map((user, index) => (
            <motion.div
              key={user.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, x: 5 }}
              className={`
                relative p-4 rounded-xl border-2 transition-all duration-300
                ${user.isCurrentUser
                  ? 'bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 border-purple-400 dark:border-purple-600 shadow-lg'
                  : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-600'
                }
              `}
            >
              {/* Current User Badge */}
              {user.isCurrentUser && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-gradient-to-br from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg"
                >
                  SEN! 🎉
                </motion.div>
              )}

              <div className="flex items-center gap-4">
                {/* Rank Badge */}
                <div className={`relative flex-shrink-0`}>
                  <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${getRankBg(user.rank)} flex items-center justify-center font-bold text-white text-xl shadow-lg`}>
                    {user.rank === 1 ? (
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Crown className="w-7 h-7" />
                      </motion.div>
                    ) : (
                      user.rank
                    )}
                  </div>
                  {user.rank === 1 && (
                    <motion.div
                      className="absolute -top-1 -right-1"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <Zap className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    </motion.div>
                  )}
                </div>

                {/* User Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {user.avatar.startsWith('/') ? (
                      <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white dark:border-gray-700">
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 flex items-center justify-center text-2xl">
                        {user.avatar}
                      </div>
                    )}
                    <h4 className="font-bold text-gray-900 dark:text-white">
                      {user.name}
                    </h4>
                    {user.trend === 'up' && (
                      <TrendingUp className="w-4 h-4 text-green-500" />
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <Chip
                      size="sm"
                      className="bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold"
                      startContent={<Zap className="w-3 h-3" />}
                    >
                      {user.points.toLocaleString()}
                    </Chip>
                    <Chip
                      size="sm"
                      className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold"
                      startContent={<Trophy className="w-3 h-3" />}
                    >
                      {user.badges} rozet
                    </Chip>
                  </div>
                </div>

                {/* Rank Icon */}
                <div className="flex-shrink-0">
                  {getRankIcon(user.rank)}
                </div>
              </div>

              {/* Progress to Next Rank */}
              {user.rank > 1 && !user.isCurrentUser && (
                <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                    <span>Bir üst sıra için:</span>
                    <span className="font-bold text-purple-600 dark:text-purple-400">
                      +{topUsers[user.rank - 2].points - user.points} puan gerekli
                    </span>
                  </div>
                </div>
              )}

              {/* Motivational Message for Current User */}
              {user.isCurrentUser && user.rank > 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-3 pt-3 border-t border-purple-300 dark:border-purple-600"
                >
                  <p className="text-xs text-purple-700 dark:text-purple-300 font-medium">
                    💪 Sadece {topUsers[user.rank - 2].points - user.points} puan kaldı! Gayret! 🚀
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Weekly Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200 dark:border-blue-800"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                Bu Hafta Yükselişte! 📈
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                +325 puan kazandın, 5 sıra yükseldin
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
        </motion.div>
      </CardBody>
    </Card>
  )
}

export default LeaderboardPreview









