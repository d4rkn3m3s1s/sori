import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Card, CardBody, Button, Input, Select, SelectItem, Textarea,
  Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Chip
} from '@nextui-org/react'
import { 
  Gift, Send, Sparkles, ArrowLeft, Package, Trophy,
  Crown, Star, Zap, PartyPopper, CheckCircle2
} from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import { useConfetti } from '../../hooks/useConfetti'

interface TestBox {
  id: string
  name: string
  type: 'common' | 'rare' | 'epic' | 'legendary' | 'mythic' | 'supreme'
  reward: string
  points: number
  icon: string
  color: string
}

const boxTypes = [
  { key: 'common', label: 'Kıvılcım Kutusu (Kör)', color: 'bg-stone-500', icon: '🔥' },
  { key: 'rare', label: 'Veyranın Hiddeti (Veyra)', color: 'bg-emerald-500', icon: '🌿' },
  { key: 'epic', label: 'Savaşçının Mührü (Savaşçı)', color: 'bg-blue-500', icon: '⚔️' },
  { key: 'legendary', label: 'Eteron Hazinesi (Eteron)', color: 'bg-purple-500', icon: '👑' },
  { key: 'mythic', label: 'Didar\'ın Işığı (Didar)', color: 'bg-yellow-500', icon: '⚡' },
  { key: 'supreme', label: 'Şanlı Mühür (Şanlı)', color: 'bg-gradient-to-r from-purple-500 via-pink-500 to-red-500', icon: '🏆' }
]

