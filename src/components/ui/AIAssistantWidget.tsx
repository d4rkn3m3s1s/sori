import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardBody, Button, Input, Avatar, Chip } from '@nextui-org/react'
import { Bot, Send, X, Sparkles, MessageCircle, TrendingUp, HelpCircle, Zap, ArrowRight } from 'lucide-react'

interface Message {
  id: number
  text: string
  sender: 'user' | 'ai'
  timestamp: Date
}

interface SuggestionQuestion {
  id: string
  text: string
  icon: any
  category: string
}

const suggestionQuestions: SuggestionQuestion[] = [
  { id: '1', text: 'Nasıl daha fazla rozet kazanabilirim?', icon: Sparkles, category: 'Rozetler' },
  { id: '2', text: 'Puan kazanmanın en hızlı yolu nedir?', icon: Zap, category: 'Puanlar' },
  { id: '3', text: 'VIP üyelik avantajları nelerdir?', icon: TrendingUp, category: 'VIP' },
  { id: '4', text: 'Geri bildirimlerimi nasıl yönetebilirim?', icon: MessageCircle, category: 'Feedback' },
  { id: '5', text: 'Yakınımdaki işletmeleri nasıl bulurum?', icon: HelpCircle, category: 'Keşif' },
]

const aiResponses: { [key: string]: string } = {
  '1': '🏆 Rozet kazanmak için düzenli olarak geri bildirim bırakın, günlük görevleri tamamlayın ve özel etkinliklere katılın. Her hafta yeni rozet fırsatları için bildirimleri açık tutun!',
  '2': '⚡ Puan kazanmanın en hızlı yolu: 1) Günlük geri bildirim bırakın (+50 puan), 2) Fotoğraf ekleyin (+25 puan), 3) Detaylı yorumlar yazın (+30 puan), 4) Streak\'inizi koruyun (bonus x2)!',
  '3': '👑 VIP üyelik ile: Sınırsız geri bildirim, öncelikli destek, özel rozetler, %30 indirim kuponları, reklamsız deneyim ve premium analitik raporlar sunuyoruz!',
  '4': '📊 Geri bildirimlerinizi "My Feedback" sayfasından görüntüleyebilir, filtre ekleyebilir ve işletme yanıtlarını takip edebilirsiniz. PDF olarak da indirebilirsiniz!',
  '5': '🗺️ "Yakınımdaki İşletmeler" bölümünden konumunuza göre filtreleme yapabilir, popüler mekanları keşfedebilir ve özel teklifleri görebilirsiniz!',
}

