import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardBody, Avatar, Chip, Tabs, Tab, Button, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Progress, Tooltip, Badge as NextUIBadge } from '@nextui-org/react'
import { Trophy, Crown, Medal, Star, TrendingUp, Users, Zap, Target, Eye, Sparkles, ArrowUp, ArrowDown, Flame, Award, BarChart3, Calendar, Filter, MessageCircle, Heart, Gift } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import { useBadgeSystem } from '../../hooks/useBadgeSystem'
import { Badge } from '../../types/badge'
import { BADGE_LEVELS } from '../../data/badges'

interface UserProfile {
  userId: string
  username: string
  avatar: string
  rank: number
  totalPoints: number
  totalBadges: number
  level: number
  topBadges: Badge[]
  isVip: boolean
  weeklyGrowth: number
  monthlyGrowth: number
  streak: number
}

function LeaderboardPage() {
  const { leaderboard, userStats, isLoading } = useBadgeSystem('current-user')
  const [activeTab, setActiveTab] = useState('overall')
  const [timeFilter, setTimeFilter] = useState('all-time')
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null)
  const [showProfileModal, setShowProfileModal] = useState(false)

  const getLeagueInfo = (points: number) => {
    const league = [...BADGE_LEVELS].reverse().find(level => points >= level.requiredPoints) || BADGE_LEVELS[0]
    return league
  }

  const getPodiumPosition = (rank: number) => {
    switch(rank) {
      case 1: return { height: 'h-32', color: 'from-yellow-400 to-yellow-600', icon: '👑', position: 'order-2' }
      case 2: return { height: 'h-24', color: 'from-gray-300 to-gray-500', icon: '🥈', position: 'order-1' }
      case 3: return { height: 'h-20', color: 'from-orange-400 to-orange-600', icon: '🥉', position: 'order-3' }
      default: return { height: 'h-16', color: 'from-blue-400 to-blue-600', icon: '🏅', position: '' }
    }
  }

  const handleViewProfile = (user: any) => {
    const detailedProfile: UserProfile = {
      ...user,
      weeklyGrowth: Math.floor(Math.random() * 200) - 50,
      monthlyGrowth: Math.floor(Math.random() * 500) - 100,
      streak: Math.floor(Math.random() * 30)
    }
    setSelectedUser(detailedProfile)
    setShowProfileModal(true)
  }

  const topUsers = leaderboard.slice(0, 3)
  const otherUsers = leaderboard.slice(3, 20)

  if (isLoading) {
    return (
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
        <Sidebar userType="customer" />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header title="Liderlik Tablosu" subtitle="Sıralama yükleniyor..." userType="customer" />
          <main className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <motion.div 
                className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <p className="text-gray-600 dark:text-gray-400">Liderlik tablosu yükleniyor...</p>
            </div>
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 via-purple-50/20 to-blue-50/20 dark:from-gray-900 dark:via-purple-900/10 dark:to-blue-900/10">
      <Sidebar userType="customer" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="Liderlik Tablosu" 
          subtitle="En başarılı rozet koleksiyoncularını keşfet"
          userType="customer" 
        />
        
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
            
            {/* Hero Stats Banner */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 border-none shadow-2xl">
                <CardBody className="p-6 sm:p-8">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    {/* Left Side */}
                    <div className="flex items-center gap-4">
                      <motion.div 
                        className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm"
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <Trophy className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                      </motion.div>
                      <div className="text-white">
                        <h2 className="text-2xl sm:text-3xl font-bold mb-1">Liderlik Tablosu</h2>
                        <p className="text-white/90 text-sm sm:text-base">Topluluğun en iyileriyle yarış!</p>
                      </div>
                    </div>

                    {/* Right Side - Your Stats */}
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

                    <div className="flex items-center gap-2">
                      <Chip 
                        startContent={<Users className="w-4 h-4" />}
                        color="secondary"
                        variant="flat"
                      >
                        {leaderboard.length} Kullanıcı
                      </Chip>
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
                        onPress={() => handleViewProfile(user)}
                        className={`bg-gradient-to-br ${podium.color} border-none shadow-2xl hover:scale-105 transition-transform duration-300 h-full`}
                      >
                        <CardBody className="p-4 sm:p-5 flex flex-col items-center">
                          {/* Crown/Medal Icon */}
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

                          {/* Avatar */}
                          <div className="relative mb-3">
                            <NextUIBadge 
                              content={`#${user.rank}`}
                              color={user.rank === 1 ? "warning" : "default"}
                              placement="top-right"
                              className="font-bold text-xs"
                              classNames={{
                                badge: "text-xs px-1.5"
                              }}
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

                          {/* User Info */}
                          <div className="text-center text-white w-full">
                            <h3 className={`font-bold mb-2 truncate ${user.rank === 1 ? 'text-base sm:text-lg md:text-xl' : 'text-sm sm:text-base md:text-lg'}`}>
                              {user.username}
                            </h3>
                            
                            {/* League Badge */}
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

                            {/* Points */}
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 mb-2 w-full">
                              <div className={`font-bold ${user.rank === 1 ? 'text-xl sm:text-2xl md:text-3xl' : 'text-lg sm:text-xl md:text-2xl'}`}>
                                {user.totalPoints.toLocaleString()}
                              </div>
                              <div className="text-xs sm:text-sm text-white/80">Puan</div>
                            </div>

                            {/* Badges Count */}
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

            {/* Rest of Leaderboard */}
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
                      {otherUsers.length} Kullanıcı
                    </Chip>
                  </div>

                  <div className="space-y-3">
                    <AnimatePresence>
                      {otherUsers.map((user, index) => {
                        const league = getLeagueInfo(user.totalPoints)
                        
                        return (
                          <motion.div
                            key={user.userId}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                          >
                            <Card 
                              isPressable
                              onPress={() => handleViewProfile(user)}
                              className="hover:shadow-lg hover:scale-[1.02] transition-all duration-300 border border-gray-200 dark:border-gray-700"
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
                                    {user.isVip && (
                                      <div className="absolute -top-1 -right-1 bg-purple-500 rounded-full p-0.5">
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
                                        {user.totalBadges} rozet
                                      </span>
                                    </div>
                                  </div>

                                  {/* Points */}
                                  <div className="text-right flex-shrink-0">
                                    <div className="font-bold text-lg sm:text-xl text-purple-600 dark:text-purple-400">
                                      {user.totalPoints.toLocaleString()}
                                    </div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">
                                      puan
                                    </div>
                                  </div>

                                  {/* Arrow */}
                                  <div className="flex-shrink-0 hidden sm:block">
                                    <Eye className="w-5 h-5 text-gray-400" />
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

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
            >
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 border-none">
                <CardBody className="p-4 text-white text-center">
                  <Users className="w-8 h-8 mx-auto mb-2 opacity-80" />
                  <div className="text-2xl font-bold mb-1">{leaderboard.length}</div>
                  <div className="text-xs opacity-90">Toplam Kullanıcı</div>
                </CardBody>
              </Card>

              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 border-none">
                <CardBody className="p-4 text-white text-center">
                  <Award className="w-8 h-8 mx-auto mb-2 opacity-80" />
                  <div className="text-2xl font-bold mb-1">
                    {leaderboard.reduce((sum, u) => sum + u.totalBadges, 0)}
                  </div>
                  <div className="text-xs opacity-90">Toplam Rozet</div>
                </CardBody>
              </Card>

              <Card className="bg-gradient-to-br from-pink-500 to-pink-600 border-none">
                <CardBody className="p-4 text-white text-center">
                  <Star className="w-8 h-8 mx-auto mb-2 opacity-80" />
                  <div className="text-2xl font-bold mb-1">
                    {Math.floor(leaderboard.reduce((sum, u) => sum + u.totalPoints, 0) / leaderboard.length)}
                  </div>
                  <div className="text-xs opacity-90">Ortalama Puan</div>
                </CardBody>
              </Card>

              <Card className="bg-gradient-to-br from-orange-500 to-orange-600 border-none">
                <CardBody className="p-4 text-white text-center">
                  <Flame className="w-8 h-8 mx-auto mb-2 opacity-80" />
                  <div className="text-2xl font-bold mb-1">{topUsers[0]?.totalPoints || 0}</div>
                  <div className="text-xs opacity-90">En Yüksek Puan</div>
                </CardBody>
              </Card>
            </motion.div>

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
            classNames={{
              backdrop: "bg-gradient-to-t from-zinc-900 to-zinc-900/10 backdrop-opacity-20"
            }}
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
                    {/* Stats Overview */}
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

                    {/* Growth Stats */}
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

                    {/* Top Badges */}
                    <div>
                      <h4 className="font-semibold flex items-center gap-2 mb-3">
                        <Star className="w-4 h-4" />
                        En İyi Rozetler
                      </h4>
                      <div className="grid grid-cols-3 gap-3">
                        {selectedUser.topBadges.slice(0, 6).map((badge, index) => (
                          <Tooltip key={index} content={badge.name}>
                            <Card isPressable className="hover:scale-105 transition-transform">
                              <CardBody className="p-3 text-center">
                                <div className="text-3xl mb-1">{badge.icon}</div>
                                <div className="text-xs font-medium truncate">{badge.name}</div>
                              </CardBody>
                            </Card>
                          </Tooltip>
                        ))}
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
    </div>
  )
}

export default LeaderboardPage