function SurpriseBoxTestPage() {
  const navigate = useNavigate()
  const { fireConfetti } = useConfetti()
  
  const [boxType, setBoxType] = useState<string>('common')
  const [recipientEmail, setRecipientEmail] = useState('')
  const [rewardName, setRewardName] = useState('')
  const [rewardPoints, setRewardPoints] = useState('100')
  const [customMessage, setCustomMessage] = useState('')
  
  const [showAnimation, setShowAnimation] = useState(false)
  const [isOpening, setIsOpening] = useState(false)
  const [openProgress, setOpenProgress] = useState(0)
  const [showReward, setShowReward] = useState(false)
  const [testBox, setTestBox] = useState<TestBox | null>(null)

  const handleSendBox = () => {
    const selectedType = boxTypes.find(t => t.key === boxType)
    
    const box: TestBox = {
      id: `test-${Date.now()}`,
      name: selectedType?.label || 'Test Kutusu',
      type: boxType as any,
      reward: rewardName || 'Test Ödülü',
      points: parseInt(rewardPoints) || 100,
      icon: selectedType?.icon || '🎁',
      color: selectedType?.color || 'bg-purple-500'
    }
    
    setTestBox(box)
    setShowAnimation(true)
    
    // Simulate sending notification
    setTimeout(() => {
      alert(`✅ Sürpriz kutu ${recipientEmail || 'test kullanıcısına'} gönderildi!`)
    }, 500)
  }

  const handleOpenBox = () => {
    if (!testBox) return
    
    setIsOpening(true)
    setOpenProgress(0)
    
    // Animasyon süresi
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
        fireConfetti()
      }
    }, interval)
  }

  const resetTest = () => {
    setShowAnimation(false)
    setIsOpening(false)
    setOpenProgress(0)
    setShowReward(false)
    setTestBox(null)
  }

  const selectedBoxType = boxTypes.find(t => t.key === boxType)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Sidebar userType="dealer" />
      <div className="lg:ml-64">
        <Header userType="dealer" />
        
        <main className="p-4 lg:p-8 pt-24">
          {/* Header */}
          <div className="mb-8">
            <Button
              variant="light"
              startContent={<ArrowLeft className="w-4 h-4" />}
              onPress={() => navigate('/dealer/dashboard')}
              className="mb-4"
            >
              Geri Dön
            </Button>
            
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Gift className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Sürpriz Kutu Test Merkezi
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Kutular oluşturun, gönderin ve test edin
                </p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Sol Panel - Kutu Oluşturma */}
            <Card className="shadow-xl">
              <CardBody className="p-6">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Package className="w-5 h-5 text-purple-500" />
                  Sürpriz Kutu Oluştur
                </h2>

                <div className="space-y-4">
                  {/* Kutu Tipi */}
                  <div>
                    <label className="text-sm font-semibold mb-2 block">Kutu Tipi</label>
                    <Select
                      selectedKeys={[boxType]}
                      onChange={(e) => setBoxType(e.target.value)}
                      placeholder="Kutu tipini seçin"
                      className="w-full"
                    >
                      {boxTypes.map((type) => (
                        <SelectItem key={type.key} value={type.key}>
                          <div className="flex items-center gap-2">
                            <span>{type.icon}</span>
                            <span>{type.label}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </Select>
                  </div>

                  {/* Alıcı Email */}
                  <Input
                    label="Alıcı Email (Opsiyonel)"
                    placeholder="ornek@email.com"
                    value={recipientEmail}
                    onValueChange={setRecipientEmail}
                    startContent={<Send className="w-4 h-4 text-gray-400" />}
                  />

                  {/* Ödül Adı */}
                  <Input
                    label="Ödül Adı"
                    placeholder="Örn: Özel Rozet, İndirim Kuponu"
                    value={rewardName}
                    onValueChange={setRewardName}
                    startContent={<Trophy className="w-4 h-4 text-gray-400" />}
                  />

                  {/* Ödül Puanı */}
                  <Input
                    label="Ödül Puanı"
                    type="number"
                    placeholder="100"
                    value={rewardPoints}
                    onValueChange={setRewardPoints}
                    startContent={<Star className="w-4 h-4 text-gray-400" />}
                  />

                  {/* Özel Mesaj */}
                  <Textarea
                    label="Özel Mesaj (Opsiyonel)"
                    placeholder="Tebrikler! Bu özel hediye senin için..."
                    value={customMessage}
                    onValueChange={setCustomMessage}
                    minRows={3}
                  />

                  {/* Preview */}
                  {selectedBoxType && (
                    <Card className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200 dark:border-purple-800">
                      <CardBody className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-16 h-16 ${selectedBoxType.color} rounded-xl flex items-center justify-center text-3xl shadow-lg`}>
                            {selectedBoxType.icon}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-600 dark:text-gray-400">Önizleme</p>
                            <h3 className="font-bold">{selectedBoxType.label}</h3>
                            <p className="text-sm text-purple-600 dark:text-purple-400">
                              {rewardName || 'Ödül'} • {rewardPoints || '100'} Puan
                            </p>
                          </div>
                        </div>
                      </CardBody>
                    </Card>
                  )}

                  {/* Gönder Butonu */}
                  <Button
                    size="lg"
                    className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 text-white font-bold"
                    endContent={<Send className="w-5 h-5" />}
                    onPress={handleSendBox}
                  >
                    Test Kutusu Gönder
                  </Button>
                </div>
              </CardBody>
            </Card>

            {/* Sağ Panel - Kutu Açma Animasyonu */}
            <Card className="shadow-xl">
              <CardBody className="p-6">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-yellow-500" />
                  Kutu Açma Testi
                </h2>

                {!showAnimation ? (
                  <div className="flex items-center justify-center h-[500px]">
                    <div className="text-center text-gray-400">
                      <Gift className="w-20 h-20 mx-auto mb-4 opacity-20" />
                      <p>Önce bir kutu oluşturun ve gönderin</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Kutu Animasyonu */}
                    <div className="relative h-64 flex items-center justify-center">
                      <AnimatePresence mode="wait">
                        {!showReward ? (
                          <motion.div
                            key="box"
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ 
                              scale: isOpening ? [1, 1.2, 1] : 1,
                              rotate: isOpening ? [0, 10, -10, 0] : 0,
                            }}
                            exit={{ scale: 0, rotate: 180, opacity: 0 }}
                            transition={{ 
                              duration: isOpening ? 0.5 : 0.6,
                              repeat: isOpening ? Infinity : 0 
                            }}
                            className="relative"
                          >
                            <div className={`w-40 h-40 ${testBox?.color} rounded-3xl flex items-center justify-center text-7xl shadow-2xl`}>
                              {testBox?.icon}
                            </div>
                            
                            {isOpening && (
                              <>
                                <motion.div
                                  className="absolute inset-0 rounded-3xl bg-white"
                                  animate={{ opacity: [0, 0.3, 0] }}
                                  transition={{ duration: 0.5, repeat: Infinity }}
                                />
                                
                                {[...Array(8)].map((_, i) => (
                                  <motion.div
                                    key={i}
                                    className="absolute top-1/2 left-1/2"
                                    initial={{ scale: 0, x: 0, y: 0 }}
                                    animate={{
                                      scale: [0, 1],
                                      x: [0, Math.cos(i * Math.PI / 4) * 100],
                                      y: [0, Math.sin(i * Math.PI / 4) * 100],
                                      opacity: [1, 0]
                                    }}
                                    transition={{
                                      duration: 1,
                                      repeat: Infinity,
                                      delay: i * 0.1
                                    }}
                                  >
                                    <Sparkles className="w-6 h-6 text-yellow-400" />
                                  </motion.div>
                                ))}
                              </>
                            )}
                          </motion.div>
                        ) : (
                          <motion.div
                            key="reward"
                            initial={{ scale: 0, rotate: 180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', duration: 0.6 }}
                            className="text-center"
                          >
                            <motion.div
                              animate={{ 
                                y: [0, -10, 0],
                                rotate: [0, 5, -5, 0]
                              }}
                              transition={{ 
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                              className="mb-4"
                            >
                              <div className="w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-6xl shadow-2xl mb-4 mx-auto">
                                🎁
                              </div>
                            </motion.div>
                            
                            <h3 className="text-2xl font-bold mb-2">{testBox?.reward}</h3>
                            <div className="flex items-center justify-center gap-2 mb-4">
                              <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                              <span className="text-3xl font-bold text-purple-600">
                                +{testBox?.points}
                              </span>
                              <span className="text-gray-600">Puan</span>
                            </div>
                            
                            <Chip 
                              color="success" 
                              variant="flat"
                              startContent={<CheckCircle2 className="w-4 h-4" />}
                            >
                              Ödül Kazanıldı!
                            </Chip>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* İlerleme Çubuğu */}
                    {isOpening && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Kutu açılıyor...</span>
                          <span className="font-bold text-purple-600">{Math.round(openProgress)}%</span>
                        </div>
                        <div className="relative h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <motion.div
                            className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${openProgress}%` }}
                            transition={{ duration: 0.3 }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Kontrol Butonları */}
                    <div className="flex gap-3">
                      {!showReward && !isOpening && (
                        <Button
                          size="lg"
                          className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold"
                          endContent={<PartyPopper className="w-5 h-5" />}
                          onPress={handleOpenBox}
                        >
                          Kutuyu Aç
                        </Button>
                      )}
                      
                      {showReward && (
                        <Button
                          size="lg"
                          className="flex-1"
                          variant="bordered"
                          onPress={resetTest}
                        >
                          Yeni Test
                        </Button>
                      )}
                    </div>

                    {/* Kutu Bilgileri */}
                    {testBox && (
                      <Card className="bg-gray-50 dark:bg-gray-900">
                        <CardBody className="p-4">
                          <div className="text-sm space-y-2">
                            <div className="flex justify-between">
                              <span className="text-gray-600 dark:text-gray-400">Kutu Adı:</span>
                              <span className="font-semibold">{testBox.name}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600 dark:text-gray-400">Tip:</span>
                              <Chip size="sm" variant="flat">{testBox.type}</Chip>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600 dark:text-gray-400">Alıcı:</span>
                              <span className="font-semibold">{recipientEmail || 'Test Kullanıcı'}</span>
                            </div>
                            {customMessage && (
                              <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                                <p className="text-gray-600 dark:text-gray-400 italic text-xs">
                                  "{customMessage}"
                                </p>
                              </div>
                            )}
                          </div>
                        </CardBody>
                      </Card>
                    )}
                  </div>
                )}
              </CardBody>
            </Card>
          </div>

          {/* İstatistikler */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <Card className="shadow-lg">
              <CardBody className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                    <Gift className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Gönderilen Kutular</p>
                    <p className="text-2xl font-bold">1,247</p>
                  </div>
                </div>
              </CardBody>
            </Card>

            <Card className="shadow-lg">
              <CardBody className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Açılan Kutular</p>
                    <p className="text-2xl font-bold">1,089</p>
                  </div>
                </div>
              </CardBody>
            </Card>

            <Card className="shadow-lg">
              <CardBody className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center">
                    <Crown className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Açılış Oranı</p>
                    <p className="text-2xl font-bold">87.3%</p>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}

export default SurpriseBoxTestPage

