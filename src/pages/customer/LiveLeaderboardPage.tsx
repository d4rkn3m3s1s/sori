import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardBody, Avatar, Chip, Button, Progress, Tooltip, Badge as NextUIBadge } from '@nextui-org/react'
import { 
  Trophy, Crown, Medal, Star, TrendingUp, ArrowUp, ArrowDown, 
  Zap, Target, Flame, Award, Users, Clock, ArrowLeft, RefreshCw,
  Sparkles, Eye, BarChart3
} from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import { useNavigate } from 'react-router-dom'
import { BADGE_LEVELS } from '../../data/badges'

interface LiveUser {
  id: string
  username: string
  avatar: string
  rank: number
  points: number
  level: number
  streak: number
  isOnline: boolean
  isVip: boolean
  recentActivity: string
  rankChange: number
  trend: 'up' | 'down' | 'same'
  totalBadges: number
}

function LiveLeaderboardPage() {
  const navigate = useNavigate()
  const [users, setUsers] = useState<LiveUser[]>([])
  const [lastUpdate, setLastUpdate] = useState(new Date())
  const [autoRefresh, setAutoRefresh] = useState(true)

  const avatars = [
    '/images/avatar/AVATAR KADIN 5.svg',
    '/images/avatar/AVATAR KADIN 3.svg',
    '/images/avatar/AVATAR ERKEK 1.svg',
    '/images/avatar/AVATAR KADIN 2.svg',
    '/images/avatar/AVATAR ERKEK 2.svg',
    '/images/avatar/AVATAR KADIN 7.svg',
    '/images/avatar/AVATAR ERKEK 3.svg',
    '/images/avatar/AVATAR KADIN 4.svg',
    '/images/avatar/AVATAR ERKEK 4.svg',
    '/images/avatar/AVATAR KADIN 6.svg',
    '/images/avatar/AVATAR ERKEK 5.svg',
    '/images/avatar/AVATAR KADIN 8.svg',
    '/images/avatar/AVATAR ERKEK 6.svg',
    '/images/avatar/AVATAR KADIN 9.svg',
    '/images/avatar/AVATAR ERKEK 7.svg',
    '/images/avatar/AVATAR KADIN 10.svg',
    '/images/avatar/AVATAR ERKEK 8.svg',
    '/images/avatar/AVATAR KADIN1.svg',
    '/images/avatar/AVATAR ERKEK 10.svg',
    '/images/avatar/AVATAR 11.svg',
  ]

  // Rastgele kullanıcı verileri oluştur
  const generateMockUsers = (): LiveUser[] => {
    const names = [
      'Didar Mıhçı', 'Elif Kaya', 'Mehmet Demir', 'Ayşe Yılmaz', 'Can Öztürk',
      'Zeynep Arslan', 'Burak Şahin', 'Selin Aydın', 'Emre Çelik', 'Deniz Koç',
      'Ahmet Yıldız', 'Merve Kara', 'Kerem Aksoy', 'Ece Güneş', 'Berk Doğan',
      'İrem Yılmaz', 'Arda Polat', 'Beyza Turan', 'Kaan Şimşek', 'Nil Özdemir'
    ]

    return names.map((name, index) => {
      const basePoints = 2500 - (index * 100) + Math.random() * 80
      const currentPoints = Math.max(100, basePoints + Math.random() * 50 - 10)
      const rankChange = Math.floor(Math.random() * 5) - 2

      return {
        id: `user-${index}`,
        username: name,
        avatar: avatars[index % avatars.length],
        rank: index + 1,
        points: Math.round(currentPoints),
        level: Math.floor(currentPoints / 500) + 1,
        streak: Math.floor(Math.random() * 30) + 1,
        isOnline: Math.random() > 0.3,
        isVip: Math.random() > 0.7,
        recentActivity: [
          '2 dakika önce puan kazandı',
          '5 dakika önce rozet aldı',
          '10 dakika önce görev tamamladı',
          '15 dakika önce yorum yaptı',
          '30 dakika önce aktifti',
          '1 saat önce kutu açtı'
        ][Math.floor(Math.random() * 6)],
        rankChange: rankChange,
        trend: rankChange > 0 ? 'up' : rankChange < 0 ? 'down' : 'same',
        totalBadges: Math.floor(Math.random() * 20) + 5
      }
    })
  }

  // İlk yükleme
  useEffect(() => {
    setUsers(generateMockUsers())
  }, [])

  // Otomatik yenileme (her 5 saniyede bir)
  useEffect(() => {
    if (!autoRefresh) return

    const interval = setInterval(() => {
      setUsers(prev => {
        // Kullanıcıları hafifçe karıştır
        return prev.map((user, index) => {
          const pointChange = (Math.random() - 0.5) * 30
          const newPoints = Math.max(50, user.points + pointChange)

          return {
            ...user,
            points: Math.round(newPoints),
            rankChange: pointChange > 5 ? 1 : pointChange < -5 ? -1 : 0,
            trend: (pointChange > 5 ? 'up' : pointChange < -5 ? 'down' : 'same') as 'up' | 'down' | 'same',
            isOnline: Math.random() > 0.2 // Occasionally change online status
          }
        }).sort((a, b) => b.points - a.points).map((user, index) => ({
          ...user,
          rank: index + 1
        }))
      })
      setLastUpdate(new Date())
    }, 5000)

    return () => clearInterval(interval)
  }, [autoRefresh])

  const getLeagueInfo = (points: number) => {
    const league = [...BADGE_LEVELS].reverse().find(level => points >= level.requiredPoints) || BADGE_LEVELS[0]
    return league
  }

  const getPodiumPosition = (rank: number) => {
    switch(rank) {
      case 1: return { color: 'from-yellow-400 to-yellow-600', icon: '👑', position: 'order-2' }
      case 2: return { color: 'from-gray-300 to-gray-500', icon: '🥈', position: 'order-1' }
      case 3: return { color: 'from-orange-400 to-orange-600', icon: '🥉', position: 'order-3' }
      default: return { color: 'from-blue-400 to-blue-600', icon: '🏅', position: '' }
    }
  }

  const getTrendIcon = (trend: LiveUser['trend']) => {
    switch (trend) {
      case 'up': return <ArrowUp className="w-4 h-4 text-green-500" />
      case 'down': return <ArrowDown className="w-4 h-4 text-red-500" />
      default: return null
    }
  }

  const topUsers = users.slice(0, 3)
  const otherUsers = users.slice(3)

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 via-purple-50/20 to-blue-50/20 dark:from-gray-900 dark:via-purple-900/10 dark:to-blue-900/10">
      <Sidebar userType="customer" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="📊 Canlı Liderlik Tablosu" 
          subtitle="Anlık sıralama ve rekabet durumu"
          userType="customer" 
        />
        
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
            
            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Button
                variant="light"
                startContent={<ArrowLeft className="w-4 h-4" />}
                onPress={() => navigate('/customer/leaderboard')}
              >
                Ana Liderlik Tablosuna Dön
              </Button>
            </motion.div>

            {/* Header Stats */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 border-none shadow-2xl">
                <CardBody className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center text-white">
                      <div className="flex items-center justify-center mb-2">
                        <Users className="w-8 h-8" />
                      </div>
                      <div className="text-3xl font-bold mb-1">{users.length}</div>
                      <div className="text-sm opacity-90">Yarışmacı</div>
                    </div>

                    <div className="text-center text-white">
                      <div className="flex items-center justify-center mb-2">
                        <Zap className="w-8 h-8" />
                      </div>
                      <div className="text-3xl font-bold mb-1">{users.filter(u => u.isOnline).length}</div>
                      <div className="text-sm opacity-90">Çevrimiçi</div>
                    </div>

                    <div className="text-center text-white">
                      <div className="flex items-center justify-center mb-2">
                        <Trophy className="w-8 h-8" />
                      </div>
                      <div className="text-xl font-bold mb-1 truncate px-2">{topUsers[0]?.username}</div>
                      <div className="text-sm opacity-90">Lider</div>
                    </div>

                    <div className="text-center text-white">
                      <div className="flex items-center justify-center mb-2">
                        <Clock className="w-8 h-8" />
                      </div>
                      <div className="text-xl font-bold mb-1">
                        {lastUpdate.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                      </div>
                      <div className="text-sm opacity-90">Son Güncelleme</div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Controls */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="shadow-lg border-2 border-purple-100 dark:border-purple-900/30">
                <CardBody className="p-4">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Chip
                        color={autoRefresh ? 'success' : 'default'}
                        variant="dot"
                        size="lg"
                      >
                        {autoRefresh ? 'Otomatik Yenileme Açık' : 'Otomatik Yenileme Kapalı'}
                      </Chip>
                      <Chip variant="flat" size="lg" color="secondary">
                        Her 5 saniyede bir güncellenir
                      </Chip>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        color="secondary"
                        variant={autoRefresh ? 'solid' : 'flat'}
                        onPress={() => setAutoRefresh(!autoRefresh)}
                        startContent={<RefreshCw className={`w-4 h-4 ${autoRefresh ? 'animate-spin' : ''}`} />}
                      >
                        {autoRefresh ? 'Durdur' : 'Başlat'}
                      </Button>
                      <Button
                        color="primary"
                        variant="flat"
                        onPress={() => {
                          setUsers(generateMockUsers())
                          setLastUpdate(new Date())
                        }}
                        startContent={<Zap className="w-4 h-4" />}
                      >
                        Manuel Yenile
                      </Button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Top 3 Podium */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 max-w-5xl mx-auto mb-8">
                {topUsers.map((user, index) => {
                  const podium = getPodiumPosition(user.rank)
                  const league = getLeagueInfo(user.points)
                  
                  return (
                    <motion.div
                      key={user.id}
                      className={`${podium.position} flex flex-col`}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                      layout
                    >
                      <Card 
                        className={`bg-gradient-to-br ${podium.color} border-none shadow-2xl hover:scale-105 transition-transform duration-300 h-full relative overflow-hidden`}
                      >
                        {/* Live pulse animation */}
                        {user.isOnline && (
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
                        )}
                        
                        <CardBody className="p-4 sm:p-5 flex flex-col items-center relative z-10">
                          {/* Icon */}
                          <motion.div 
                            className="text-2xl sm:text-3xl md:text-4xl mb-2"
                            animate={{ 
                              rotate: [0, 10, -10, 0],
                              scale: [1, 1.1, 1]
                            }}
                            transition={{ 
                              duration: 2, 
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          >
                            {podium.icon}
                          </motion.div>

                          {/* Avatar */}
                          <div className="relative mb-3">
                            <NextUIBadge 
                              content={`#${user.rank}`}
                              color={user.rank === 1 ? "warning" : "default"}
                              placement="top-right"
                              className="font-bold text-xs"
                            >
                              <Avatar 
                                src={user.avatar}
                                className={`
                                  ${user.rank === 1 ? 'w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32' : 'w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28'}
                                  ring-4 ring-white/80 shadow-xl
                                `}
                              />
                            </NextUIBadge>
                            {user.isVip && (
                              <motion.div 
                                className="absolute -bottom-1 -right-1 bg-purple-500 rounded-full p-1 sm:p-1.5"
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                              >
                                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                              </motion.div>
                            )}
                            {user.isOnline && (
                              <motion.div 
                                className="absolute -top-1 -left-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"
                                animate={{ scale: [1, 1.3, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                              />
                            )}
                          </div>

                          {/* User Info */}
                          <div className="text-center text-white w-full">
                            <h3 className={`font-bold mb-2 truncate ${user.rank === 1 ? 'text-base sm:text-lg md:text-xl' : 'text-sm sm:text-base md:text-lg'}`}>
                              {user.username}
                            </h3>
                            
                            {/* League Badge */}
                            <div className="flex justify-center mb-3">
                              <Chip 
                                size="sm"
                                className={`bg-gradient-to-r ${league.gradient} text-white font-semibold text-xs`}
                                startContent={<span className="text-xs">{league.icon}</span>}
                              >
                                <span className="hidden sm:inline">{league.name}</span>
                                <span className="sm:hidden">{league.icon}</span>
                              </Chip>
                            </div>

                            {/* Points */}
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 mb-2 w-full">
                              <div className={`font-bold ${user.rank === 1 ? 'text-xl sm:text-2xl md:text-3xl' : 'text-lg sm:text-xl md:text-2xl'}`}>
                                {user.points.toLocaleString()}
                              </div>
                              <div className="text-xs sm:text-sm text-white/80">Puan</div>
                            </div>

                            {/* Badges & Streak */}
                            <div className="grid grid-cols-2 gap-2">
                              <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm text-white/90 bg-white/10 backdrop-blur-sm rounded-lg py-2 px-2">
                                <Award className="w-3 h-3 sm:w-4 sm:h-4" />
                                <span className="font-medium">{user.totalBadges}</span>
                              </div>
                              <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm text-white/90 bg-white/10 backdrop-blur-sm rounded-lg py-2 px-2">
                                <Flame className="w-3 h-3 sm:w-4 sm:h-4" />
                                <span className="font-medium">{user.streak}</span>
                              </div>
                            </div>
                          </div>
                        </CardBody>
                      </Card>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>

            {/* Rest of the Leaderboard */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="shadow-lg border-2 border-purple-100 dark:border-purple-900/30">
                <CardBody className="p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-purple-600" />
                      Canlı Sıralama
                    </h3>
                    <Chip color="secondary" variant="flat" size="sm">
                      {otherUsers.length} Kullanıcı
                    </Chip>
                  </div>

                  <div className="space-y-3">
                    <AnimatePresence>
                      {otherUsers.map((user, index) => {
                        const league = getLeagueInfo(user.points)
                        
                        return (
                          <motion.div
                            key={user.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3, delay: index * 0.02 }}
                            layout
                          >
                            <Card 
                              className={`
                                hover:shadow-lg hover:scale-[1.02] transition-all duration-300 
                                border ${user.isOnline ? 'border-green-200 dark:border-green-700' : 'border-gray-200 dark:border-gray-700'}
                              `}
                            >
                              <CardBody className="p-4">
                                <div className="flex items-center gap-3 sm:gap-4">
                                  {/* Rank Number */}
                                  <div className="flex-shrink-0 w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 flex items-center justify-center">
                                    <span className="font-bold text-purple-700 dark:text-purple-300">
                                      #{user.rank}
                                    </span>
                                  </div>

                                  {/* Avatar */}
                                  <div className="relative flex-shrink-0">
                                    <Avatar 
                                      src={user.avatar}
                                      className="w-12 h-12 sm:w-14 sm:h-14"
                                    />
                                    {user.isOnline && (
                                      <motion.div 
                                        className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"
                                        animate={{ scale: [1, 1.3, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                      />
                                    )}
                                    {user.isVip && (
                                      <div className="absolute -bottom-1 -left-1 bg-purple-500 rounded-full p-0.5">
                                        <Sparkles className="w-3 h-3 text-white" />
                                      </div>
                                    )}
                                  </div>

                                  {/* User Info */}
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                      <h4 className="font-semibold text-sm sm:text-base truncate">
                                        {user.username}
                                      </h4>
                                      {user.isVip && (
                                        <Chip size="sm" color="secondary" variant="flat" className="text-xs">
                                          VIP
                                        </Chip>
                                      )}
                                    </div>
                                    
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <Chip 
                                        size="sm"
                                        className={`bg-gradient-to-r ${league.gradient} text-white text-xs`}
                                        startContent={<span className="text-xs">{league.icon}</span>}
                                      >
                                        {league.name}
                                      </Chip>
                                      <span className="text-xs text-gray-500 dark:text-gray-400">
                                        {user.recentActivity}
                                      </span>
                                    </div>
                                  </div>

                                  {/* Stats */}
                                  <div className="flex items-center gap-4">
                                    {/* Points */}
                                    <div className="text-right flex-shrink-0">
                                      <div className="font-bold text-lg sm:text-xl text-purple-600 dark:text-purple-400">
                                        {user.points.toLocaleString()}
                                      </div>
                                      <div className="text-xs text-gray-500 dark:text-gray-400">
                                        puan
                                      </div>
                                    </div>

                                    {/* Trend */}
                                    <div className="w-8 flex justify-center flex-shrink-0">
                                      {user.trend !== 'same' && (
                                        <Tooltip content={`${Math.abs(user.rankChange)} sıra ${user.trend === 'up' ? 'yükseldi' : 'düştü'}`}>
                                          <div className={`flex flex-col items-center ${
                                            user.trend === 'up' ? 'text-green-600' : 'text-red-600'
                                          }`}>
                                            {getTrendIcon(user.trend)}
                                            <span className="text-xs font-bold">{Math.abs(user.rankChange)}</span>
                                          </div>
                                        </Tooltip>
                                      )}
                                    </div>

                                    {/* View Icon */}
                                    <div className="flex-shrink-0 hidden sm:block">
                                      <Eye className="w-5 h-5 text-gray-400" />
                                    </div>
                                  </div>
                                </div>
                              </CardBody>
                            </Card>
                          </motion.div>
                        )
                      })}
                    </AnimatePresence>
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

export default LiveLeaderboardPage
