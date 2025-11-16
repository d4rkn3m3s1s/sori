import { motion } from 'framer-motion'
import { Card, CardBody, Button, Chip, Progress } from '@nextui-org/react'
import { Video, Play, Eye, Clock, TrendingUp, Users, ThumbsUp } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

function VideoAnalyticsPage() {
  const videos = [
    { title: 'Ürün Tanıtım Videosu', views: 12453, duration: '3:45', engagement: 78, likes: 892, avgWatch: '2:30' },
    { title: 'Müşteri Yorumları', views: 8934, duration: '5:20', engagement: 65, likes: 645, avgWatch: '3:15' },
    { title: 'Kullanım Kılavuzu', views: 6721, duration: '8:10', engagement: 82, likes: 534, avgWatch: '6:45' }
  ]

  const stats = [
    { label: 'Toplam Görüntülenme', value: '28,108', icon: Eye, color: 'from-blue-500 to-cyan-500' },
    { label: 'Ort. İzlenme Süresi', value: '4:10', icon: Clock, color: 'from-purple-500 to-pink-500' },
    { label: 'Etkileşim Oranı', value: '%75', icon: TrendingUp, color: 'from-green-500 to-emerald-500' },
    { label: 'Toplam Beğeni', value: '2,071', icon: ThumbsUp, color: 'from-yellow-500 to-orange-500' }
  ]

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Video Analitikleri" subtitle="Video performans metrikleri" userType="dealer" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📹 Video Analitikleri</h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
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

            <div className="space-y-4">
              {videos.map((video, index) => (
                <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}>
                  <Card className="border-2 border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all">
                    <CardBody className="p-6">
                      <div className="flex items-center gap-6">
                        <div className="w-32 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Play className="w-8 h-8 text-white" />
                        </div>

                        <div className="flex-1">
                          <h3 className="font-bold text-xl mb-2">{video.title}</h3>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Eye className="w-4 h-4" />
                              {video.views.toLocaleString('tr-TR')} görüntülenme
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {video.duration}
                            </span>
                            <span className="flex items-center gap-1">
                              <ThumbsUp className="w-4 h-4" />
                              {video.likes} beğeni
                            </span>
                          </div>
                        </div>

                        <div className="text-right flex-shrink-0">
                          <p className="text-sm text-gray-500 mb-1">Etkileşim Oranı</p>
                          <div className="flex items-center gap-2">
                            <Progress 
                              value={video.engagement} 
                              size="sm" 
                              className="w-24"
                              color="success"
                            />
                            <span className="font-bold text-green-600">%{video.engagement}</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-2">Ort. İzlenme: {video.avgWatch}</p>
                        </div>
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default VideoAnalyticsPage