export function AIAssistantWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      text: 'Merhaba! 👋 Ben QRATEX AI Asistanınızım. Size nasıl yardımcı olabilirim?',
      sender: 'ai',
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = (message?: string) => {
    const textToSend = message || inputValue.trim()
    if (!textToSend) return

    // Add user message
    const userMessage: Message = {
      id: messages.length,
      text: textToSend,
      sender: 'user',
      timestamp: new Date()
    }
    setMessages(prev => [...prev, userMessage])
    setInputValue('')

    // Simulate AI typing
    setIsTyping(true)
    setTimeout(() => {
      // Find matching response or generic one
      const matchingSuggestion = suggestionQuestions.find(q => 
        q.text.toLowerCase() === textToSend.toLowerCase()
      )
      
      const aiText = matchingSuggestion 
        ? aiResponses[matchingSuggestion.id]
        : `🤖 Anladım! "${textToSend}" hakkında size yardımcı olmaya çalışayım. Aşağıdaki önerilerden birini seçebilir veya farklı bir soru sorabilirsiniz!`

      const aiMessage: Message = {
        id: messages.length + 1,
        text: aiText,
        sender: 'ai',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, aiMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleSuggestionClick = (question: SuggestionQuestion) => {
    handleSend(question.text)
  }

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <Button
              isIconOnly
              size="lg"
              className="w-16 h-16 bg-gradient-to-r from-qratex-cyan via-qratex-purple to-qratex-magenta text-white shadow-2xl shadow-qratex-purple/50 hover:scale-110 transition-transform"
              onPress={() => setIsOpen(true)}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Bot className="w-8 h-8" />
              </motion.div>
            </Button>
            
            {/* Notification Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 w-6 h-6 bg-qratex-magenta rounded-full flex items-center justify-center"
            >
              <Sparkles className="w-3 h-3 text-white" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-3rem)]"
          >
            <Card className="bg-white dark:bg-qratex-surface border-2 border-qratex-purple/30 shadow-2xl shadow-qratex-purple/20 overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-qratex-cyan via-qratex-purple to-qratex-magenta p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar
                      icon={<Bot className="w-6 h-6" />}
                      className="bg-white/20"
                    />
                    <div>
                      <h3 className="text-white font-bold text-lg">QRATEX AI</h3>
                      <p className="text-white/80 text-xs">Her zaman yanınızda ✨</p>
                    </div>
                  </div>
                  <Button
                    isIconOnly
                    size="sm"
                    variant="light"
                    className="text-white"
                    onPress={() => setIsOpen(false)}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <CardBody className="p-0">
                <div className="h-96 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                          message.sender === 'user'
                            ? 'bg-gradient-to-r from-qratex-cyan to-qratex-purple text-white'
                            : 'bg-gray-100 dark:bg-qratex-dark text-gray-900 dark:text-white'
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                        <p className={`text-xs mt-1 ${
                          message.sender === 'user' ? 'text-white/70' : 'text-gray-500 dark:text-white/50'
                        }`}>
                          {message.timestamp.toLocaleTimeString('tr-TR', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </p>
                      </div>
                    </motion.div>
                  ))}

                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start"
                    >
                      <div className="bg-gray-100 dark:bg-qratex-dark rounded-2xl px-4 py-2">
                        <div className="flex gap-1">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              className="w-2 h-2 bg-qratex-purple rounded-full"
                              animate={{ y: [0, -5, 0] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                {/* Suggestion Questions */}
                {messages.length <= 2 && (
                  <div className="px-4 pb-3 border-t border-gray-200 dark:border-white/10 pt-3">
                    <p className="text-xs text-gray-600 dark:text-white/60 mb-2 font-medium">
                      💡 Popüler Sorular:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {suggestionQuestions.slice(0, 3).map((question) => (
                        <Chip
                          key={question.id}
                          size="sm"
                          className="cursor-pointer bg-qratex-cyan/10 dark:bg-qratex-cyan/5 text-qratex-cyan dark:text-qratex-cyan hover:bg-qratex-cyan/20 transition-colors"
                          startContent={<question.icon className="w-3 h-3" />}
                          onClick={() => handleSuggestionClick(question)}
                        >
                          <span className="text-xs">{question.category}</span>
                        </Chip>
                      ))}
                    </div>
                  </div>
                )}

                {/* Input */}
                <div className="p-4 border-t border-gray-200 dark:border-white/10">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Mesajınızı yazın..."
                      value={inputValue}
                      onValueChange={setInputValue}
                      onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                      classNames={{
                        input: "text-sm",
                        inputWrapper: "bg-gray-100 dark:bg-qratex-dark border-none"
                      }}
                    />
                    <Button
                      isIconOnly
                      className="bg-gradient-to-r from-qratex-cyan to-qratex-purple text-white min-w-10"
                      onPress={() => handleSend()}
                      isDisabled={!inputValue.trim()}
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  {/* Quick Actions */}
                  <div className="flex gap-2 mt-2">
                    {suggestionQuestions.slice(0, 2).map((question) => (
                      <Button
                        key={question.id}
                        size="sm"
                        variant="flat"
                        className="text-xs bg-qratex-purple/10 text-qratex-purple hover:bg-qratex-purple/20"
                        startContent={<question.icon className="w-3 h-3" />}
                        endContent={<ArrowRight className="w-3 h-3" />}
                        onPress={() => handleSuggestionClick(question)}
                      >
                        {question.category}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardBody>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default AIAssistantWidget



