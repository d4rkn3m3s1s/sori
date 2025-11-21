import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardBody, Button, Input, Avatar, Chip, ScrollShadow, Tooltip, Tabs, Tab, Progress } from '@nextui-org/react'
import { 
  Bot, Send, Sparkles, TrendingUp, Gift, HelpCircle, 
  MessageSquare, Zap, Award, Trophy, Heart, ShoppingBag,
  ArrowLeft, Clock, ThumbsUp, ThumbsDown, Target, CheckCircle,
  Coffee, Users, Flame, BarChart3, Brain
} from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import { useNavigate } from 'react-router-dom'
import { NeoCharityWrapper, AuroraScene } from '../../components/ui/NeoCharityWrapper'

// Mesaj tipi
interface Message {
  id: string
  text: string
  sender: 'user' | 'ai'
  timestamp: Date
  category?: string
}

// AI Trainer Görev tipi
interface AITask {
  id: string
  title: string
  description: string
  category: 'scan' | 'comment' | 'visit' | 'social' | 'badge'
  difficulty: 'easy' | 'medium' | 'hard'
  points: number
  deadline: Date
  progress: number
  target: number
  completed: boolean
  icon: any
  priority: number
}

// Motivasyon mesajı
interface MotivationMessage {
  id: string
  text: string
  type: 'encouragement' | 'achievement' | 'reminder' | 'tip'
  icon: string
  timestamp: Date
}

// Hızlı soru kategorileri
const quickQuestions = [
  { icon: Gift, text: 'Nasıl puan kazanabilirim?', category: 'puan' },
  { icon: Award, text: 'Rozetler nasıl çalışır?', category: 'rozet' },
  { icon: Trophy, text: 'Liderlik tablosunda nasıl yükselirim?', category: 'liderlik' },
  { icon: ShoppingBag, text: 'Ödül mağazasından nasıl alışveriş yapabilirim?', category: 'ödül' },
  { icon: Heart, text: 'Bağış sistemi nedir?', category: 'bağış' },
  { icon: Sparkles, text: 'Sürpriz hediye kutuları nedir?', category: 'hediye' },
  { icon: Zap, text: 'Günlük görevler nerede?', category: 'görev' },
  { icon: TrendingUp, text: 'Seviyem nasıl artar?', category: 'seviye' }
]

// AI yanıtları (mock data)
const aiResponses: { [key: string]: string } = {
  'puan': 'Puan kazanmak için fiş taratabilir, günlük görevleri tamamlayabilir, sosyal sorumluluk projelerine katılabilir ve ödül çarkını çevirebilirsiniz! Her fiş tarama işlemi size puan kazandırır. 🎯',
  'rozet': 'Rozetler, başarılarınızı gösteren özel ödüllerdir! Farklı aktiviteleri tamamlayarak rozetler kazanabilirsiniz. Bazı rozetler çok nadir ve gizemlidir! 🏆 Rozetler sayfasına giderek tüm rozetleri görebilirsiniz.',
  'liderlik': 'Liderlik tablosunda yükselmek için düzenli olarak puan kazanmanız ve rozetler toplamanız gerekir. Haftalık ve aylık liderlik tablolarında yerinizi alabilirsiniz! Global ve Türkiye ligleri arasından seçim yapabilirsiniz. 📈',
  'ödül': 'Ödül mağazasından kazandığınız puanları kullanarak çeşitli hediyeler, indirim kuponları ve özel ödüller satın alabilirsiniz. Mağazaya gitmek için menüden "Ödül Mağazası" seçeneğini tıklayın! 🎁',
  'bağış': 'Bağış sistemi ile kazandığınız puanları sosyal sorumluluk projelerine bağışlayabilirsiniz. Fidan dikimi, su bağışı, kırtasiye bağışı gibi çeşitli projelere destek olabilirsiniz! 🌱',
  'hediye': 'Sürpriz hediye kutuları, farklı seviyelerde ödüller içeren özel kutulardır! Kazandığınız puanları kullanarak kutu açabilir ve sürpriz ödüller kazanabilirsiniz. Zaman bazlı bonuslar da var! 🎁✨',
  'görev': 'Günlük görevler Dashboard sayfanızda görünür. Her gün yeni görevler yüklenir ve tamamladığınızda ekstra puan kazanırsınız. Görevlerinizi takip etmeyi unutmayın! 🎯',
  'seviye': 'Seviyeniz, toplam puanınıza ve aktivite düzeyinize göre otomatik olarak artar. Daha yüksek seviyelerde daha fazla özellik ve ödül kilidi açılır! 🚀'
}

