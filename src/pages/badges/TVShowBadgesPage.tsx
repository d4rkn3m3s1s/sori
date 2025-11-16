import { useState, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Card, CardBody, Button, Input, Tabs, Tab, Chip, Progress,
  Modal, ModalContent, ModalHeader, ModalBody, ModalFooter,
  Dropdown, DropdownTrigger, DropdownMenu, DropdownItem
} from '@nextui-org/react'
import { 
  Search, Trophy, Star, Filter, 
  ArrowLeft, Sparkles, Award,
  Tv, Film, Grid3x3, List,
  Heart, Info, Share2
} from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import { TV_SHOW_BADGES, GENRE_STATS, TOTAL_TV_BADGES } from '../../data/tvShowBadges'
import { Badge } from '../../types/badge'
import confetti from 'canvas-confetti'

function TVShowBadgesPage() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState<string>('all')
  const [selectedRarity, setSelectedRarity] = useState<string>('all')
  const [hoveredBadge, setHoveredBadge] = useState<string | null>(null)
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null)
  const [showBadgeModal, setShowBadgeModal] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set())

  // All badges are unlocked for testing
  const unlockedBadgeIds = TV_SHOW_BADGES.filter(b => b.unlocked).map(b => b.id)

  // Calculate stats
  const totalUnlocked = unlockedBadgeIds.length
  const totalPoints = TV_SHOW_BADGES
    .filter(b => unlockedBadgeIds.includes(b.id))
    .reduce((sum, b) => sum + b.points, 0)
  const completionPercentage = Math.round((totalUnlocked / TOTAL_TV_BADGES) * 100)

  // Filter badges
  const filteredBadges = useMemo(() => {
    return TV_SHOW_BADGES.filter(badge => {
      const matchesSearch = badge.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          badge.showName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          badge.description.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesGenre = selectedGenre === 'all' || badge.genre === selectedGenre
      const matchesRarity = selectedRarity === 'all' || badge.rarity === selectedRarity

      return matchesSearch && matchesGenre && matchesRarity
    })
  }, [searchQuery, selectedGenre, selectedRarity])

  // Group badges by genre
  const badgesByGenre = useMemo(() => {
    const genres: { [key: string]: Badge[] } = {}
    filteredBadges.forEach(badge => {
      const genre = badge.genre || 'Diğer'
      if (!genres[genre]) {
        genres[genre] = []
      }
      genres[genre].push(badge)
    })
    return genres
  }, [filteredBadges])

  const handleBadgeClick = useCallback((badge: Badge, event?: React.MouseEvent) => {
    if (unlockedBadgeIds.includes(badge.id)) {
      setSelectedBadge(badge)
      setShowBadgeModal(true)
      
      // Trigger confetti from click position
      if (event) {
        const rect = event.currentTarget.getBoundingClientRect()
        const x = (rect.left + rect.width / 2) / window.innerWidth
        const y = (rect.top + rect.height / 2) / window.innerHeight
        
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { x, y },
          colors: ['#8b5cf6', '#ec4899', '#3b82f6', '#10b981', '#f59e0b']
        })
      }
    }
  }, [unlockedBadgeIds])

  const toggleCardFlip = (badgeId: string) => {
    setFlippedCards(prev => {
      const newSet = new Set(prev)
      if (newSet.has(badgeId)) {
        newSet.delete(badgeId)
      } else {
        newSet.add(badgeId)
      }
      return newSet
    })
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-gray-500'
      case 'rare': return 'text-blue-500'
      case 'epic': return 'text-purple-500'
      case 'legendary': return 'text-yellow-500'
      default: return 'text-gray-500'
    }
  }

  const getRarityBg = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-100 dark:bg-gray-800'
      case 'rare': return 'bg-blue-100 dark:bg-blue-900/20'
      case 'epic': return 'bg-purple-100 dark:bg-purple-900/20'
      case 'legendary': return 'bg-yellow-100 dark:bg-yellow-900/20'
      default: return 'bg-gray-100 dark:bg-gray-800'
    }
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 via-purple-50/30 to-pink-50/30 dark:from-gray-900 dark:via-purple-900/20 dark:to-pink-900/20">
      <Sidebar userType="customer" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="📺 TV Show & Genel Rozetler" 
          subtitle="80+ rozet: Dizi karakterleri + Genel emoji rozetleri koleksiyonu"
          userType="customer" 
        />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Hero Section */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 p-8 md:p-12 shadow-2xl"
            >
              <div 
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                }}
              ></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <motion.h1 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                      className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3"
                    >
                      <motion.div
                        animate={{ 
                          scale: [1, 1.1, 1],
                          rotate: [0, 5, -5, 0]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <Sparkles className="w-8 h-8 md:w-10 md:h-10" />
                      </motion.div>
                      Rozet Koleksiyonun
                    </motion.h1>
                    <motion.p 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-white/90 text-sm md:text-base"
                    >
                      TV dizi karakterlerinden genel rozetlere kadar geniş bir koleksiyon
                    </motion.p>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Button
                      variant="flat"
                      className="bg-white/20 backdrop-blur-md text-white border-white/30"
                      startContent={<ArrowLeft className="w-4 h-4" />}
                      onClick={() => navigate('/customer/badges')}
                    >
                      Geri Dön
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Stats Overview - Modern Glass Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="bg-gradient-to-br from-purple-500 to-pink-500 border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardBody className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/80 text-xs font-medium mb-1">Toplam Rozet</p>
                        <p className="text-2xl md:text-3xl font-bold text-white">{TOTAL_TV_BADGES}</p>
                      </div>
                      <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                        <Tv className="w-6 h-6 md:w-8 md:h-8 text-white" />
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="bg-gradient-to-br from-blue-500 to-cyan-500 border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardBody className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/80 text-xs font-medium mb-1">Kazanılan</p>
                        <p className="text-2xl md:text-3xl font-bold text-white">{totalUnlocked}</p>
                      </div>
                      <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                        <Trophy className="w-6 h-6 md:w-8 md:h-8 text-white" />
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="bg-gradient-to-br from-green-500 to-emerald-500 border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardBody className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/80 text-xs font-medium mb-1">Toplam Puan</p>
                        <p className="text-2xl md:text-3xl font-bold text-white">{totalPoints.toLocaleString()}</p>
                      </div>
                      <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                        <Star className="w-6 h-6 md:w-8 md:h-8 text-white" />
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="bg-gradient-to-br from-orange-500 to-red-500 border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardBody className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/80 text-xs font-medium mb-1">Tamamlanma</p>
                        <p className="text-2xl md:text-3xl font-bold text-white">{completionPercentage}%</p>
                      </div>
                      <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                        <Award className="w-6 h-6 md:w-8 md:h-8 text-white" />
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            </motion.div>

            {/* Progress Bar - Modern Design */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-0 shadow-lg">
                <CardBody className="p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                          <Sparkles className="w-5 h-5 text-purple-500" />
                          Koleksiyon İlerlemesi
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {totalUnlocked} rozet kazandın, {TOTAL_TV_BADGES - totalUnlocked} rozet kaldı!
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                          {completionPercentage}%
                        </span>
                      </div>
                    </div>
                    <div className="relative">
                      <Progress 
                        value={completionPercentage}
                        className="h-4 rounded-full"
                        classNames={{
                          indicator: "bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 shadow-lg"
                        }}
                      />
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${completionPercentage}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="absolute top-0 left-0 h-4 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full shadow-lg"
                      />
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Search and Filters - Modern Design */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-0 shadow-lg">
                <CardBody className="p-5 space-y-5">
                  <div className="flex flex-col lg:flex-row gap-3">
                    <Input
                      placeholder="Rozet veya dizi adı ara..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      startContent={<Search className="w-5 h-5 text-gray-400" />}
                      className="flex-1"
                      size="lg"
                      variant="bordered"
                      classNames={{
                        input: "text-base",
                        inputWrapper: "border-gray-200 dark:border-gray-700 hover:border-purple-400"
                      }}
                      isClearable
                      onClear={() => setSearchQuery('')}
                    />

                    <Dropdown>
                      <DropdownTrigger>
                        <Button 
                          variant="bordered"
                          startContent={<Filter className="w-4 h-4" />}
                          className="min-w-[160px] border-gray-200 dark:border-gray-700"
                        >
                          {selectedRarity === 'all' ? 'Tüm Nadirlikler' :
                           selectedRarity === 'legendary' ? '⭐ Legendary' :
                           selectedRarity === 'epic' ? '💎 Epic' :
                           selectedRarity === 'rare' ? '🔷 Rare' : '⚪ Common'}
                        </Button>
                      </DropdownTrigger>
                      <DropdownMenu
                        selectedKeys={[selectedRarity]}
                        onAction={(key) => setSelectedRarity(key as string)}
                      >
                        <DropdownItem key="all">Tüm Nadirlikler</DropdownItem>
                        <DropdownItem key="legendary">⭐ Legendary</DropdownItem>
                        <DropdownItem key="epic">💎 Epic</DropdownItem>
                        <DropdownItem key="rare">🔷 Rare</DropdownItem>
                        <DropdownItem key="common">⚪ Common</DropdownItem>
                      </DropdownMenu>
                    </Dropdown>

                    <Button
                      isIconOnly
                      variant="bordered"
                      className="border-gray-200 dark:border-gray-700"
                      onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                    >
                      {viewMode === 'grid' ? <List className="w-5 h-5" /> : <Grid3x3 className="w-5 h-5" />}
                    </Button>
                  </div>

                  <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    <Button
                      size="sm"
                      variant={selectedGenre === 'all' ? 'solid' : 'bordered'}
                      color={selectedGenre === 'all' ? 'primary' : 'default'}
                      className={selectedGenre === 'all' ? 'shadow-md' : ''}
                      onClick={() => setSelectedGenre('all')}
                    >
                      Tümü ({TOTAL_TV_BADGES})
                    </Button>
                    {Object.entries(GENRE_STATS).map(([genre, count]) => (
                      <Button
                        key={genre}
                        size="sm"
                        variant={selectedGenre === genre ? 'solid' : 'bordered'}
                        color={selectedGenre === genre ? 'secondary' : 'default'}
                        className={`flex-shrink-0 ${selectedGenre === genre ? 'shadow-md' : ''}`}
                        onClick={() => setSelectedGenre(genre)}
                      >
                        {genre} ({count})
                      </Button>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Badges Grid by Genre */}
            <div className="space-y-10">
              {Object.entries(badgesByGenre).map(([genre, badges], genreIndex) => (
                <motion.div
                  key={genre}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + genreIndex * 0.1 }}
                >
                  <div className="mb-6 flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
                      <Film className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                        {genre}
                      </h2>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {badges.length} rozet
                      </p>
                    </div>
                  </div>

                  <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 auto-rows-fr' : 'space-y-3'}>
                    {badges.map((badge, index) => {
                      const isUnlocked = unlockedBadgeIds.includes(badge.id)
                      const isHovered = hoveredBadge === badge.id
                      const isFlipped = flippedCards.has(badge.id)

                      if (viewMode === 'list') {
                        return (
                          <motion.div
                            key={badge.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.02 }}
                            whileHover={{ x: 5 }}
                          >
                            <Card 
                              isPressable 
                              onClick={(e) => handleBadgeClick(badge, e as any)}
                              className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:border-purple-400 dark:hover:border-purple-500 transition-all group"
                            >
                              <CardBody className="p-5">
                                <div className="flex items-center gap-5">
                                  <div className={`
                                    w-20 h-20 rounded-xl flex items-center justify-center flex-shrink-0
                                    bg-gradient-to-br ${badge.gradient}
                                    shadow-lg group-hover:scale-110 transition-transform
                                  `}>
                                    {badge.svgPath ? (
                                      <img 
                                        src={badge.svgPath} 
                                        alt={badge.name}
                                        className="w-16 h-16 object-contain"
                                      />
                                    ) : (
                                      <span className="text-4xl">{badge.icon}</span>
                                    )}
                                  </div>
                                  
                                  <div className="flex-1 min-w-0">
                                    <div className="mb-2">
                                      <h3 className="font-bold text-lg text-gray-900 dark:text-white truncate group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                                        {badge.name}
                                      </h3>
                                    </div>
                                    {badge.showName && (
                                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 flex items-center gap-1">
                                        <Tv className="w-3 h-3" />
                                        {badge.showName}
                                      </p>
                                    )}
                                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed">{badge.description}</p>
                                  </div>
                                  
                                  <div className="flex items-center gap-3 flex-shrink-0">
                                    <Chip 
                                      size="md" 
                                      className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold shadow-md"
                                      startContent={<Star className="w-4 h-4" />}
                                    >
                                      {badge.points}
                                    </Chip>
                                    <div className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-full p-2 shadow-lg">
                                      <Trophy className="w-5 h-5 text-white" />
                                    </div>
                                  </div>
                                </div>
                              </CardBody>
                            </Card>
                          </motion.div>
                        )
                      }

                      return (
                        <motion.div
                          key={badge.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.03 }}
                          whileHover={{ scale: 1.05, y: -8 }}
                          onHoverStart={() => setHoveredBadge(badge.id)}
                          onHoverEnd={() => setHoveredBadge(null)}
                          style={{ perspective: '1000px' }}
                          className="flex"
                        >
                          <motion.div
                            animate={{ rotateY: isFlipped ? 180 : 0 }}
                            transition={{ duration: 0.6 }}
                            style={{ transformStyle: 'preserve-3d' }}
                            className="w-full"
                          >
                            <Card
                              isPressable
                              onClick={(e) => handleBadgeClick(badge, e as any)}
                              className={`
                                relative overflow-hidden cursor-pointer h-full min-h-[400px]
                                bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm
                                ${isHovered ? 'shadow-2xl scale-105' : 'shadow-lg'}
                                border-2 border-gray-200 dark:border-gray-700
                                transition-all duration-300
                                group
                              `}
                            >
                              {/* Animated Background Gradient */}
                              <div className={`
                                absolute inset-0 bg-gradient-to-br ${badge.gradient} opacity-0
                                group-hover:opacity-10
                                transition-opacity duration-500
                              `} />
                              
                              {/* Shine Effect */}
                              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                              </div>
                              
                              <CardBody className="p-6 relative z-10 flex flex-col h-full">

                                {/* Badge Icon - Modern Design */}
                                <div className="relative mb-4">
                                  <div className={`
                                    w-24 h-24 mx-auto rounded-2xl flex items-center justify-center
                                    bg-gradient-to-br ${badge.gradient}
                                    shadow-xl
                                    group-hover:scale-110 group-hover:rotate-3
                                    transition-all duration-300
                                    relative overflow-hidden
                                  `}>
                                    {/* Glow Effect */}
                                    <div className="absolute inset-0 bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    
                                    {badge.svgPath ? (
                                      <img 
                                        src={badge.svgPath} 
                                        alt={badge.name}
                                        className="w-20 h-20 object-contain relative z-10 drop-shadow-lg"
                                      />
                                    ) : (
                                      <span className="text-5xl relative z-10 drop-shadow-lg">{badge.icon}</span>
                                    )}
                                  </div>
                                </div>

                                {/* Badge Info */}
                                <div className="text-center flex-1 flex flex-col">
                                  <div className="space-y-3 flex-1">
                                    <h3 className="font-bold text-lg text-gray-900 dark:text-white line-clamp-2 min-h-[3rem] group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                                      {badge.name}
                                    </h3>

                                    {badge.showName && (
                                      <p className="text-xs text-gray-600 dark:text-gray-400 font-medium flex items-center justify-center gap-1">
                                        <Tv className="w-3 h-3" />
                                        {badge.showName}
                                      </p>
                                    )}

                                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 min-h-[4rem] leading-relaxed">
                                      {badge.description}
                                    </p>
                                  </div>

                                  <div className="flex items-center justify-center gap-2 pt-4 mt-auto border-t border-gray-200 dark:border-gray-700">
                                    <Chip
                                      size="md"
                                      className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold shadow-md"
                                      startContent={<Star className="w-4 h-4" />}
                                    >
                                      {badge.points} Puan
                                    </Chip>
                                  </div>
                                </div>

                                {/* Unlocked Badge - Modern Design */}
                                <motion.div
                                  initial={{ scale: 0, rotate: -180 }}
                                  animate={{ scale: 1, rotate: 0 }}
                                  transition={{ type: "spring", duration: 0.6 }}
                                  className="absolute top-3 right-3"
                                >
                                  <div className="relative">
                                    <motion.div 
                                      className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-full p-2.5 shadow-xl"
                                      animate={{ 
                                        boxShadow: [
                                          "0 0 0 0 rgba(34, 197, 94, 0.7)",
                                          "0 0 0 10px rgba(34, 197, 94, 0)",
                                          "0 0 0 0 rgba(34, 197, 94, 0)"
                                        ]
                                      }}
                                      transition={{ 
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeOut"
                                      }}
                                    >
                                      <Trophy className="w-5 h-5 text-white" />
                                    </motion.div>
                                  </div>
                                </motion.div>

                              </CardBody>
                            </Card>
                          </motion.div>
                        </motion.div>
                      )
                    })}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* No Results - Modern Design */}
            {filteredBadges.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="relative inline-block mb-6">
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-2xl opacity-20"
                    animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [0.2, 0.3, 0.2]
                    }}
                    transition={{ 
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <Tv className="w-32 h-32 mx-auto text-gray-400 relative z-10" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  Rozet Bulunamadı
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-lg mb-6">
                  Arama kriterlerinize uygun rozet bulunamadı.
                </p>
                <Button
                  color="primary"
                  variant="flat"
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedGenre('all')
                    setSelectedRarity('all')
                  }}
                  startContent={<Search className="w-4 h-4" />}
                >
                  Filtreleri Temizle
                </Button>
              </motion.div>
            )}
          </div>
        </main>
      </div>

      {/* Badge Detail Modal - Modern Design */}
      <Modal
        isOpen={showBadgeModal}
        onClose={() => setShowBadgeModal(false)}
        size="3xl"
        scrollBehavior="inside"
        classNames={{
          base: "bg-transparent",
          backdrop: "bg-black/60 backdrop-blur-sm",
          wrapper: "items-center justify-center"
        }}
      >
        <ModalContent className="bg-transparent shadow-none">
          {(onClose) => (
            <>
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 50 }}
                className="relative"
              >
                {/* Main Badge Display */}
                <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-200 dark:border-gray-700">
                  {/* Close Button */}
                  <Button
                    isIconOnly
                    variant="light"
                    className="absolute top-4 right-4 z-10"
                    onPress={onClose}
                  >
                    <span className="text-2xl">×</span>
                  </Button>

                  {/* Large Badge Icon */}
                  <div className="flex flex-col items-center justify-center mb-8">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", duration: 0.8 }}
                      className={`
                        w-48 h-48 md:w-64 md:h-64 rounded-3xl flex items-center justify-center
                        bg-gradient-to-br ${selectedBadge?.gradient}
                        shadow-2xl mb-6 relative overflow-hidden
                      `}
                    >
                      {/* Glow Effect */}
                      <div className="absolute inset-0 bg-white/30 blur-2xl opacity-50" />
                      
                      {selectedBadge?.svgPath ? (
                        <img 
                          src={selectedBadge.svgPath} 
                          alt={selectedBadge.name}
                          className="w-44 h-44 md:w-60 md:h-60 object-contain relative z-10 drop-shadow-2xl"
                        />
                      ) : (
                        <span className="text-9xl md:text-[12rem] relative z-10 drop-shadow-2xl">
                          {selectedBadge?.icon}
                        </span>
                      )}
                    </motion.div>

                    {/* Badge Name */}
                    <motion.h2 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2 text-center"
                    >
                      {selectedBadge?.name}
                    </motion.h2>
                    
                    {selectedBadge?.showName && (
                      <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-lg text-gray-600 dark:text-gray-400 flex items-center gap-2 mb-6"
                      >
                        <Tv className="w-5 h-5" />
                        {selectedBadge.showName}
                      </motion.p>
                    )}

                    {/* Description */}
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="text-center text-gray-700 dark:text-gray-300 text-lg max-w-2xl leading-relaxed mb-8"
                    >
                      {selectedBadge?.description}
                    </motion.p>
                  </div>

                  {/* Bottom Bar with Celebrate Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="border-t border-gray-200 dark:border-gray-700 pt-6"
                  >
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                      {/* Stats */}
                      <div className="flex items-center gap-6">
                        <div className="text-center">
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Puan</p>
                          <Chip
                            size="lg"
                            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold"
                            startContent={<Star className="w-4 h-4" />}
                          >
                            {selectedBadge?.points}
                          </Chip>
                        </div>
                        
                        {selectedBadge?.genre && (
                          <div className="text-center">
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Kategori</p>
                            <Chip size="lg" color="secondary" variant="flat">
                              {selectedBadge.genre}
                            </Chip>
                          </div>
                        )}
                      </div>

                      {/* Celebrate Button */}
                      <Button
                        size="lg"
                        color="primary"
                        className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
                        startContent={<Sparkles className="w-5 h-5" />}
                        onPress={() => {
                          confetti({
                            particleCount: 200,
                            spread: 100,
                            origin: { y: 0.6 },
                            colors: ['#8b5cf6', '#ec4899', '#3b82f6', '#10b981', '#f59e0b']
                          })
                        }}
                      >
                        Kutla! 🎉
                      </Button>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  )
}

export default TVShowBadgesPage

