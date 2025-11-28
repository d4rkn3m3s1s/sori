import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Modal, ModalContent, ModalHeader, ModalBody, Button, Chip } from '@nextui-org/react'
import { Gift, Sparkles, Star, X, PartyPopper } from 'lucide-react'
import { useConfetti } from '../../hooks/useConfetti'
import { TypingText } from '../ui/TypingText'
import { AuroraTextEffect } from '../lightswind/aurora-text-effect'
import '../animations/GiftBoxAnimation.css'

interface SurpriseBox {
  id: string
  name: string
  icon: string
  rarity: 'common' | 'rare' | 'epic' | 'legendary' | 'mythic' | 'supreme'
  reward: string
  points: number
  message?: string
  color: string
  gradient: string
}

interface SurpriseBoxNotificationProps {
  isOpen: boolean
  onClose: () => void
  box: SurpriseBox
}

function SurpriseBoxNotification({ isOpen, onClose, box }: SurpriseBoxNotificationProps) {
  const { fireConfetti } = useConfetti()
  const [isOpening, setIsOpening] = useState(false)
  const [openProgress, setOpenProgress] = useState(0)
  const [showReward, setShowReward] = useState(false)
  const [hasOpened, setHasOpened] = useState(false)

  useEffect(() => {
    if (isOpen && !hasOpened) {
      // Reset state when modal opens
      setIsOpening(false)
      setOpenProgress(0)
      setShowReward(false)
    }
  }, [isOpen, hasOpened])

  const handleOpenBox = () => {
    if (hasOpened) return
    
    setIsOpening(true)
    setOpenProgress(0)
    
    // Animasyon süresi: 3 saniye
    const duration = 3000
    const interval = 50
    const steps = duration / interval
    let currentStep = 0
    
    const timer = setInterval(() => {
      currentStep++
      const progress = (currentStep / steps) * 100
      setOpenProgress(progress)
      
      if (progress >= 100) {
        clearInterval(timer)
        setIsOpening(false)
        setShowReward(true)
        setHasOpened(true)
        fireConfetti()
        
        // Ödül gösterildikten 5 saniye sonra otomatik kapat
        setTimeout(() => {
          onClose()
        }, 5000)
      }
    }, interval)
  }

  const rarityColors = {
    common: 'from-stone-500 to-stone-700',
    rare: 'from-emerald-400 to-emerald-600',
    epic: 'from-blue-400 to-blue-600',
    legendary: 'from-purple-400 to-purple-600',
    mythic: 'from-yellow-400 to-yellow-600',
    supreme: 'from-pink-500 via-purple-500 to-red-500'
  }

  const rarityLabels = {
    common: 'Yaygın',
    rare: 'Nadir',
    epic: 'Epik',
    legendary: 'Efsanevi',
    mythic: 'Mitolojik',
    supreme: 'Yüce'
  }

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      size="2xl"
      backdrop="blur"
      classNames={{
        backdrop: "bg-gradient-to-t from-zinc-900 to-zinc-900/10 backdrop-opacity-20"
      }}
    >
      <ModalContent className="bg-gradient-to-br from-slate-900 to-slate-800 border border-purple-500/20">
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1 text-center relative">
              <Button
                isIconOnly
                variant="light"
                className="absolute right-2 top-2 text-white/60 hover:text-white"
                onPress={onClose}
              >
                <X className="w-5 h-5" />
              </Button>
              
              {!showReward ? (
                <>
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', duration: 0.6 }}
                  >
                    <Gift className="w-12 h-12 text-purple-500 mx-auto mb-2" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white">
                    Sürpriz Hediye! 🎉
                  </h3>
                  <p className="text-white/70 text-sm">
                    Sana özel bir hediye var
                  </p>
                </>
              ) : (
                <>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', duration: 0.6 }}
                  >
                    <PartyPopper className="w-12 h-12 text-yellow-500 mx-auto mb-2" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white">
                    Tebrikler! 🎊
                  </h3>
                  <p className="text-white/70 text-sm">
                    Harika bir ödül kazandın
                  </p>
                </>
              )}
            </ModalHeader>
            
            <ModalBody className="pb-8">
              <AnimatePresence mode="wait">
                {!showReward ? (
                  <motion.div
                    key="box"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full"
                  >
                    {!isOpening ? (
                      /* Başlangıç Kutusu */
                      <div className="relative h-[400px] flex flex-col items-center justify-center">
                        <motion.div
                          animate={{ 
                            y: [0, -20, 0],
                            rotateY: [0, 360]
                          }}
                          transition={{ 
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="relative"
                        >
                          <div className={`w-48 h-48 bg-gradient-to-br ${box.gradient} rounded-3xl flex items-center justify-center text-8xl shadow-2xl relative overflow-hidden`}>
                            {box.icon}
                            
                            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/30 to-white/0 animate-shimmer" 
                                 style={{
                                   backgroundSize: '200% 100%',
                                   animation: 'shimmer 2s infinite'
                                 }}
                            />
                            <style>{`
                              @keyframes shimmer {
                                0% { transform: translateX(-100%); }
                                100% { transform: translateX(100%); }
                              }
                            `}</style>
                          </div>
                        </motion.div>

                        <div className="mt-8 text-center">
                          <Chip
                            className={`bg-gradient-to-r ${rarityColors[box.rarity]} text-white font-bold mb-3`}
                            size="lg"
                          >
                            {rarityLabels[box.rarity]}
                          </Chip>
                          <h4 className="text-2xl font-bold text-white mb-2">{box.name}</h4>
                          {box.message && (
                            <p className="text-white/70 text-sm italic max-w-md">"{box.message}"</p>
                          )}
                        </div>
                      </div>
                    ) : (
                      /* Açılış Animasyonu */
                      <div className="w-full py-8 px-4 min-h-[400px] flex items-center justify-center">
                        <div className="flex flex-col items-center gap-6 max-w-lg mx-auto">
                          {/* Hediye Kutusu */}
                          <motion.div
                            className="text-8xl"
                            animate={{ 
                              rotate: [0, 5, -5, 0],
                              scale: [1, 1.05, 1]
                            }}
                            transition={{ 
                              duration: 1,
                              repeat: Infinity
                            }}
                          >
                            🎁
                          </motion.div>
                          
                          {/* Mesaj */}
                          <div className="text-center space-y-3 w-full">
                            <h3 className="text-xl font-bold text-white">
                              Sürpriziniz Açılıyor...
                            </h3>
                            
                            <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-purple-400">
                              {Math.round(openProgress)}%
                            </div>
                            
                            <p className="text-white/60 text-sm">
                              Harika bir ödül seni bekliyor! ✨
                            </p>
                          </div>

                          {/* Progress Bar */}
                          <div className="w-full max-w-md">
                            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 transition-all duration-300"
                                style={{ width: `${openProgress}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ) : (
                    <motion.div
                      key="reward"
                      initial={{ scale: 0, rotate: 180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', duration: 0.7 }}
                      className="text-center"
                    >
                      {/* Ödül İkonu */}
                      <motion.div
                        animate={{ 
                          y: [0, -15, 0],
                          rotate: [0, 3, -3, 0]
                        }}
                        transition={{ 
                          duration: 2.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="mb-6"
                      >
                        <div className="relative">
                          <div className="w-40 h-40 bg-gradient-to-br from-yellow-400 via-orange-500 to-pink-500 rounded-full flex items-center justify-center text-7xl shadow-2xl mx-auto">
                            🎁
                          </div>
                          
                          {/* Parlama efekti */}
                          <motion.div
                            className="absolute inset-0 rounded-full"
                            animate={{
                              scale: [1, 1.3, 1],
                              opacity: [0.5, 0, 0.5]
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity
                            }}
                          >
                            <div className="w-full h-full rounded-full bg-gradient-to-br from-yellow-400/50 to-pink-500/50 blur-xl" />
                          </motion.div>
                        </div>
                      </motion.div>

                      {/* Ödül Detayları */}
                      <div className="space-y-4">
                        <h3 className="text-3xl font-bold text-white">{box.reward}</h3>
                        
                        <div className="flex items-center justify-center gap-2">
                          <Star className="w-8 h-8 text-yellow-500 fill-yellow-500" />
                          <span className="text-5xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 text-transparent bg-clip-text">
                            +{box.points}
                          </span>
                          <span className="text-2xl text-white/80">Puan</span>
                        </div>

                        <Chip 
                          color="success" 
                          variant="flat"
                          size="lg"
                          startContent={<Sparkles className="w-5 h-5" />}
                          className="font-bold"
                        >
                          Ödül Kazanıldı!
                        </Chip>

                        {box.message && (
                          <p className="text-white/70 text-sm italic max-w-xs mx-auto">
                            "{box.message}"
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              
                {/* Butonlar */}
                {!showReward && (
                <div className="flex gap-3 mt-6">
                  {!isOpening ? (
                    <>
                      <Button
                        size="lg"
                        className="flex-1 bg-gradient-to-r from-yellow-500 via-orange-500 to-pink-500 text-white font-bold shadow-2xl"
                        endContent={<Gift className="w-5 h-5" />}
                        onPress={handleOpenBox}
                      >
                        Kutuyu Aç
                      </Button>
                      <Button
                        size="lg"
                        variant="bordered"
                        className="text-white border-white/30"
                        onPress={onClose}
                      >
                        Sonra Aç
                      </Button>
                    </>
                  ) : (
                    <div className="flex-1 text-center">
                      <p className="text-white/70 text-sm animate-pulse">
                        ✨ Sihir yapılıyor...
                      </p>
                    </div>
                  )}
                </div>
                )}
              </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  )
}

export default SurpriseBoxNotification

