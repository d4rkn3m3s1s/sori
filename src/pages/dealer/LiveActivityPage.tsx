import { motion } from 'framer-motion'
import { Card, CardBody, Chip, Avatar } from '@nextui-org/react'
import { Activity, Users, Eye, MessageSquare, ShoppingCart, TrendingUp } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import { useState, useEffect } from 'react'

function LiveActivityPage() {
  const [activities, setActivities] = useState([
    { user: 'Ahmet Y.', action: 'Yeni geri bildirim gönderdi', time: 'Az önce', type: 'feedback', avatar: '/images/avatar/AVATAR ERKEK 1.svg' },
    { user: 'Ayşe D.', action: 'Sipariş verdi (₺299)', time: '2 dk önce', type: 'order', avatar: '/images/avatar/AVATAR KADIN 2.svg' },
    { user: 'Mehmet K.', action: 'Profil fotoğrafı güncelledi', time: '5 dk önce', type: 'profile', avatar: '/images/avatar/AVATAR ERKEK 3.svg' }
  ])

  const stats = [
    { label: 'Şu An Aktif', value: '234', icon: Users, color: 'from-green-500 to-emerald-500' },
    { label: 'Sayfa Görüntüleme', value: '1,847', icon: Eye, color: 'from-blue-500 to-cyan-500' },
    { label: 'Aktif Sohbet', value: '12', icon: MessageSquare, color: 'from-purple-500 to-pink-500' },
    { label: 'Sepette Ürün', value: '45', icon: ShoppingCart, color: 'from-yellow-500 to-orange-500' }
  ]

  // Simüle edilmiş canlı aktivite
  useEffect(() => {
    const interval = setInterval(() => {
      const newActivity = {
        user: ['Fatma Ö.', 'Can T.', 'Zeynep A.', 'Burak S.'][Math.floor(Math.random() * 4)],
        action: ['Yeni yorum yaptı', 'QR kod taradı', 'İnceleme ekledi', 'Sayfa ziyaret etti'][Math.floor(Math.random() * 4)],
        time: 'Az önce',
        type: ['feedback', 'qr', 'review', 'visit'][Math.floor(Math.random() * 4)],
        avatar: ['/images/avatar/AVATAR KADIN 4.svg', '/images/avatar/AVATAR ERKEK 1.svg', '/images/avatar/AVATAR KADIN 2.svg', '/images/avatar/AVATAR ERKEK 3.svg'][Math.floor(Math.random() * 4)]
      }
      setActivities(prev => [newActivity, ...prev.slice(0, 19)])
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Canlı Aktivite" subtitle="Gerçek zamanlı kullanıcı aktiviteleri" userType="dealer" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">⚡ Canlı Aktivite</h1>
              <div className="flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-bold text-green-600">LIVE</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div key={index} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }}>
                  <Card className={`bg-gradient-to-br ${stat.color} border-0`}>
                    <CardBody className="p-6 text-white">
                      <stat.icon className="w-8 h-8 mb-2 opacity-80" />
                      <p className="text-sm opacity-90">{stat.label}</p>
                      <p className="text-4xl font-bold mt-1">{stat.value}</p>
                    </CardBody>
                  </Card>
                </motion.div>
              ))}
            </div>

            <Card className="border-2 border-gray-200 dark:border-gray-700">
              <CardBody className="p-6">
                <h3 className="text-xl font-bold mb-4">Aktivite Akışı</h3>
                <div className="space-y-2 max-h-[600px] overflow-y-auto">
                  {activities.map((activity, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl hover:shadow-md transition-all"
                    >
                      <Avatar src={activity.avatar} size="sm" className="border-2 border-purple-300" />
                      <div className="flex-1">
                        <p className="text-sm"><span className="font-bold">{activity.user}</span> {activity.action}</p>
                      </div>
                      <span className="text-xs text-gray-500">{activity.time}</span>
                      <Chip size="sm" variant="flat">{activity.type}</Chip>
                    </motion.div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}

export default LiveActivityPage







