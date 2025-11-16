import { motion } from 'framer-motion'
import { Card, CardBody, Button, Chip, Progress } from '@nextui-org/react'
import { Mail, Plus, Send, Users, Eye, MousePointer, TrendingUp } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

function EmailCampaignsPage() {
  const campaigns = [
    { name: 'Hoş Geldin E-postası', sent: 1234, opened: 987, clicked: 456, status: 'active', openRate: 80, clickRate: 37 },
    { name: 'Haftalık Bülten', sent: 2345, opened: 1678, clicked: 789, status: 'active', openRate: 72, clickRate: 34 },
    { name: 'Promosyon Bildirimi', sent: 3421, opened: 2134, clicked: 1023, status: 'completed', openRate: 62, clickRate: 30 }
  ]

  const stats = [
    { label: 'Toplam Gönderim', value: '7,000', icon: Mail, color: 'from-blue-500 to-cyan-500' },
    { label: 'Açılma Oranı', value: '%71', icon: Eye, color: 'from-purple-500 to-pink-500' },
    { label: 'Tıklama Oranı', value: '%33', icon: MousePointer, color: 'from-green-500 to-emerald-500' },
    { label: 'Aktif Abone', value: '4,234', icon: Users, color: 'from-yellow-500 to-orange-500' }
  ]

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="E-posta Kampanyaları" subtitle="E-posta pazarlama yönetimi" userType="dealer" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📧 E-posta Kampanyaları</h1>
              <Button startContent={<Plus className="w-4 h-4" />} color="primary">Yeni Kampanya</Button>
            </div>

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
              {campaigns.map((campaign, index) => (
                <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}>
                  <Card className="border-2 border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all">
                    <CardBody className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                            <Mail className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-xl">{campaign.name}</h3>
                            <p className="text-sm text-gray-500">{campaign.sent.toLocaleString('tr-TR')} alıcı</p>
                          </div>
                        </div>
                        <Chip color={campaign.status === 'active' ? 'success' : 'default'}>{campaign.status}</Chip>
                      </div>

                      <div className="grid grid-cols-3 gap-6 mt-4">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Gönderildi</span>
                            <Send className="w-4 h-4 text-blue-500" />
                          </div>
                          <p className="text-2xl font-bold text-blue-600">{campaign.sent.toLocaleString('tr-TR')}</p>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Açıldı</span>
                            <Eye className="w-4 h-4 text-purple-500" />
                          </div>
                          <p className="text-2xl font-bold text-purple-600">{campaign.opened.toLocaleString('tr-TR')}</p>
                          <Progress value={campaign.openRate} size="sm" className="mt-2" color="secondary" />
                          <p className="text-xs text-gray-500 mt-1">%{campaign.openRate} açılma oranı</p>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Tıklandı</span>
                            <MousePointer className="w-4 h-4 text-green-500" />
                          </div>
                          <p className="text-2xl font-bold text-green-600">{campaign.clicked.toLocaleString('tr-TR')}</p>
                          <Progress value={campaign.clickRate} size="sm" className="mt-2" color="success" />
                          <p className="text-xs text-gray-500 mt-1">%{campaign.clickRate} tıklama oranı</p>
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

export default EmailCampaignsPage







