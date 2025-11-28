import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardBody, Button, Chip } from '@nextui-org/react'
import { Gift, Sparkles, Send, Star, Trophy, Coins, Heart, Zap, Crown, Gem } from 'lucide-react'
import confetti from 'canvas-confetti'

interface SurpriseGift {
  type: 'points' | 'badge' | 'discount' | 'special'
  title: string
  description: string
  value: string
  icon: any
  color: string
  gradient: string
}

const possibleGifts: SurpriseGift[] = [
  {
    type: 'points',
    title: '🎉 500 Puan Kazandın!',
    description: 'Tebrikler! Hesabına 500 puan eklendi.',
    value: '500',
    icon: Star,
    color: 'from-qratex-cyan to-qratex-purple',
    gradient: 'bg-gradient-to-r from-qratex-cyan/20 to-qratex-purple/20'
  },
  {
    type: 'badge',
    title: '🏆 Özel Rozet Kazandın!',
    description: '"Şanslı Kaşif" rozetini koleksiyonuna ekledin.',
    value: 'Şanslı Kaşif',
    icon: Trophy,
    color: 'from-qratex-purple to-qratex-magenta',
    gradient: 'bg-gradient-to-r from-qratex-purple/20 to-qratex-magenta/20'
  },
  {
    type: 'discount',
    title: '💎 %30 İndirim Kuponu!',
    description: 'Tüm alışverişlerinde geçerli özel kupon.',
    value: '%30',
    icon: Gem,
    color: 'from-qratex-magenta to-qratex-cyan',
    gradient: 'bg-gradient-to-r from-qratex-magenta/20 to-qratex-cyan/20'
  },
  {
    type: 'special',
    title: '👑 VIP Üyelik (7 Gün)',
    description: 'Premium özelliklere 7 gün boyunca erişim!',
    value: '7 Gün',
    icon: Crown,
    color: 'from-qratex-cyan via-qratex-purple to-qratex-magenta',
    gradient: 'bg-gradient-to-r from-qratex-cyan/20 via-qratex-purple/20 to-qratex-magenta/20'
  }
]

