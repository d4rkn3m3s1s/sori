import { motion } from 'framer-motion'
import { Card, CardBody, Button, Chip, Progress, Input } from '@nextui-org/react'
import { Phone, Plus, Send, Users, CheckCircle, Clock, TrendingUp } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

function SMSPage() {
  const campaigns = [
    { name: 'Sipariş Onayı', sent: 1234, delivered: 1198, pending: 36, status: 'active', deliveryRate: 97 },
    { name: 'Promosyon Kodu', sent: 2345, delivered: 2289, pending: 56, status: 'completed', deliveryRate: 98 },
    { name: 'Hatırlatma Mesajı', sent: 567, delivered: 545, pending: 22, status: 'active', deliveryRate: 96 }
  ]

  const stats = [
    { label: 'Toplam Gönderim', value: '4,146', icon: Phone, color: 'from-blue-500 to-cyan-500' },
    { label: 'Teslimat Oranı', value: '%97', icon: CheckCircle, color: 'from-green-500 to-emerald-500' },
    { label: 'Bekleyen', value: '114', icon: Clock, color: 'from-yellow-500 to-orange-500' },
    { label: 'Aktif Kampanya', value: '2', icon: TrendingUp, color: 'from-purple-500 to-pink-500' }
  ]

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="SMS Kampanyaları" subtitle="SMS pazarlama yönetimi" userType="dealer" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📱 SMS Kampanyaları</h1>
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

            <Card className="border-2 border-purple-200 dark:border-purple-800">
              <CardBody className="p-6">
                <h3 className="text-xl font-bold mb-4">Hızlı SMS Gönder</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Alıcı Sayısı" placeholder="0505 555 55 55" startContent={<Phone className="w-4 h-4" />} />
                  <Input label="Mesaj" placeholder="Mesajınızı yazın..." />
                </div>
                <Button color="primary" className="mt-4" startContent={<Send className="w-4 h-4" />}>
                  Gönder
                </Button>
              </CardBody>
            </Card>

            <div className="space-y-4">
              {campaigns.map((campaign, index) => (
                <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}>
                  <Card className="border-2 border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all">
                    <CardBody className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                            <Phone className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-xl">{campaign.name}</h3>
                            <p className="text-sm text-gray-500">{campaign.sent.toLocaleString('tr-TR')} alıcı</p>
                          </div>
                        </div>
                        <Chip color={campaign.status === 'active' ? 'success' : 'default'}>{campaign.status}</Chip>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-4">
                        <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                          <Send className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                          <p className="text-2xl font-bold text-blue-600">{campaign.sent}</p>
                          <p className="text-xs text-gray-500">Gönderildi</p>
                        </div>

                        <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                          <CheckCircle className="w-6 h-6 text-green-500 mx-auto mb-2" />
                          <p className="text-2xl font-bold text-green-600">{campaign.delivered}</p>
                          <p className="text-xs text-gray-500">Teslim Edildi</p>
                        </div>

                        <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl">
                          <Clock className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
                          <p className="text-2xl font-bold text-yellow-600">{campaign.pending}</p>
                          <p className="text-xs text-gray-500">Bekliyor</p>
                        </div>
                      </div>

                      <div className="mt-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Teslimat Oranı</span>
                          <span className="font-bold text-green-600">%{campaign.deliveryRate}</span>
                        </div>
                        <Progress value={campaign.deliveryRate} size="md" color="success" />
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

export default SMSPage


