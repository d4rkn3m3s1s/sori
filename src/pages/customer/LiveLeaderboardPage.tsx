import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardBody, Avatar, Chip, Button, Progress, Tooltip, Badge as NextUIBadge, Tabs, Tab, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from '@nextui-org/react'
import { 
  Trophy, Crown, Medal, Star, TrendingUp, ArrowUp, ArrowDown, 
  Zap, Target, Flame, Award, Users, Clock, RefreshCw,
  Sparkles, Eye, BarChart3, Calendar, MessageCircle
} from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import { useBadgeSystem } from '../../hooks/useBadgeSystem'
import { BADGE_LEVELS } from '../../data/badges'
import { NeoCharityWrapper, AuroraScene } from '../../components/ui/NeoCharityWrapper'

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

interface UserProfile {
  userId: string
  username: string
  avatar: string
  rank: number
  totalPoints: number
  totalBadges: number
  level: number
  topBadges: any[]
  isVip: boolean
  weeklyGrowth: number
  monthlyGrowth: number
  streak: number
}

function LiveLeaderboardPage() {
  const { leaderboard, userStats, isLoading } = useBadgeSystem('current-user')
  const [activeTab, setActiveTab] = useState('live')
  const [timeFilter, setTimeFilter] = useState('all-time')
  const [users, setUsers] = useState<LiveUser[]>([])
  const [lastUpdate, setLastUpdate] = useState(new Date())
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null)
  const [showProfileModal, setShowProfileModal] = useState(false)

  const avatars = [
    '/images/avatar/AVATAR KADIN 10.svg',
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
    '/images/avatar/AVATAR ERKEK 8.svg',
    '/images/avatar/AVATAR KADIN 10.svg',
    '/images/avatar/AVATAR ERKEK 8.svg',
    '/images/avatar/AVATAR KADIN 1.svg',
    '/images/avatar/AVATAR ERKEK 10.svg',
    '/images/avatar/AVATAR ERKEK 11.svg',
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

  const getLeagueTheme = (rank: number) => {
    if (rank === 1) return {
      name: 'ZENOR',
      theme: 'dragon',
      colors: {
        border: 'border-yellow-500 border-[6px]', // Daha kalın çerçeve
        shadow: 'shadow-[0_0_80px_rgba(234,179,8,0.6)]', // Daha güçlü glow
        gradient: 'from-red-950 via-orange-900 to-purple-950',
        text: 'text-yellow-400',
        icon: 'text-yellow-500',
        badge: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50'
      },
      icon: <Crown className="w-8 h-8 text-yellow-400" />,
      effect: 'dragon-scales'
    }
    if (rank === 2) return {
      name: 'VETRA',
      theme: 'air',
      colors: {
        border: 'border-cyan-400 border-4',
        shadow: 'shadow-[0_0_60px_rgba(34,211,238,0.5)]',
        gradient: 'from-cyan-950 via-blue-950 to-slate-950',
        text: 'text-cyan-300',
        icon: 'text-cyan-400',
        badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
      },
      icon: <Zap className="w-6 h-6 text-cyan-400" />,
      effect: 'wind-flow'
    }
    if (rank === 3) return {
      name: 'ETERON',
      theme: 'light',
      colors: {
        border: 'border-indigo-400 border-4',
        shadow: 'shadow-[0_0_60px_rgba(129,140,248,0.5)]',
        gradient: 'from-indigo-950 via-violet-950 to-fuchsia-950',
        text: 'text-indigo-300',
        icon: 'text-indigo-400',
        badge: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/50'
      },
      icon: <Sparkles className="w-6 h-6 text-indigo-400" />,
      effect: 'light-beams'
    }
    return {
      name: 'STANDART',
      theme: 'standard',
      colors: {
        border: 'border-white/10 border',
        shadow: 'shadow-lg',
        gradient: 'from-gray-900/80 to-gray-800/80',
        text: 'text-gray-300',
        icon: 'text-gray-400',
        badge: 'bg-gray-500/20 text-gray-300 border-gray-500/50'
      },
      icon: <Medal className="w-6 h-6 text-gray-400" />,
      effect: 'none'
    }
  }

  const getPodiumPosition = (rank: number) => {
    switch(rank) {
      case 1: return { 
        position: 'order-2 scale-110 z-20',
        color: 'from-yellow-400/20 to-yellow-600/30',
        icon: <Crown className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-yellow-400" />
      }
      case 2: return { 
        position: 'order-1 scale-100 z-10 mt-8',
        color: 'from-gray-300/20 to-gray-500/30',
        icon: <Medal className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-gray-300" />
      }
      case 3: return { 
        position: 'order-3 scale-100 z-10 mt-8',
        color: 'from-orange-400/20 to-orange-600/30',
        icon: <Trophy className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-orange-400" />
      }
      default: return { 
        position: '',
        color: 'from-gray-500/20 to-gray-700/30',
        icon: <Medal className="w-6 h-6 text-gray-400" />
      }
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
    <NeoCharityWrapper>
      <AuroraScene />
      <Sidebar userType="customer" />
      
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <Header 
          title="📊 Liderlik Tablosu" 
          subtitle={activeTab === 'live' ? 'Anlık sıralama ve rekabet durumu' : 'En başarılı rozet koleksiyoncularını keşfet'}
          userType="customer" 
        />
        
        <main className="flex-1 overflow-y-auto relative">
          <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6 relative z-10">
            
            {/* Tabs */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="shadow-lg border-2 border-purple-100 dark:border-purple-900/30">
                <CardBody className="p-4">
                  <Tabs 
                    selectedKey={activeTab}
                    onSelectionChange={(key) => setActiveTab(key as string)}
                    color="secondary"
                    variant="bordered"
                    classNames={{
                      tabList: "gap-2",
                      cursor: "bg-gradient-to-r from-purple-500 to-pink-500",
                      tab: "px-4 py-2"
                    }}
                  >
                    <Tab 
                      key="live" 
                      title={
                        <div className="flex items-center gap-2">
                          <Zap className="w-4 h-4" />
                          <span>Canlı</span>
                        </div>
                      } 
                    />
                    <Tab 
                      key="overall" 
                      title={
                        <div className="flex items-center gap-2">
                          <Trophy className="w-4 h-4" />
                          <span>Genel</span>
                        </div>
                      } 
                    />
                  </Tabs>
                </CardBody>
              </Card>
            </motion.div>

            {/* Live Tab Content */}
            {activeTab === 'live' && (
              <>
                {/* Header Stats */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Card className="relative bg-black/40 border border-white/10 backdrop-blur-2xl shadow-[0_25px_80px_rgba(139,92,246,0.3)]">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 via-pink-500/30 to-blue-500/30" />
                    <CardBody className="p-6 relative z-10">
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
              <Card className="relative bg-black/40 border border-white/10 backdrop-blur-2xl shadow-[0_8px_32px_rgba(139,92,246,0.3)]">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10" />
                <CardBody className="p-4 relative z-10">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Chip
                        className={autoRefresh ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-black font-semibold' : 'bg-white/10 text-white border-white/20'}
                        variant="dot"
                        size="lg"
                      >
                        {autoRefresh ? 'Otomatik Yenileme Açık' : 'Otomatik Yenileme Kapalı'}
                      </Chip>
                      <Chip className="bg-white/10 text-white border-white/20" size="lg">
                        Her 5 saniyede bir güncellenir
                      </Chip>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        className={autoRefresh ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-[0_4px_20px_rgba(139,92,246,0.4)]' : 'bg-white/10 text-white border-white/20'}
                        variant={autoRefresh ? 'solid' : 'bordered'}
                        onPress={() => setAutoRefresh(!autoRefresh)}
                        startContent={<RefreshCw className={`w-4 h-4 ${autoRefresh ? 'animate-spin' : ''}`} />}
                      >
                        {autoRefresh ? 'Durdur' : 'Başlat'}
                      </Button>
                      <Button
                        className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-[0_4px_20px_rgba(59,130,246,0.4)]"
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
              <div className="flex flex-col sm:flex-row items-end justify-center gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto mb-12 px-4">
                {topUsers.map((user, index) => {
                  const podium = getPodiumPosition(user.rank)
                  const theme = getLeagueTheme(user.rank)
                  
                  return (
                    <motion.div
                      key={user.id}
                      className={`${podium.position} flex flex-col w-full sm:w-1/3 max-w-[320px]`}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                      layout
                    >
                      {/* League Name Badge */}
                      <div className="flex justify-center mb-4 relative z-20">
                         <motion.div
                           initial={{ y: 20, opacity: 0 }}
                           animate={{ y: 0, opacity: 1 }}
                           className={`
                             px-6 py-2 rounded-xl border-2 backdrop-blur-xl font-black tracking-[0.2em] text-base
                             shadow-xl transform hover:scale-105 transition-transform
                             ${theme.colors.badge}
                           `}
                         >
                           {theme.name}
                         </motion.div>
                      </div>

                      <Card 
                        className={`
                          relative backdrop-blur-2xl transition-all duration-500 overflow-hidden
                          ${theme.colors.border} ${theme.colors.shadow}
                          ${user.rank === 1 ? 'h-[500px] rounded-[2rem]' : 'h-[420px] rounded-3xl'}
                        `}
                      >
                        {/* Theme Specific Backgrounds & Effects */}
                        <div className={`absolute inset-0 bg-gradient-to-b ${theme.colors.gradient} opacity-100`} />
                        
                        {/* Zenor Dragon Effect - Güçlendirilmiş */}
                        {user.rank === 1 && (
                          <>
                            <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/scales.png')] bg-repeat" />
                            <div className="absolute -top-32 -right-32 w-96 h-96 bg-orange-500/30 blur-[100px] animate-pulse mix-blend-screen" />
                            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-red-900/50 to-transparent" />
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
                            {/* Dragon Wing hints */}
                            <div className="absolute top-10 -left-10 w-40 h-40 bg-red-500/10 rotate-45 blur-2xl" />
                            <div className="absolute top-10 -right-10 w-40 h-40 bg-red-500/10 -rotate-45 blur-2xl" />
                          </>
                        )}

                        {/* Vetra Air Effect - Güçlendirilmiş */}
                        {user.rank === 2 && (
                          <>
                             <div className="absolute inset-0 opacity-40 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]" />
                             <div className="absolute -top-20 -left-20 w-80 h-80 bg-cyan-400/20 blur-[80px] animate-pulse" />
                             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/10 to-blue-900/30" />
                             {/* Wind lines */}
                             <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent opacity-50" />
                             <div className="absolute top-3/4 right-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent opacity-50" />
                          </>
                        )}

                        {/* Eteron Light Effect - Güçlendirilmiş */}
                        {user.rank === 3 && (
                          <>
                            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
                            <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-500/20 blur-[80px] animate-pulse" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle,rgba(129,140,248,0.1)_0%,transparent_70%)]" />
                            {/* Light Beams */}
                            <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,rgba(129,140,248,0.1)_20deg,transparent_40deg)] animate-[spin_10s_linear_infinite]" />
                          </>
                        )}

                        <CardBody className="p-0 relative z-10 h-full flex flex-col items-center justify-between py-8">
                          {/* Rank Indicator */}
                          <div className="absolute top-4 right-4 z-30">
                            <div className={`
                              w-12 h-12 rounded-xl flex items-center justify-center font-black text-2xl border-2
                              bg-black/50 backdrop-blur-xl shadow-lg ${theme.colors.border} ${theme.colors.text}
                            `}>
                              #{user.rank}
                            </div>
                          </div>

                          {/* Avatar Section */}
                          <div className="relative mt-8">
                            <div className={`
                              relative rounded-full p-1.5 shadow-2xl
                              ${user.rank === 1 ? 'bg-gradient-to-r from-yellow-500 via-red-500 to-yellow-500 animate-border-spin' : ''}
                              ${user.rank === 2 ? 'bg-gradient-to-r from-cyan-300 via-white to-cyan-300' : ''}
                              ${user.rank === 3 ? 'bg-gradient-to-r from-indigo-300 via-purple-300 to-indigo-300' : ''}
                            `}>
                              <Avatar 
                                src={user.avatar}
                                className={`
                                  ${user.rank === 1 ? 'w-36 h-36' : 'w-28 h-28'}
                                  border-4 border-black shadow-inner
                                `}
                              />
                              {/* Crown for Zenor */}
                              {user.rank === 1 && (
                                <motion.div 
                                  className="absolute -top-10 left-1/2 -translate-x-1/2 text-6xl filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] z-20"
                                  animate={{ y: [0, -8, 0], rotate: [0, 2, -2, 0] }}
                                  transition={{ duration: 3, repeat: Infinity }}
                                >
                                  👑
                                </motion.div>
                              )}
                            </div>
                            
                            {/* Status Indicators */}
                            {user.isOnline && (
                              <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full border-2 border-black shadow-[0_0_10px_rgba(34,197,94,0.6)] animate-pulse" />
                            )}
                          </div>

                          {/* User Details */}
                          <div className="text-center w-full px-4 space-y-4">
                            <div>
                              <h3 className={`font-bold tracking-wide ${theme.colors.text} ${user.rank === 1 ? 'text-2xl' : 'text-xl'}`}>
                                {user.username}
                              </h3>
                              <div className="flex items-center justify-center gap-2 mt-1 opacity-80 text-white text-sm">
                                {theme.icon}
                                <span className="uppercase tracking-wider text-xs font-medium">{theme.name} LİGİ</span>
                              </div>
                            </div>

                            <div className={`
                              mx-4 py-3 rounded-xl bg-black/20 backdrop-blur-sm border border-white/5
                              flex flex-col items-center justify-center gap-1
                            `}>
                              <span className={`text-3xl font-black tracking-tighter text-white`}>
                                {user.points.toLocaleString()}
                              </span>
                              <span className="text-[10px] uppercase tracking-widest text-white/50">Toplam Puan</span>
                            </div>

                            <div className="flex items-center justify-center gap-4 text-sm text-white/70">
                              <div className="flex items-center gap-1">
                                <Award className="w-4 h-4" />
                                <span>{user.totalBadges}</span>
                              </div>
                              <div className="w-px h-4 bg-white/10" />
                              <div className="flex items-center gap-1">
                                <Flame className="w-4 h-4" />
                                <span>{user.streak}</span>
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
              <Card className="relative bg-black/40 border border-white/10 backdrop-blur-2xl shadow-[0_8px_32px_rgba(139,92,246,0.3)]">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10" />
                <CardBody className="p-4 sm:p-6 relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                      <BarChart3 className="w-5 h-5 text-purple-400" />
                      Canlı Sıralama
                    </h3>
                    <Chip className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold" size="sm">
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
                              className={`relative bg-black/40 border ${user.isOnline ? 'border-green-400/30' : 'border-white/10'} backdrop-blur-2xl hover:shadow-[0_12px_48px_rgba(139,92,246,0.5)] hover:scale-[1.02] transition-all duration-300`}
                            >
                              <div className={`absolute inset-0 ${user.isOnline ? 'bg-gradient-to-br from-green-500/10 to-emerald-500/10' : 'bg-gradient-to-br from-purple-500/5 to-pink-500/5'}`} />
                              <CardBody className="p-4 relative z-10">
                                <div className="flex items-center gap-3 sm:gap-4">
                                  {/* Rank Number */}
                                  <div className="flex-shrink-0 w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-gradient-to-br from-purple-500/30 to-pink-500/30 flex items-center justify-center border border-white/10">
                                    <span className="font-bold text-white">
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
              </>
            )}

            {/* Overall Tab Content */}
            {activeTab === 'overall' && !isLoading && (
              <>
                {/* Hero Stats Banner */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Card className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 border-none shadow-2xl">
                    <CardBody className="p-6 sm:p-8">
                      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-4">
                          <motion.div 
                            className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm"
                            animate={{ rotate: [0, 5, -5, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                          >
                            <Trophy className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                          </motion.div>
                          <div className="text-white">
                            <h2 className="text-2xl sm:text-3xl font-bold mb-1">Genel Liderlik Tablosu</h2>
                            <p className="text-white/90 text-sm sm:text-base">Topluluğun en iyileriyle yarış!</p>
                          </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-white">
                          <div className="text-center bg-white/10 rounded-xl px-6 py-3 backdrop-blur-sm">
                            <div className="text-3xl font-bold">#{userStats?.rank || 0}</div>
                            <div className="text-xs text-white/80 mt-1">Senin Sıran</div>
                          </div>
                          <div className="text-center bg-white/10 rounded-xl px-6 py-3 backdrop-blur-sm">
                            <div className="text-3xl font-bold">{userStats?.totalPoints || 0}</div>
                            <div className="text-xs text-white/80 mt-1">Toplam Puan</div>
                          </div>
                          <div className="text-center bg-white/10 rounded-xl px-6 py-3 backdrop-blur-sm">
                            <div className="text-3xl font-bold">{userStats?.totalBadges || 0}</div>
                            <div className="text-xs text-white/80 mt-1">Rozet</div>
                          </div>
                        </div>
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>

                {/* Time Filters */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <Card className="shadow-lg border-2 border-purple-100 dark:border-purple-900/30">
                    <CardBody className="p-4">
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <Tabs 
                          selectedKey={timeFilter}
                          onSelectionChange={(key) => setTimeFilter(key as string)}
                          color="secondary"
                          variant="bordered"
                          classNames={{
                            tabList: "gap-2",
                            cursor: "bg-gradient-to-r from-purple-500 to-pink-500",
                            tab: "px-4 py-2"
                          }}
                        >
                          <Tab key="all-time" title={
                            <div className="flex items-center gap-2">
                              <Trophy className="w-4 h-4" />
                              <span className="hidden sm:inline">Tüm Zamanlar</span>
                              <span className="sm:hidden">Tümü</span>
                            </div>
                          } />
                          <Tab key="this-month" title={
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <span>Bu Ay</span>
                            </div>
                          } />
                          <Tab key="this-week" title={
                            <div className="flex items-center gap-2">
                              <Flame className="w-4 h-4" />
                              <span>Bu Hafta</span>
                            </div>
                          } />
                        </Tabs>
                        <Chip 
                          startContent={<Users className="w-4 h-4" />}
                          color="secondary"
                          variant="flat"
                        >
                          {leaderboard.length} Kullanıcı
                        </Chip>
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>

                {/* Top 3 Podium */}
                {leaderboard.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 max-w-5xl mx-auto mb-8">
                      {leaderboard.slice(0, 3).map((user, index) => {
                        const podium = getPodiumPosition(user.rank)
                        const league = getLeagueInfo(user.totalPoints)
                        
                        return (
                          <motion.div
                            key={user.userId}
                            className={`${podium.position} flex flex-col`}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                          >
                            <Card 
                              isPressable
                              onPress={() => {
                                const detailedProfile: UserProfile = {
                                  ...user,
                                  weeklyGrowth: Math.floor(Math.random() * 200) - 50,
                                  monthlyGrowth: Math.floor(Math.random() * 500) - 100,
                                  streak: Math.floor(Math.random() * 30)
                                }
                                setSelectedUser(detailedProfile)
                                setShowProfileModal(true)
                              }}
                              className={`bg-gradient-to-br ${podium.color} border-none shadow-2xl hover:scale-105 transition-transform duration-300 h-full`}
                            >
                              <CardBody className="p-4 sm:p-5 flex flex-col items-center">
                                <motion.div 
                                  className="text-2xl sm:text-3xl md:text-4xl mb-2"
                                  animate={{ 
                                    y: user.rank === 1 ? [0, -8, 0] : 0,
                                    rotate: user.rank === 1 ? [0, 5, -5, 0] : 0
                                  }}
                                  transition={{ 
                                    duration: 2, 
                                    repeat: Infinity, 
                                    ease: "easeInOut" 
                                  }}
                                >
                                  {podium.icon}
                                </motion.div>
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
                                </div>
                                <div className="text-center text-white w-full">
                                  <h3 className={`font-bold mb-2 truncate ${user.rank === 1 ? 'text-base sm:text-lg md:text-xl' : 'text-sm sm:text-base md:text-lg'}`}>
                                    {user.username}
                                  </h3>
                                  <div className="flex justify-center mb-3">
                                    <Chip 
                                      size="sm"
                                      className="bg-white/20 backdrop-blur-sm text-white font-semibold text-xs"
                                      startContent={<span className="text-xs">{league.icon}</span>}
                                    >
                                      <span className="hidden sm:inline">{league.name}</span>
                                      <span className="sm:hidden">{league.icon}</span>
                                    </Chip>
                                  </div>
                                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 mb-2 w-full">
                                    <div className={`font-bold ${user.rank === 1 ? 'text-xl sm:text-2xl md:text-3xl' : 'text-lg sm:text-xl md:text-2xl'}`}>
                                      {user.totalPoints.toLocaleString()}
                                    </div>
                                    <div className="text-xs sm:text-sm text-white/80">Puan</div>
                                  </div>
                                  <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm text-white/90 bg-white/10 backdrop-blur-sm rounded-lg py-2 px-3">
                                    <Award className="w-3 h-3 sm:w-4 sm:h-4" />
                                    <span className="font-medium">{user.totalBadges} Rozet</span>
                                  </div>
                                </div>
                              </CardBody>
                            </Card>
                          </motion.div>
                        )
                      })}
                    </div>
                  </motion.div>
                )}

                {/* Rest of Leaderboard */}
                {leaderboard.length > 3 && (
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
                            Sıralama
                          </h3>
                          <Chip color="secondary" variant="flat" size="sm">
                            {leaderboard.slice(3).length} Kullanıcı
                          </Chip>
                        </div>
                        <div className="space-y-3">
                          {leaderboard.slice(3, 20).map((user, index) => {
                            const league = getLeagueInfo(user.totalPoints)
                            
                            return (
                              <motion.div
                                key={user.userId}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                              >
                                <Card 
                                  isPressable
                                  onPress={() => {
                                    const detailedProfile: UserProfile = {
                                      ...user,
                                      weeklyGrowth: Math.floor(Math.random() * 200) - 50,
                                      monthlyGrowth: Math.floor(Math.random() * 500) - 100,
                                      streak: Math.floor(Math.random() * 30)
                                    }
                                    setSelectedUser(detailedProfile)
                                    setShowProfileModal(true)
                                  }}
                                  className="hover:shadow-lg hover:scale-[1.02] transition-all duration-300 border border-gray-200 dark:border-gray-700"
                                >
                                  <CardBody className="p-4">
                                    <div className="flex items-center gap-3 sm:gap-4">
                                      <div className="flex-shrink-0 w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 flex items-center justify-center">
                                        <span className="font-bold text-purple-700 dark:text-purple-300">
                                          #{user.rank}
                                        </span>
                                      </div>
                                      <div className="relative flex-shrink-0">
                                        <Avatar 
                                          src={user.avatar}
                                          className="w-12 h-12 sm:w-14 sm:h-14"
                                        />
                                        {user.isVip && (
                                          <div className="absolute -top-1 -right-1 bg-purple-500 rounded-full p-0.5">
                                            <Sparkles className="w-3 h-3 text-white" />
                                          </div>
                                        )}
                                      </div>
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
                                            {user.totalBadges} rozet
                                          </span>
                                        </div>
                                      </div>
                                      <div className="text-right flex-shrink-0">
                                        <div className="font-bold text-lg sm:text-xl text-purple-600 dark:text-purple-400">
                                          {user.totalPoints.toLocaleString()}
                                        </div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400">
                                          puan
                                        </div>
                                      </div>
                                      <div className="flex-shrink-0 hidden sm:block">
                                        <Eye className="w-5 h-5 text-gray-400" />
                                      </div>
                                    </div>
                                  </CardBody>
                                </Card>
                              </motion.div>
                            )
                          })}
                        </div>
                      </CardBody>
                    </Card>
                  </motion.div>
                )}
              </>
            )}

            {isLoading && activeTab === 'overall' && (
              <div className="flex items-center justify-center py-20">
                <motion.div 
                  className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              </div>
            )}

          </div>
        </main>
      </div>

      {/* User Profile Modal */}
      <AnimatePresence>
        {showProfileModal && selectedUser && (
          <Modal 
            isOpen={showProfileModal} 
            onClose={() => setShowProfileModal(false)}
            size="2xl"
            scrollBehavior="inside"
          >
            <ModalContent>
              {(onClose) => (
                <>
                  <ModalHeader className="flex flex-col gap-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                    <div className="flex items-center gap-3">
                      <Avatar 
                        src={selectedUser.avatar}
                        className="w-16 h-16 ring-4 ring-white"
                      />
                      <div>
                        <h3 className="text-xl font-bold">{selectedUser.username}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Chip size="sm" className="bg-white/20 text-white">
                            #{selectedUser.rank}
                          </Chip>
                          {selectedUser.isVip && (
                            <Chip size="sm" className="bg-white/20 text-white">
                              <Sparkles className="w-3 h-3 mr-1" />
                              VIP
                            </Chip>
                          )}
                        </div>
                      </div>
                    </div>
                  </ModalHeader>
                  <ModalBody className="py-6">
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20">
                        <CardBody className="p-4 text-center">
                          <Trophy className="w-6 h-6 mx-auto mb-2 text-purple-600" />
                          <div className="text-2xl font-bold text-purple-600">
                            {selectedUser.totalPoints.toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-600 dark:text-gray-400">Toplam Puan</div>
                        </CardBody>
                      </Card>
                      <Card className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20">
                        <CardBody className="p-4 text-center">
                          <Award className="w-6 h-6 mx-auto mb-2 text-pink-600" />
                          <div className="text-2xl font-bold text-pink-600">
                            {selectedUser.totalBadges}
                          </div>
                          <div className="text-xs text-gray-600 dark:text-gray-400">Rozet</div>
                        </CardBody>
                      </Card>
                      <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
                        <CardBody className="p-4 text-center">
                          <Flame className="w-6 h-6 mx-auto mb-2 text-orange-600" />
                          <div className="text-2xl font-bold text-orange-600">
                            {selectedUser.streak}
                          </div>
                          <div className="text-xs text-gray-600 dark:text-gray-400">Gün Serisi</div>
                        </CardBody>
                      </Card>
                    </div>
                    <div className="space-y-4 mb-6">
                      <h4 className="font-semibold flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" />
                        Büyüme İstatistikleri
                      </h4>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Haftalık Büyüme</span>
                            <span className={selectedUser.weeklyGrowth > 0 ? 'text-green-600' : 'text-red-600'}>
                              {selectedUser.weeklyGrowth > 0 ? '+' : ''}{selectedUser.weeklyGrowth} puan
                            </span>
                          </div>
                          <Progress 
                            value={Math.abs(selectedUser.weeklyGrowth)} 
                            maxValue={200}
                            color={selectedUser.weeklyGrowth > 0 ? 'success' : 'danger'}
                            size="sm"
                          />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Aylık Büyüme</span>
                            <span className={selectedUser.monthlyGrowth > 0 ? 'text-green-600' : 'text-red-600'}>
                              {selectedUser.monthlyGrowth > 0 ? '+' : ''}{selectedUser.monthlyGrowth} puan
                            </span>
                          </div>
                          <Progress 
                            value={Math.abs(selectedUser.monthlyGrowth)} 
                            maxValue={500}
                            color={selectedUser.monthlyGrowth > 0 ? 'success' : 'danger'}
                            size="sm"
                          />
                        </div>
                      </div>
                    </div>
                  </ModalBody>
                  <ModalFooter>
                    <Button color="danger" variant="light" onPress={onClose}>
                      Kapat
                    </Button>
                    <Button 
                      color="secondary"
                      startContent={<MessageCircle className="w-4 h-4" />}
                    >
                      Mesaj Gönder
                    </Button>
                  </ModalFooter>
                </>
              )}
            </ModalContent>
          </Modal>
        )}
      </AnimatePresence>
    </NeoCharityWrapper>
  )
}

export default LiveLeaderboardPage