function TestSurpriseBox() {
  const [boxStatus, setBoxStatus] = useState<'waiting' | 'opening' | 'opened'>('waiting')
  const [currentGift, setCurrentGift] = useState<SurpriseGift | null>(null)
  const [isShaking, setIsShaking] = useState(false)

  const handleSendBox = () => {
    // Test için rastgele bir hediye seç
    const randomGift = possibleGifts[Math.floor(Math.random() * possibleGifts.length)]
    setCurrentGift(randomGift)
    setIsShaking(true)
    
    setTimeout(() => {
      setIsShaking(false)
    }, 500)
  }

  const handleOpenBox = () => {
    setBoxStatus('opening')
    
    // Konfeti efekti
    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#1FB7FF', '#7A3BFF', '#C840FF']
      })
    }, 500)

    setTimeout(() => {
      setBoxStatus('opened')
    }, 1500)
  }

  const handleReset = () => {
    setBoxStatus('waiting')
    setCurrentGift(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-qratex-cyan/5 to-qratex-purple/5 dark:from-qratex-dark dark:via-qratex-surface/50 dark:to-qratex-dark flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-qratex-cyan via-qratex-purple to-qratex-magenta text-transparent bg-clip-text mb-4">
            🎁 Sürpriz Kutu Test Sayfası
          </h1>
          <p className="text-lg text-gray-600 dark:text-white/70 font-medium">
            Kullanıcıların göreceği şekilde sürpriz kutu deneyimini test edin
          </p>
        </motion.div>

        {/* Test Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <Card className="bg-white/80 dark:bg-qratex-surface/80 backdrop-blur-xl border border-qratex-cyan/20">
            <CardBody className="p-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                    Test Kontrolleri
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-white/60">
                    Kullanıcıya sürpriz kutu gönderin ve açılışı test edin
                  </p>
                </div>
                <div className="flex gap-3">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-qratex-cyan to-qratex-purple text-white font-bold shadow-lg"
                    startContent={<Send className="w-5 h-5" />}
                    onPress={handleSendBox}
                    isDisabled={currentGift !== null}
                  >
                    Kutu Gönder
                  </Button>
                  {currentGift && (
                    <Button
                      size="lg"
                      variant="bordered"
                      className="border-qratex-magenta text-qratex-magenta font-bold"
                      onPress={handleReset}
                    >
                      Sıfırla
                    </Button>
                  )}
                </div>
              </div>
            </CardBody>
          </Card>
        </motion.div>

        {/* Surprise Box Display */}
        <AnimatePresence mode="wait">
          {currentGift && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="relative"
            >
              <Card className="bg-gradient-to-br from-white to-gray-50 dark:from-qratex-surface dark:to-qratex-dark border-2 border-qratex-purple/30 shadow-2xl shadow-qratex-purple/20">
                <CardBody className="p-8 md:p-12">
                  {boxStatus === 'waiting' && (
                    <motion.div
                      className="text-center"
                      animate={isShaking ? {
                        rotate: [0, -5, 5, -5, 5, 0],
                        scale: [1, 1.05, 1, 1.05, 1]
                      } : {}}
                      transition={{ duration: 0.5 }}
                    >
                      <motion.div
                        className="inline-block mb-6"
                        whileHover={{ scale: 1.1, rotate: [0, -10, 10, -10, 10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        <div className="relative">
                          <Gift className="w-32 h-32 text-qratex-magenta" strokeWidth={1.5} />
                          <motion.div
                            className="absolute -top-2 -right-2"
                            animate={{
                              scale: [1, 1.2, 1],
                              rotate: [0, 360],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                            }}
                          >
                            <Sparkles className="w-8 h-8 text-qratex-cyan" />
                          </motion.div>
                        </div>
                      </motion.div>
                      
                      <h2 className="text-3xl font-black bg-gradient-to-r from-qratex-cyan via-qratex-purple to-qratex-magenta text-transparent bg-clip-text mb-4">
                        Sürpriz Hediye Kutusu! 🎉
                      </h2>
                      <p className="text-lg text-gray-600 dark:text-white/70 mb-8 font-medium">
                        İçinde ne var acaba? Kutuyu açmak için tıkla!
                      </p>
                      
                      <Button
                        size="lg"
                        className="bg-gradient-to-r from-qratex-cyan via-qratex-purple to-qratex-magenta text-white font-bold text-lg px-8 py-6 shadow-2xl hover:scale-105 transition-transform"
                        endContent={<Sparkles className="w-6 h-6" />}
                        onPress={handleOpenBox}
                      >
                        Kutuyu Aç!
                      </Button>
                    </motion.div>
                  )}

                  {boxStatus === 'opening' && (
                    <motion.div
                      className="text-center"
                      initial={{ scale: 1 }}
                      animate={{
                        scale: [1, 1.2, 0.9, 1.1, 1],
                        rotate: [0, 10, -10, 5, -5, 0],
                      }}
                      transition={{ duration: 1.5 }}
                    >
                      <Gift className="w-32 h-32 text-qratex-purple mx-auto mb-4" strokeWidth={1.5} />
                      <h2 className="text-2xl font-bold bg-gradient-to-r from-qratex-cyan to-qratex-magenta text-transparent bg-clip-text">
                        Açılıyor... ✨
                      </h2>
                    </motion.div>
                  )}

                  {boxStatus === 'opened' && (
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", duration: 0.8 }}
                        className={`inline-flex items-center justify-center w-24 h-24 rounded-full ${currentGift.gradient} mb-6 shadow-2xl`}
                      >
                        <currentGift.icon className="w-12 h-12 text-qratex-purple" strokeWidth={2} />
                      </motion.div>

                      <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className={`text-3xl md:text-4xl font-black bg-gradient-to-r ${currentGift.color} text-transparent bg-clip-text mb-4`}
                      >
                        {currentGift.title}
                      </motion.h2>

                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="text-lg text-gray-700 dark:text-white/80 mb-8 font-medium"
                      >
                        {currentGift.description}
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.7 }}
                      >
                        <Chip
                          size="lg"
                          className={`bg-gradient-to-r ${currentGift.color} text-white font-bold text-lg px-6 py-6`}
                        >
                          {currentGift.value}
                        </Chip>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="mt-8 flex gap-4 justify-center"
                      >
                        <Button
                          size="lg"
                          className="bg-gradient-to-r from-qratex-cyan to-qratex-purple text-white font-bold"
                          onPress={handleReset}
                        >
                          Tekrar Dene
                        </Button>
                      </motion.div>
                    </motion.div>
                  )}
                </CardBody>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Info Card */}
        {!currentGift && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8"
          >
            <Card className="bg-qratex-cyan/10 dark:bg-qratex-cyan/5 border border-qratex-cyan/30">
              <CardBody className="p-6">
                <div className="flex items-start gap-4">
                  <Sparkles className="w-6 h-6 text-qratex-cyan flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                      Nasıl Çalışır?
                    </h3>
                    <ul className="text-sm text-gray-700 dark:text-white/70 space-y-2">
                      <li>✅ "Kutu Gönder" butonuna tıklayarak kullanıcıya sürpriz kutu gönderin</li>
                      <li>✅ Kutu animasyonlu şekilde belirir ve sallanır</li>
                      <li>✅ Kullanıcı "Kutuyu Aç!" butonuna tıkladığında konfeti efekti ile hediye açılır</li>
                      <li>✅ 4 farklı hediye tipi: Puan, Rozet, İndirim Kuponu, VIP Üyelik</li>
                      <li>✅ Her açılış rastgele bir hediye gösterir</li>
                    </ul>
                  </div>
                </div>
              </CardBody>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default TestSurpriseBox