const AIAssistantPage = () => {
  const navigate = useNavigate()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Merhaba! 👋 Ben senin AI asistanın ve kişisel trainer\'ın! Size nasıl yardımcı olabilirim?',
      sender: 'ai',
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState('chat')
  
  // AI Trainer States
  const [aiTasks, setAiTasks] = useState<AITask[]>([])
  const [motivationMessages, setMotivationMessages] = useState<MotivationMessage[]>([])
  const [userLevel] = useState(12)
  const [totalXP] = useState(2450)
  const [nextLevelXP] = useState(3000)
  const [completedToday] = useState(3)
  const [weeklyGoal] = useState(15)
  
  // Mock user habits
  const mockUserHabits = {
    favoriteCategories: ['Cafe', 'Restoran', 'Alışveriş'],
    activeHours: [9, 10, 11, 12, 13, 18, 19, 20],
    averageScansPerWeek: 8,
    averageCommentsPerWeek: 5,
    preferredBusinessTypes: ['Starbucks', 'McDonald\'s', 'Nike'],
    activityStreak: 7,
    lastActive: new Date()
  }

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Generate AI Tasks
  useEffect(() => {
    generateAITasks()
    generateMotivationMessages()
  }, [])

  const generateAITasks = () => {
    const tasks: AITask[] = [
      {
        id: 'morning-scan',
        title: '☕ Sabah Kahvesi',
        description: 'Favori kafende check-in yap ve kahve fişini tarat!',
        category: 'scan',
        difficulty: 'easy',
        points: 50,
        deadline: new Date(Date.now() + 2 * 60 * 60 * 1000),
        progress: 0,
        target: 1,
        completed: false,
        icon: Coffee,
        priority: 10
      },
      {
        id: 'comment-boost',
        title: '💬 Yorum Kampanyonu',
        description: 'Bu hafta 5 detaylı yorum yap, ekstra puan kazan!',
        category: 'comment',
        difficulty: 'medium',
        points: 200,
        deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        progress: 2,
        target: 5,
        completed: false,
        icon: MessageSquare,
        priority: 9
      },
      {
        id: 'keep-streak',
        title: '🔥 Serini Koru',
        description: `${mockUserHabits.activityStreak} günlük serini koru! Bugün aktif ol.`,
        category: 'scan',
        difficulty: 'easy',
        points: mockUserHabits.activityStreak * 10,
        deadline: new Date(Date.now() + 12 * 60 * 60 * 1000),
        progress: 0,
        target: 1,
        completed: false,
        icon: Flame,
        priority: 10
      },
      {
        id: 'badge-hunter',
        title: '🏆 Rozet Avcısı',
        description: 'AR tarayıcı ile 2 yeni rozet keşfet',
        category: 'badge',
        difficulty: 'hard',
        points: 300,
        deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        progress: 0,
        target: 2,
        completed: false,
        icon: Trophy,
        priority: 7
      }
    ]
    setAiTasks(tasks)
  }

  const generateMotivationMessages = () => {
    const currentHour = new Date().getHours()
    const messages: MotivationMessage[] = []
    
    if (currentHour >= 6 && currentHour < 12) {
      messages.push({
        id: 'morning',
        text: 'Günaydın! 🌅 Harika bir gün seni bekliyor, hadi bugünün görevlerini tamamla!',
        type: 'encouragement',
        icon: '☀️',
        timestamp: new Date()
      })
    }
    
    if (mockUserHabits.activityStreak >= 7) {
      messages.push({
        id: 'streak',
        text: `Harika! 🔥 ${mockUserHabits.activityStreak} günlük serinle ateş gibisin! Devam et!`,
        type: 'achievement',
        icon: '🔥',
        timestamp: new Date()
      })
    }
    
    messages.push({
      id: 'tip',
      text: '💡 İpucu: Yeni yerler keşfetmek ekstra bonus puan kazandırır!',
      type: 'tip',
      icon: '💡',
      timestamp: new Date()
    })
    
    setMotivationMessages(messages)
  }

  const completeTask = (taskId: string) => {
    setAiTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, completed: true, progress: task.target }
        : task
    ))
  }

  const getDifficultyColor = (difficulty: AITask['difficulty']) => {
    switch (difficulty) {
      case 'easy': return 'success'
      case 'medium': return 'warning'
      case 'hard': return 'danger'
    }
  }

  const getCategoryColor = (category: AITask['category']) => {
    switch (category) {
      case 'scan': return 'from-blue-500 to-cyan-500'
      case 'comment': return 'from-indigo-500 to-blue-500'
      case 'visit': return 'from-green-500 to-emerald-500'
      case 'social': return 'from-orange-500 to-red-500'
      case 'badge': return 'from-yellow-500 to-orange-500'
    }
  }

  // Mesaj gönderme
  const handleSendMessage = (text?: string) => {
    const messageText = text || inputValue.trim()
    if (!messageText) return

    // Kullanıcı mesajı ekle
    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'user',
      timestamp: new Date()
    }
    setMessages(prev => [...prev, userMessage])
    setInputValue('')

    // AI yanıtını simüle et
    setIsTyping(true)
    setTimeout(() => {
      const category = selectedCategory || detectCategory(messageText)
      const aiResponse = aiResponses[category] || 'Üzgünüm, bu konuda size yardımcı olamıyorum. Lütfen hızlı sorulardan birini seçin veya daha spesifik bir soru sorun. 🤔'
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date(),
        category
      }
      setMessages(prev => [...prev, aiMessage])
      setIsTyping(false)
      setSelectedCategory(null)
    }, 1500)
  }

  // Kategori tespiti (basit bir implementasyon)
  const detectCategory = (text: string): string => {
    const lowerText = text.toLowerCase()
    if (lowerText.includes('puan') || lowerText.includes('kazanmak')) return 'puan'
    if (lowerText.includes('rozet') || lowerText.includes('badge')) return 'rozet'
    if (lowerText.includes('lider') || lowerText.includes('sıralama')) return 'liderlik'
    if (lowerText.includes('ödül') || lowerText.includes('mağaza')) return 'ödül'
    if (lowerText.includes('bağış') || lowerText.includes('sosyal')) return 'bağış'
    if (lowerText.includes('hediye') || lowerText.includes('kutu')) return 'hediye'
    if (lowerText.includes('görev') || lowerText.includes('task')) return 'görev'
    if (lowerText.includes('seviye') || lowerText.includes('level')) return 'seviye'
    return 'genel'
  }

  // Hızlı soru tıklama
  const handleQuickQuestion = (question: string, category: string) => {
    setSelectedCategory(category)
    handleSendMessage(question)
  }

  return (
    <NeoCharityWrapper>
      <AuroraScene />
      <Sidebar userType="customer" />
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <Header 
          title="🤖 AI Asistan & Trainer" 
          subtitle="Size yardımcı olmak ve kişisel görevler sunmak için buradayım!"
          userType="customer"
        />
        
        <main className="flex-1 overflow-y-auto p-6 relative bg-[#03040c]">
          <div className="max-w-7xl mx-auto space-y-6 relative z-10">
            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Button
                variant="bordered"
                className="border-white/20 text-white hover:bg-white/10 backdrop-blur-sm"
                startContent={<ArrowLeft className="w-4 h-4" />}
                onClick={() => navigate('/customer/dashboard')}
              >
                Dashboard'a Dön
              </Button>
            </motion.div>

            {/* Tabs */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="relative bg-black/40 border border-white/10 backdrop-blur-2xl">
                <CardBody className="p-0">
                  <Tabs 
                    selectedKey={activeTab}
                    onSelectionChange={(key) => setActiveTab(key as string)}
                    classNames={{
                      tabList: "w-full p-2",
                      cursor: "bg-gradient-to-r from-indigo-500 to-blue-500",
                      tab: "px-6",
                      tabContent: "group-data-[selected=true]:text-white"
                    }}
                  >
                    <Tab key="chat" title={
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4" />
                        <span>Sohbet</span>
                      </div>
                    } />
                    <Tab key="tasks" title={
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4" />
                        <span>Kişisel Görevler</span>
                        {aiTasks.filter(t => !t.completed).length > 0 && (
                          <Chip size="sm" className="bg-red-500 text-white">
                            {aiTasks.filter(t => !t.completed).length}
                          </Chip>
                        )}
                      </div>
                    } />
                    <Tab key="motivation" title={
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4" />
                        <span>Motivasyon</span>
                      </div>
                    } />
                  </Tabs>
                </CardBody>
              </Card>
            </motion.div>

            {/* Chat Tab */}
            {activeTab === 'chat' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="relative bg-black/40 border border-white/10 backdrop-blur-2xl shadow-[0_25px_80px_rgba(99,102,241,0.3)]">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-blue-500/10 to-slate-500/10" />
                <CardBody className="p-6 relative z-10">
                  {/* Chat Header */}
                  <div className="flex items-center gap-4 pb-4 border-b border-white/10">
                    <Avatar
                      icon={<Bot className="w-6 h-6" />}
                      className="bg-gradient-to-br from-indigo-500 to-blue-500"
                      size="lg"
                    />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold bg-gradient-to-r from-white via-indigo-200 to-blue-200 bg-clip-text text-transparent flex items-center gap-2">
                        AI Asistan & Trainer
                        <Chip size="sm" className="bg-gradient-to-r from-green-400 to-emerald-500 text-black font-semibold">Çevrimiçi</Chip>
                      </h3>
                      <p className="text-sm text-white/70">
                        Her zaman yanınızda, yardım ve kişisel görevler için hazır!
                      </p>
                    </div>
                  </div>

                  {/* Chat Messages */}
                  <ScrollShadow className="h-[500px] my-4">
                    <div className="space-y-4 pr-4">
                      <AnimatePresence>
                        {messages.map((message) => (
                          <motion.div
                            key={message.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className={`flex items-start gap-3 ${
                              message.sender === 'user' ? 'flex-row-reverse' : ''
                            }`}
                          >
                            {message.sender === 'ai' && (
                              <Avatar
                                icon={<Bot className="w-5 h-5" />}
                                className="bg-gradient-to-br from-indigo-500 to-blue-500 flex-shrink-0"
                                size="sm"
                              />
                            )}
                            
                            <div
                              className={`flex flex-col gap-1 max-w-[70%] ${
                                message.sender === 'user' ? 'items-end' : 'items-start'
                              }`}
                            >
                              <div
                                className={`rounded-2xl px-4 py-2 ${
                                  message.sender === 'user'
                                    ? 'bg-gradient-to-br from-indigo-500 to-blue-500 text-white'
                                    : 'bg-white/10 backdrop-blur-sm text-white border border-white/10'
                                }`}
                              >
                                <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                              </div>
                              <div className="flex items-center gap-2 px-2">
                                <span className="text-xs text-white/60">
                                  {message.timestamp.toLocaleTimeString('tr-TR', {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </span>
                                {message.sender === 'ai' && (
                                  <div className="flex gap-1">
                                    <Tooltip content="Yardımcı oldu">
                                      <Button
                                        isIconOnly
                                        size="sm"
                                        variant="light"
                                        className="h-5 w-5 min-w-5"
                                      >
                                        <ThumbsUp className="w-3 h-3" />
                                      </Button>
                                    </Tooltip>
                                    <Tooltip content="Yardımcı olmadı">
                                      <Button
                                        isIconOnly
                                        size="sm"
                                        variant="light"
                                        className="h-5 w-5 min-w-5"
                                      >
                                        <ThumbsDown className="w-3 h-3" />
                                      </Button>
                                    </Tooltip>
                                  </div>
                                )}
                              </div>
                            </div>

                            {message.sender === 'user' && (
                              <Avatar
                                name="U"
                                className="bg-gradient-to-br from-green-500 to-blue-500 flex-shrink-0"
                                size="sm"
                              />
                            )}
                          </motion.div>
                        ))}
                      </AnimatePresence>

                      {/* Typing Indicator */}
                      {isTyping && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex items-start gap-3"
                        >
                          <Avatar
                            icon={<Bot className="w-5 h-5" />}
                            className="bg-gradient-to-br from-indigo-500 to-blue-500"
                            size="sm"
                          />
                          <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-4 py-2 border border-white/10">
                            <div className="flex gap-1">
                              <span className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                              <span className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                              <span className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                          </div>
                        </motion.div>
                      )}

                      <div ref={messagesEndRef} />
                    </div>
                  </ScrollShadow>

                  {/* Input Area */}
                  <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <Input
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Mesajınızı yazın..."
                      size="lg"
                      classNames={{
                        input: "text-base text-white placeholder:text-white/50",
                        inputWrapper: "bg-white/10 backdrop-blur-sm border-white/10"
                      }}
                      endContent={
                        <Button
                          isIconOnly
                          onClick={() => handleSendMessage()}
                          isDisabled={!inputValue.trim()}
                          className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-[0_4px_20px_rgba(99,102,241,0.4)] hover:shadow-[0_6px_30px_rgba(99,102,241,0.6)] disabled:opacity-50"
                        >
                          <Send className="w-5 h-5" />
                        </Button>
                      }
                    />
                  </div>
                </CardBody>
              </Card>
            </motion.div>
            )}

            {/* Tasks Tab */}
            {activeTab === 'tasks' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Stats */}
                  <Card className="relative bg-black/40 border border-white/10 backdrop-blur-2xl lg:col-span-3">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-blue-500/10 to-slate-500/10" />
                    <CardBody className="p-6 relative z-10">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-white mb-1">Level {userLevel}</div>
                          <div className="text-sm text-white/70">Seviyen</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-white mb-1">{totalXP}</div>
                          <div className="text-sm text-white/70">Toplam XP</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-white mb-1">{completedToday}</div>
                          <div className="text-sm text-white/70">Bugün Tamamlanan</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-white mb-1">{weeklyGoal}</div>
                          <div className="text-sm text-white/70">Haftalık Hedef</div>
                        </div>
                      </div>
                      <Progress 
                        value={(totalXP / nextLevelXP) * 100} 
                        className="mt-4"
                        classNames={{
                          indicator: "bg-gradient-to-r from-indigo-500 to-blue-500"
                        }}
                      />
                    </CardBody>
                  </Card>

                  {/* Tasks List */}
                  <div className="lg:col-span-2 space-y-4">
                    {aiTasks.map((task) => {
                      const Icon = task.icon
                      return (
                        <Card key={task.id} className={`relative bg-black/40 border border-white/10 backdrop-blur-2xl ${task.completed ? 'opacity-60' : ''}`}>
                          <div className={`absolute inset-0 bg-gradient-to-br ${getCategoryColor(task.category)} opacity-10`} />
                          <CardBody className="p-4 relative z-10">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <Icon className="w-5 h-5 text-indigo-400" />
                                  <h4 className="font-bold text-white">{task.title}</h4>
                                  <Chip size="sm" color={getDifficultyColor(task.difficulty)}>
                                    {task.difficulty}
                                  </Chip>
                                </div>
                                <p className="text-sm text-white/70 mb-3">{task.description}</p>
                                <Progress 
                                  value={(task.progress / task.target) * 100} 
                                  className="mb-2"
                                  classNames={{
                                    indicator: `bg-gradient-to-r ${getCategoryColor(task.category)}`
                                  }}
                                />
                                <div className="flex items-center justify-between text-xs text-white/60">
                                  <span>{task.progress} / {task.target}</span>
                                  <span className="font-bold text-indigo-400">+{task.points} XP</span>
                                </div>
                              </div>
                              {!task.completed && (
                                <Button
                                  size="sm"
                                  color="primary"
                                  className="bg-gradient-to-r from-indigo-500 to-blue-500"
                                  onClick={() => completeTask(task.id)}
                                >
                                  <CheckCircle className="w-4 h-4" />
                                </Button>
                              )}
                            </div>
                          </CardBody>
                        </Card>
                      )
                    })}
                  </div>

                  {/* Motivation Messages */}
                  <div className="space-y-4">
                    <Card className="relative bg-black/40 border border-white/10 backdrop-blur-2xl">
                      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-blue-500/10" />
                      <CardBody className="p-4 relative z-10">
                        <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                          <Sparkles className="w-5 h-5 text-indigo-400" />
                          Motivasyon Mesajları
                        </h4>
                        <div className="space-y-3">
                          {motivationMessages.map((msg) => (
                            <div key={msg.id} className="bg-white/5 rounded-lg p-3 border border-white/10">
                              <div className="flex items-start gap-2">
                                <span className="text-xl">{msg.icon}</span>
                                <p className="text-sm text-white/90 flex-1">{msg.text}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardBody>
                    </Card>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Motivation Tab */}
            {activeTab === 'motivation' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="relative bg-black/40 border border-white/10 backdrop-blur-2xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-blue-500/10 to-slate-500/10" />
                  <CardBody className="p-6 relative z-10">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                      <Brain className="w-6 h-6 text-indigo-400" />
                      Motivasyon & İpuçları
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {motivationMessages.map((msg) => (
                        <Card key={msg.id} className="bg-white/5 border border-white/10">
                          <CardBody className="p-4">
                            <div className="flex items-start gap-3">
                              <span className="text-3xl">{msg.icon}</span>
                              <div className="flex-1">
                                <Chip size="sm" className="mb-2" color={
                                  msg.type === 'achievement' ? 'success' :
                                  msg.type === 'encouragement' ? 'primary' :
                                  msg.type === 'tip' ? 'warning' : 'default'
                                }>
                                  {msg.type === 'achievement' ? 'Başarı' :
                                   msg.type === 'encouragement' ? 'Teşvik' :
                                   msg.type === 'tip' ? 'İpucu' : 'Hatırlatma'}
                                </Chip>
                                <p className="text-white/90">{msg.text}</p>
                                <p className="text-xs text-white/50 mt-2">
                                  {msg.timestamp.toLocaleTimeString('tr-TR')}
                                </p>
                              </div>
                            </div>
                          </CardBody>
                        </Card>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            )}

            {/* Hızlı Sorular */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {activeTab === 'chat' && (
              <Card className="relative bg-black/40 border border-white/10 backdrop-blur-2xl shadow-[0_8px_32px_rgba(99,102,241,0.3)]">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-blue-500/10 to-slate-500/10" />
                <CardBody className="p-6 relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <Zap className="w-5 h-5 text-indigo-400" />
                    <h3 className="text-lg font-bold bg-gradient-to-r from-white via-indigo-200 to-blue-200 bg-clip-text text-transparent">
                      Hızlı Sorular
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                    {quickQuestions.map((q, index) => (
                      <motion.div
                        key={index}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          variant="bordered"
                          className="w-full h-auto py-3 px-4 flex flex-col items-start gap-2 border-white/20 text-white hover:bg-white/10 backdrop-blur-sm"
                          onClick={() => handleQuickQuestion(q.text, q.category)}
                        >
                          <q.icon className="w-5 h-5 text-indigo-400" />
                          <span className="text-sm text-left text-white/90">
                            {q.text}
                          </span>
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                </CardBody>
              </Card>
              )}
            </motion.div>

            {/* Bilgi Kartları */}
            {activeTab === 'chat' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="relative bg-black/40 border border-white/10 backdrop-blur-2xl shadow-[0_8px_32px_rgba(59,130,246,0.3)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10" />
                  <CardBody className="p-6 relative z-10">
                    <MessageSquare className="w-8 h-8 text-blue-400 mb-3" />
                    <h4 className="text-lg font-bold bg-gradient-to-r from-white via-blue-200 to-cyan-200 bg-clip-text text-transparent mb-2">
                      7/24 Destek
                    </h4>
                    <p className="text-sm text-white/70">
                      Her zaman yanınızdayım! Soru sormaktan çekinmeyin.
                    </p>
                  </CardBody>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="relative bg-black/40 border border-white/10 backdrop-blur-2xl shadow-[0_8px_32px_rgba(34,197,94,0.3)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10" />
                  <CardBody className="p-6 relative z-10">
                    <Sparkles className="w-8 h-8 text-green-400 mb-3" />
                    <h4 className="text-lg font-bold bg-gradient-to-r from-white via-green-200 to-emerald-200 bg-clip-text text-transparent mb-2">
                      Akıllı Yanıtlar
                    </h4>
                    <p className="text-sm text-white/70">
                      AI destekli yanıtlarla hızlı çözümler sunuyorum.
                    </p>
                  </CardBody>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="relative bg-black/40 border border-white/10 backdrop-blur-2xl shadow-[0_8px_32px_rgba(99,102,241,0.3)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-blue-500/10" />
                  <CardBody className="p-6 relative z-10">
                    <HelpCircle className="w-8 h-8 text-indigo-400 mb-3" />
                    <h4 className="text-lg font-bold bg-gradient-to-r from-white via-indigo-200 to-blue-200 bg-clip-text text-transparent mb-2">
                      Kolay Kullanım
                    </h4>
                    <p className="text-sm text-white/70">
                      Hızlı sorular ile kolayca yardım alabilirsiniz.
                    </p>
                  </CardBody>
                </Card>
              </motion.div>
            </div>
            )}
          </div>
        </main>
      </div>
    </NeoCharityWrapper>
  )
}

export default AIAssistantPage























