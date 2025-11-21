import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Card, CardBody, Button, Progress, Chip, Modal, 
  ModalContent, ModalHeader, ModalBody, ModalFooter, Tooltip
} from '@nextui-org/react'
import { 
  Gift, Sparkles, Trophy, Star, Zap, Heart, 
  Crown, Diamond, ArrowLeft, PartyPopper,
  TrendingUp, Clock, CheckCircle, Package, Flame,
  Swords, Infinity, Award, ChevronRight, Target
} from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import { useConfetti } from '../../hooks/useConfetti'

interface GiftBox {
  id: string
  name: string
  league: string
  icon: string
  rarity: 'common' | 'rare' | 'epic' | 'legendary' | 'mythic' | 'supreme'
  possibleRewards: string[]
  color: string
  gradient: string
  available: boolean
  description: string
  requiredLevel: number
  specialEffect?: string
}

interface UnlockedReward {
  id: string
  name: string
  type: 'points' | 'badge' | 'discount' | 'item' | 'vip' | 'special'
  value: string
  icon: string
  rarity: string
  description: string
}

function SurpriseGiftBoxPage() {
  const navigate = useNavigate()
  const { fireConfetti } = useConfetti()
  
  const [selectedBox, setSelectedBox] = useState<GiftBox | null>(null)
  const [isOpening, setIsOpening] = useState(false)
  const [openProgress, setOpenProgress] = useState(0)
  const [unlockedReward, setUnlockedReward] = useState<UnlockedReward | null>(null)
  const [showRewardModal, setShowRewardModal] = useState(false)
  const [userLevel] = useState(6) // Test için maksimum seviye
  const [openedBoxes, setOpenedBoxes] = useState<string[]>([])
  const [boxAnimations, setBoxAnimations] = useState<{[key: string]: boolean}>({})
  
  const giftBoxes: GiftBox[] = [
    {
      id: 'kor-box',
      name: 'KIVILCIM KUTUSU',
      league: 'KÖR',
      icon: '🔥',
      rarity: 'common',
      requiredLevel: 1,
      possibleRewards: ['10-50 Puan', '🔥 Kör Rozeti', '%5 İndirim Kuponu', 'Başlangıç Ödülü'],
      color: '#78716C',
      gradient: 'from-stone-500 via-stone-600 to-stone-700',
      available: true,
      description: 'Yolculuğa ilk adımını at! Kıvılcım kutusunda yeni başlayanlar için özel ödüller.',
      specialEffect: 'İlk kutun! Her açılışta bonus puan kazanma şansı'
    },
    {
      id: 'veyra-box',
      name: 'VEYRANIN HİDDETİ',
      league: 'VEYRA',
      icon: '🌿',
      rarity: 'rare',
      requiredLevel: 2,
      possibleRewards: ['50-150 Puan', '🌿 Veyra Rozeti', '%10 İndirim', 'Yeşil Tema', 'Özel Avatar'],
      color: '#10B981',
      gradient: 'from-emerald-400 via-green-500 to-emerald-600',
      available: true,
      description: 'Büyüyen gücün simgesi! Veyra\'nın hiddeti seni bekliyor.',
      specialEffect: 'Doğa temalı ödüller ve %20 bonus puan şansı'
    },
    {
      id: 'savasci-box',
      name: 'SAVAŞÇININ MÜHRÜ',
      league: 'SAVAŞÇI',
      icon: '⚔️',
      rarity: 'epic',
      requiredLevel: 3,
      possibleRewards: ['100-400 Puan', '⚔️ Savaşçı Rozeti', '%15 İndirim', 'Savaşçı Teması', 'Özel Animasyon', 'VIP 1 Gün'],
      color: '#3B82F6',
      gradient: 'from-blue-400 via-cyan-500 to-blue-600',
      available: true,
      description: 'Kararlı savaşçıların kutusu! Güç ve cesaret burada.',
      specialEffect: 'Savaşçı rozetleri ve özel efektler'
    },
    {
      id: 'eteron-box',
      name: 'ETERON SIRRI',
      league: 'ETERON',
      icon: '💫',
      rarity: 'legendary',
      requiredLevel: 4,
      possibleRewards: ['200-800 Puan', '💫 Eteron Rozeti', '%20 İndirim', 'Gizemli Tema', 'Premium Avatar', 'VIP 3 Gün', 'Özel Unvan'],
      color: '#8B5CF6',
      gradient: 'from-indigo-400 via-blue-500 to-indigo-600',
      available: true,
      description: 'Sonsuz ve gizemli! Eteron\'un sırları burada gizli.',
      specialEffect: 'Gizemli ödüller ve %30 bonus şansı'
    },
    {
      id: 'verta-box',
      name: 'DENGE KUTUSU',
      league: 'VERTA',
      icon: '👑',
      rarity: 'mythic',
      requiredLevel: 5,
      possibleRewards: ['400-1500 Puan', '👑 Verta Rozeti', '%30 İndirim', 'Asil Tema', 'Altın Avatar Çerçevesi', 'VIP 7 Gün', 'Özel Yetki'],
      color: '#F59E0B',
      gradient: 'from-amber-400 via-orange-500 to-amber-600',
      available: true,
      description: 'Zirveye yaklaştın! Denge kutusunda asil ödüller seni bekliyor.',
      specialEffect: 'Efsanevi rozetler ve altın çerçeve'
    },
    {
      id: 'zenor-box',
      name: 'KOZMİK YÜKSELİŞ KUTUSU',
      league: 'ZENOR',
      icon: '🔱',
      rarity: 'supreme',
      requiredLevel: 6,
      possibleRewards: ['800-2500 Puan', '🔱 Zenor Rozeti', '%50 Mega İndirim', 'Kozmik Tema', 'Efsanevi Avatar', 'VIP 30 Gün', 'Topluluk Lideri Unvanı', 'Özel Güçler'],
      color: '#EC4899',
      gradient: 'from-slate-400 via-gray-500 to-slate-600',
      available: true,
      description: 'Tüm liglerin efendisi! Kozmik yükseliş burada başlıyor.',
      specialEffect: 'Tüm ödüllerin en iyisi! Garantili efsanevi rozet'
    }
  ]

  const stats = {
    boxesOpened: openedBoxes.length,
    todayOpened: openedBoxes.length,
    userLevel: userLevel,
    leagueName: userLevel === 1 ? 'KÖR' : userLevel === 2 ? 'VEYRA' : userLevel === 3 ? 'SAVAŞÇI' : userLevel === 4 ? 'ETERON' : userLevel === 5 ? 'VERTA' : 'ZENOR'
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'default'
      case 'rare': return 'success'
      case 'epic': return 'primary'
      case 'legendary': return 'secondary'
      case 'mythic': return 'warning'
      case 'supreme': return 'danger'
      default: return 'default'
    }
  }

  const getRarityLabel = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'Yaygın'
      case 'rare': return 'Nadir'
      case 'epic': return 'Epik'
      case 'legendary': return 'Efsanevi'
      case 'mythic': return 'Mitolojik'
      case 'supreme': return 'Yüce'
      default: return 'Bilinmeyen'
    }
  }

  const handleOpenBox = (box: GiftBox) => {
    if (!box.available) return
    if (openedBoxes.includes(box.id)) return

    setSelectedBox(box)
    setIsOpening(true)
    setOpenProgress(0)
    setBoxAnimations({ ...boxAnimations, [box.id]: true })

    // Kutu açılma animasyonu
    const interval = setInterval(() => {
      setOpenProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            generateReward(box)
            setIsOpening(false)
            setOpenProgress(0)
          }, 500)
          return 100
        }
        return prev + 1
      })
    }, 30)
  }

  const generateReward = (box: GiftBox) => {
    const rewards = box.possibleRewards
    const randomReward = rewards[Math.floor(Math.random() * rewards.length)]
    
    const reward: UnlockedReward = {
      id: `reward-${Date.now()}`,
      name: randomReward,
      type: randomReward.includes('Puan') ? 'points' : 
            randomReward.includes('Rozet') ? 'badge' :
            randomReward.includes('İndirim') ? 'discount' :
            randomReward.includes('VIP') ? 'vip' : 'special',
      value: randomReward,
      icon: box.icon,
      rarity: box.rarity,
      description: `${box.league} liginden ${randomReward} kazandınız!`
    }

    setUnlockedReward(reward)
    setShowRewardModal(true)
    setOpenedBoxes(prev => [...prev, box.id])
    
    fireConfetti()
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 via-slate-50/30 to-indigo-50/30 dark:from-gray-900 dark:via-slate-900/20 dark:to-indigo-900/20">
      <Sidebar userType="customer" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="Sürpriz Hediye Kutuları" 
          subtitle="Muhteşem ödüller seni bekliyor!"
          userType="customer" 
        />
        
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">

            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Button
                variant="light"
                startContent={<ArrowLeft className="w-4 h-4" />}
                onPress={() => navigate('/customer/dashboard')}
              >
                Ana Sayfaya Dön
              </Button>
            </motion.div>

            {/* Hero Banner */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-gradient-to-r from-slate-600 via-indigo-600 to-blue-600 border-none shadow-2xl">
                <CardBody className="p-8">
                  <div className="text-center text-white">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity as unknown as number, delay: 0 }}
                      className="text-6xl mb-4"
                    >
                      🎁
                    </motion.div>
                    <h2 className="text-3xl font-bold mb-2">Hediye Kutularını Aç!</h2>
                    <p className="text-lg opacity-90 mb-4">Sistem tarafından gönderilen özel hediyeler</p>
                    
                    <div className="flex justify-center gap-8 mt-6">
                      <div>
                        <div className="text-4xl font-bold">{stats.boxesOpened}</div>
                        <div className="text-sm opacity-90">Açılan Kutu</div>
                      </div>
                      <div>
                        <div className="text-4xl font-bold">{giftBoxes.length - openedBoxes.length}</div>
                        <div className="text-sm opacity-90">Bekleyen Kutu</div>
                      </div>
                      <div>
                        <div className="text-4xl font-bold">Seviye {stats.userLevel}</div>
                        <div className="text-sm opacity-90">{stats.leagueName} Ligi</div>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Gift Boxes Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              <AnimatePresence>
                {giftBoxes.map((box, index) => {
                  const isOpened = openedBoxes.includes(box.id)
                  const isAnimating = boxAnimations[box.id]
                  
                  return (
                    <motion.div
                      key={box.id}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 as number }}
                      className="perspective-1000"
                    >
                      <Tooltip 
                        content={
                          <div className="p-2">
                            <p className="font-bold">{box.name}</p>
                            <p className="text-xs">{box.description}</p>
                          </div>
                        }
                        placement="top"
                      >
                        <motion.div
                          whileHover={!isOpened ? { scale: 1.05, rotateY: 5 } : {}}
                          className="relative"
                          style={{ transformStyle: 'preserve-3d' }}
                        >
                          <Card 
                            isPressable={!isOpened}
                            onPress={() => !isOpened && handleOpenBox(box)}
                            className={`
                              ${!isOpened ? 'cursor-pointer' : 'opacity-40 cursor-not-allowed'}
                              border-none overflow-visible
                              ${isOpened ? 'grayscale' : ''}
                            `}
                            style={{
                              background: `linear-gradient(135deg, ${box.color}20, ${box.color}40)`,
                            }}
                          >
                            <CardBody className="p-6 relative">
                              {/* 3D Cardboard Box Container */}
                              <div className="relative w-full aspect-square mb-4" style={{ perspective: '1000px' }}>
                                <motion.div
                                  animate={
                                    isAnimating && selectedBox?.id === box.id
                                      ? {
                                          rotateY: [0, 180, 360],
                                          scale: [1, 1.2, 1, 0.8, 1],
                                          y: [0, -30, -60, -30, 0]
                                        }
                                      : !isOpened ? {
                                          rotateY: [0, 3, -3, 0],
                                          y: [0, -5, 0]
                                        } : { rotateY: 0, scale: 1, y: 0 }
                                  }
                                  transition={{
                                    duration: 3,
                                    repeat: (!isOpened && !isAnimating ? Infinity : 0) as unknown as number,
                                    ease: "easeInOut",
                                    delay: 0
                                  }}
                                  className="w-full h-full relative"
                                  style={{ transformStyle: 'preserve-3d' }}
                                >
                                  {/* Cardboard Box - Realistic */}
                                  <div className={`
                                    absolute inset-0 rounded-lg
                                    bg-gradient-to-br from-amber-100 via-orange-50 to-amber-200
                                    dark:from-amber-900 dark:via-orange-900 dark:to-amber-800
                                    shadow-2xl
                                    flex items-center justify-center
                                    border-2 border-amber-300/50 dark:border-amber-700/50
                                    ${!isOpened ? 'shadow-[0_8px_30px_rgba(217,119,6,0.3)]' : ''}
                                  `}
                                  style={{
                                    backgroundImage: `
                                      repeating-linear-gradient(
                                        90deg,
                                        rgba(217,119,6,0.05) 0px,
                                        rgba(217,119,6,0.05) 2px,
                                        transparent 2px,
                                        transparent 20px
                                      ),
                                      repeating-linear-gradient(
                                        0deg,
                                        rgba(217,119,6,0.05) 0px,
                                        rgba(217,119,6,0.05) 2px,
                                        transparent 2px,
                                        transparent 20px
                                      )
                                    `
                                  }}
                                  >
                                    {/* Tape Horizontal */}
                                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-10 sm:h-12 bg-amber-300/60 dark:bg-amber-700/60 backdrop-blur-sm border-y-2 border-amber-400/50 dark:border-amber-600/50 shadow-inner" 
                                      style={{
                                        backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)'
                                      }}
                                    />
                                    
                                    {/* Tape Vertical */}
                                    <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 sm:w-12 bg-amber-300/60 dark:bg-amber-700/60 backdrop-blur-sm border-x-2 border-amber-400/50 dark:border-amber-600/50 shadow-inner"
                                      style={{
                                        backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)'
                                      }}
                                    />
                                    
                                    {/* Fragile Sticker */}
                                    {!isOpened && (
                                      <motion.div 
                                        className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold shadow-lg z-10"
                                        animate={{
                                          rotate: [-5, 5, -5]
                                        }}
                                        transition={{
                                          duration: 2,
                                          repeat: Infinity as unknown as number,
                                          ease: "easeInOut",
                                          delay: 0
                                        }}
                                      >
                                        ⚠️ FRAGILE
                                      </motion.div>
                                    )}
                                    
                                    {/* League Label */}
                                    <motion.div 
                                      className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-black/80 text-white px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold shadow-lg z-10 backdrop-blur-sm"
                                      animate={{
                                        y: !isOpened ? [0, -3, 0] : 0
                                      }}
                                      transition={{
                                        duration: 2,
                                        repeat: (!isOpened ? Infinity : 0) as unknown as number,
                                        ease: "easeInOut",
                                        delay: 0
                                      }}
                                    >
                                      {box.league}
                                    </motion.div>
                                    
                                    {/* Center Icon with Box Effect */}
                                    <motion.div 
                                      className="relative z-20"
                                      animate={{
                                        scale: !isOpened ? [1, 1.1, 1] : 0.8,
                                        rotate: !isOpened ? [0, 5, -5, 0] : 180
                                      }}
                                      transition={{
                                        duration: 3,
                                        repeat: (!isOpened ? Infinity : 0) as unknown as number,
                                        ease: "easeInOut",
                                        delay: 0
                                      }}
                                    >
                                      <div className="relative">
                                        {/* Icon shadow */}
                                        <div className="absolute inset-0 text-6xl sm:text-7xl md:text-8xl blur-sm opacity-50 translate-y-2">
                                          {box.icon}
                                        </div>
                                        {/* Main icon */}
                                        <div className="relative text-6xl sm:text-7xl md:text-8xl drop-shadow-2xl">
                                          {box.icon}
                                        </div>
                                      </div>
                                    </motion.div>

                                    {/* Barcode */}
                                    {!isOpened && (
                                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white px-3 py-1.5 rounded shadow-md">
                                        <div className="flex gap-0.5">
                                          {[...Array(12)].map((_, i) => (
                                            <div 
                                              key={i} 
                                              className="w-0.5 bg-black"
                                              style={{ height: `${12 + Math.random() * 12}px` }}
                                            />
                                          ))}
                                        </div>
                                        <div className="text-[8px] text-center mt-0.5 font-mono">
                                          {box.id.toUpperCase()}
                                        </div>
                                      </div>
                                    )}

                                    {/* Cardboard texture overlay */}
                                    <div className="absolute inset-0 rounded-lg opacity-10 pointer-events-none"
                                      style={{
                                        backgroundImage: `
                                          radial-gradient(circle at 20% 50%, transparent 20%, rgba(0,0,0,0.1) 21%, rgba(0,0,0,0.1) 24%, transparent 25%),
                                          radial-gradient(circle at 80% 80%, transparent 20%, rgba(0,0,0,0.1) 21%, rgba(0,0,0,0.1) 24%, transparent 25%)
                                        `
                                      }}
                                    />

                                    {/* Sparkles - Floating around box */}
                                    {!isOpened && (
                                      <>
                                        <motion.div
                                          className="absolute -top-2 -left-2 text-xl sm:text-2xl drop-shadow-lg"
                                          animate={{ 
                                            y: [-5, 5, -5],
                                            x: [-5, 5, -5],
                                            rotate: [0, 360],
                                            opacity: [0.5, 1, 0.5]
                                          }}
                                          transition={{ 
                                            duration: 3,
                                            repeat: Infinity as unknown as number,
                                            ease: "easeInOut",
                                            delay: 0
                                          }}
                                        >
                                          ✨
                                        </motion.div>
                                        <motion.div
                                          className="absolute -top-2 -right-2 text-xl sm:text-2xl drop-shadow-lg"
                                          animate={{ 
                                            y: [-5, 5, -5],
                                            x: [5, -5, 5],
                                            rotate: [0, -360],
                                            opacity: [0.5, 1, 0.5]
                                          }}
                                          transition={{ 
                                            duration: 3,
                                            repeat: Infinity as unknown as number,
                                            ease: "easeInOut",
                                            delay: 0.5 as number
                                          }}
                                        >
                                          💫
                                        </motion.div>
                                        <motion.div
                                          className="absolute -bottom-2 -left-2 text-xl sm:text-2xl drop-shadow-lg"
                                          animate={{ 
                                            y: [5, -5, 5],
                                            x: [-5, 5, -5],
                                            rotate: [0, 360],
                                            opacity: [0.5, 1, 0.5]
                                          }}
                                          transition={{ 
                                            duration: 3,
                                            repeat: Infinity as unknown as number,
                                            ease: "easeInOut",
                                            delay: 1 as number
                                          }}
                                        >
                                          ⭐
                                        </motion.div>
                                        <motion.div
                                          className="absolute -bottom-2 -right-2 text-xl sm:text-2xl drop-shadow-lg"
                                          animate={{ 
                                            y: [5, -5, 5],
                                            x: [5, -5, 5],
                                            rotate: [0, -360],
                                            opacity: [0.5, 1, 0.5]
                                          }}
                                          transition={{ 
                                            duration: 3,
                                            repeat: Infinity as unknown as number,
                                            ease: "easeInOut",
                                            delay: 1.5 as number
                                          }}
                                        >
                                          🎉
                                        </motion.div>
                                      </>
                                    )}

                                    {/* Opened Badge */}
                                    {isOpened && (
                                      <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="absolute inset-0 bg-black/70 backdrop-blur-sm rounded-lg flex items-center justify-center border-4 border-green-500"
                                      >
                                        <div className="text-center text-white">
                                          <motion.div
                                            animate={{ rotate: [0, 360] }}
                                            transition={{ duration: 1 }}
                                          >
                                            <CheckCircle className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-2 text-green-500" />
                                          </motion.div>
                                          <div className="font-bold text-lg sm:text-xl">TESLİM ALINDI!</div>
                                          <div className="text-sm opacity-80 mt-1">✓ Delivered</div>
                                        </div>
                                      </motion.div>
                                    )}
                                  </div>
                                </motion.div>
                              </div>

                              {/* Box Info */}
                              <div className="text-center space-y-3">
                                <Chip 
                                  color={getRarityColor(box.rarity)}
                                  variant="flat"
                                  size="sm"
                                  className="font-bold"
                                >
                                  {getRarityLabel(box.rarity)}
                                </Chip>

                                <h3 className="font-bold text-lg">{box.name}</h3>
                                
                                <Chip 
                                  size="sm"
                                  className={`bg-gradient-to-r ${box.gradient} text-white font-semibold`}
                                >
                                  {box.league} LİGİ
                                </Chip>

                                {!isOpened && (
                                  <Button
                                    color="secondary"
                                    variant="shadow"
                                    className="w-full font-bold"
                                    startContent={<Gift className="w-4 h-4" />}
                                    size="lg"
                                  >
                                    Kutuyu Aç!
                                  </Button>
                                )}

                                {isOpened && (
                                  <Button
                                    color="default"
                                    variant="flat"
                                    className="w-full"
                                    isDisabled
                                  >
                                    Açıldı ✓
                                  </Button>
                                )}
                              </div>
                            </CardBody>
                          </Card>
                        </motion.div>
                      </Tooltip>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>

            {/* Info Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 as number }}
            >
              <Card className="bg-gradient-to-br from-slate-500 via-indigo-500 to-blue-500 border-none">
                <CardBody className="p-6 text-white text-center">
                  <Sparkles className="w-12 h-12 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Nasıl Çalışır?</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <div className="text-4xl mb-2">1️⃣</div>
                      <p className="font-semibold">Sistem Gönderir</p>
                      <p className="text-sm opacity-90">Özel kutular otomatik olarak hesabınıza eklenir</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <div className="text-4xl mb-2">2️⃣</div>
                      <p className="font-semibold">Kutuyu Aç</p>
                      <p className="text-sm opacity-90">Kutulara tıklayarak muhteşem ödülleri keşfet</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <div className="text-4xl mb-2">3️⃣</div>
                      <p className="font-semibold">Ödülü Kazan</p>
                      <p className="text-sm opacity-90">Rozetler, indirimler ve özel ödüller kazan!</p>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

          </div>
        </main>
      </div>

      {/* Opening Animation Modal */}
      <Modal 
        isOpen={isOpening} 
        hideCloseButton
        isDismissable={false}
        size="2xl"
        backdrop="blur"
      >
        <ModalContent>
          <ModalBody className="py-12">
            <div className="text-center">
              {/* 3D Cardboard Box Opening Animation */}
              <div className="relative w-64 h-64 mx-auto mb-8" style={{ perspective: '1000px' }}>
                <motion.div
                  animate={{ 
                    rotateY: [0, 180, 360, 540, 720],
                    rotateX: [0, 20, -20, 10, 0],
                    scale: [1, 1.2, 0.9, 1.1, 1],
                    y: [0, -40, -80, -40, 0]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity as unknown as number,
                    ease: "easeInOut",
                    delay: 0
                  }}
                  className="w-full h-full relative"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Cardboard Box */}
                  <div className={`
                    absolute inset-0 rounded-lg
                    bg-gradient-to-br from-amber-100 via-orange-50 to-amber-200
                    dark:from-amber-900 dark:via-orange-900 dark:to-amber-800
                    shadow-2xl
                    flex items-center justify-center
                    border-2 border-amber-300/50 dark:border-amber-700/50
                  `}
                  style={{
                    backgroundImage: `
                      repeating-linear-gradient(
                        90deg,
                        rgba(217,119,6,0.05) 0px,
                        rgba(217,119,6,0.05) 2px,
                        transparent 2px,
                        transparent 20px
                      ),
                      repeating-linear-gradient(
                        0deg,
                        rgba(217,119,6,0.05) 0px,
                        rgba(217,119,6,0.05) 2px,
                        transparent 2px,
                        transparent 20px
                      )
                    `
                  }}
                  >
                    {/* Tape Horizontal */}
                    <motion.div 
                      className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-12 bg-amber-300/60 dark:bg-amber-700/60 backdrop-blur-sm border-y-2 border-amber-400/50 dark:border-amber-600/50"
                      style={{
                        backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)'
                      }}
                      animate={{
                        scaleX: openProgress > 50 ? [1, 1.2, 0] : 1
                      }}
                    />
                    
                    {/* Tape Vertical */}
                    <motion.div 
                      className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-12 bg-amber-300/60 dark:bg-amber-700/60 backdrop-blur-sm border-x-2 border-amber-400/50 dark:border-amber-600/50"
                      style={{
                        backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)'
                      }}
                      animate={{
                        scaleY: openProgress > 50 ? [1, 1.2, 0] : 1
                      }}
                    />
                    
                    {/* Fragile Label */}
                    <motion.div 
                      className="absolute -top-10 left-1/2 -translate-x-1/2 z-10 bg-red-500 text-white px-4 py-2 rounded font-bold shadow-lg"
                      animate={{
                        rotate: [0, -10, 10, -5, 5, 0],
                        scale: openProgress > 70 ? [1, 1.5, 0] : [1, 1.1, 1],
                        y: openProgress > 70 ? [0, -50, -100] : 0
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity as unknown as number,
                        delay: 0
                      }}
                    >
                      ⚠️ FRAGILE ⚠️
                    </motion.div>
                    
                    {/* Center Icon */}
                    <motion.div 
                      className="text-8xl z-20"
                      animate={{
                        scale: openProgress > 60 ? [1, 1.5, 2] : [1, 1.1, 1],
                        rotate: [0, 10, -10, 5, -5, 0],
                        opacity: openProgress > 80 ? [1, 1, 0.5] : 1
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity as unknown as number,
                        ease: "easeInOut",
                        delay: 0
                      }}
                    >
                      {selectedBox?.icon}
                    </motion.div>

                    {/* Lid Opening Effect */}
                    {openProgress > 50 && (
                      <motion.div
                        className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/20 to-transparent rounded-t-3xl"
                        initial={{ y: 0, rotateX: 0 }}
                        animate={{ 
                          y: -100,
                          rotateX: -90,
                          opacity: [1, 0.5, 0]
                        }}
                        transition={{ duration: 1.5 }}
                      />
                    )}

                    {/* Sparkle Effects */}
                    <motion.div
                      className="absolute top-4 left-4 text-3xl"
                      animate={{ 
                        scale: [0, 1.5, 0],
                        rotate: [0, 180, 360],
                        opacity: [0, 1, 0]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity as unknown as number,
                        delay: 0 as number
                      }}
                    >
                      ✨
                    </motion.div>
                    <motion.div
                      className="absolute top-4 right-4 text-3xl"
                      animate={{ 
                        scale: [0, 1.5, 0],
                        rotate: [0, -180, -360],
                        opacity: [0, 1, 0]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity as unknown as number,
                        delay: 0.3 as number
                      }}
                    >
                      💫
                    </motion.div>
                    <motion.div
                      className="absolute bottom-4 left-4 text-3xl"
                      animate={{ 
                        scale: [0, 1.5, 0],
                        rotate: [0, 180, 360],
                        opacity: [0, 1, 0]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity as unknown as number,
                        delay: 0.6 as number
                      }}
                    >
                      ⭐
                    </motion.div>
                    <motion.div
                      className="absolute bottom-4 right-4 text-3xl"
                      animate={{ 
                        scale: [0, 1.5, 0],
                        rotate: [0, -180, -360],
                        opacity: [0, 1, 0]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity as unknown as number,
                        delay: 0.9 as number
                      }}
                    >
                      🎉
                    </motion.div>
                  </div>
                </motion.div>
              </div>
              
              <h3 className="text-3xl font-bold mb-2">{selectedBox?.name}</h3>
              <Chip 
                className={`bg-gradient-to-r ${selectedBox?.gradient} text-white font-bold mb-6`}
                size="lg"
              >
                {selectedBox?.league} LİGİ
              </Chip>

              <Progress 
                value={openProgress}
                color="secondary"
                size="lg"
                className="mb-4 max-w-md mx-auto"
                classNames={{
                  indicator: `bg-gradient-to-r ${selectedBox?.gradient}`
                }}
              />
              
              <p className="text-2xl font-bold mb-2">
                Kutu Açılıyor...
              </p>
              <p className="text-xl text-gray-600 dark:text-gray-400 font-bold">
                %{Math.floor(openProgress)} Tamamlandı
              </p>
              
              <div className="mt-8 flex justify-center gap-4">
                <motion.span
                  animate={{ 
                    opacity: [0, 1, 0],
                    y: [0, -20, 0],
                    scale: [0.5, 1.5, 0.5]
                  }}
                  transition={{ duration: 1.5, repeat: Infinity as unknown as number, delay: 0 as number }}
                  className="text-4xl"
                >
                  ✨
                </motion.span>
                <motion.span
                  animate={{ 
                    opacity: [0, 1, 0],
                    y: [0, -20, 0],
                    scale: [0.5, 1.5, 0.5]
                  }}
                  transition={{ duration: 1.5, repeat: Infinity as unknown as number, delay: 0.3 as number }}
                  className="text-4xl"
                >
                  🎉
                </motion.span>
                <motion.span
                  animate={{ 
                    opacity: [0, 1, 0],
                    y: [0, -20, 0],
                    scale: [0.5, 1.5, 0.5]
                  }}
                  transition={{ duration: 1.5, repeat: Infinity as unknown as number, delay: 0.6 as number }}
                  className="text-4xl"
                >
                  💫
                </motion.span>
                <motion.span
                  animate={{ 
                    opacity: [0, 1, 0],
                    y: [0, -20, 0],
                    scale: [0.5, 1.5, 0.5]
                  }}
                  transition={{ duration: 1.5, repeat: Infinity as unknown as number, delay: 0.9 as number }}
                  className="text-4xl"
                >
                  🎊
                </motion.span>
              </div>
            </div>
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Reward Modal */}
      <Modal 
        isOpen={showRewardModal} 
        onClose={() => setShowRewardModal(false)}
        size="lg"
        backdrop="blur"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1 text-center">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", duration: 0.8 }}
                  className="text-8xl mb-4"
                >
                  🎉
                </motion.div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-slate-600 to-indigo-600 bg-clip-text text-transparent">
                  Tebrikler!
                </h3>
              </ModalHeader>
              <ModalBody className="pb-6">
                <div className="text-center space-y-6">
                  <Card className={`bg-gradient-to-br ${selectedBox?.gradient} border-none`}>
                    <CardBody className="p-8 text-white">
                      <motion.div 
                        className="text-7xl mb-4"
                        animate={{
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.2, 1]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity as unknown as number,
                          delay: 0
                        }}
                      >
                        {unlockedReward?.icon}
                      </motion.div>
                      
                      <Chip 
                        color={getRarityColor(unlockedReward?.rarity || 'common')}
                        variant="flat"
                        className="mb-4"
                        size="lg"
                      >
                        {getRarityLabel(unlockedReward?.rarity || 'common')}
                      </Chip>
                      
                      <h4 className="text-2xl font-bold mb-3">{unlockedReward?.name}</h4>
                      <p className="text-lg opacity-90">{unlockedReward?.description}</p>
                    </CardBody>
                  </Card>

                  <div className="flex items-center justify-center gap-2">
                    <motion.span
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 1, repeat: Infinity as unknown as number, delay: 0 }}
                    >
                      ⭐
                    </motion.span>
                    <span className="text-lg font-semibold">Ödülün Hesabına Eklendi!</span>
                    <motion.span
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 1, repeat: Infinity as unknown as number, delay: 0.5 as number }}
                    >
                      ⭐
                    </motion.span>
                  </div>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button 
                  color="secondary" 
                  onPress={onClose}
                  className="w-full"
                  size="lg"
                  startContent={<CheckCircle className="w-5 h-5" />}
                >
                  Harika! 🎊
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

    </div>
  )
}

export default SurpriseGiftBoxPage
