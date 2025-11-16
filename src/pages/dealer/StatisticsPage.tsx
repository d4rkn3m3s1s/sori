import { motion } from 'framer-motion'
import { Card, CardBody, Progress, Chip, Button } from '@nextui-org/react'
import { BarChart3, TrendingUp, Users, Star, Download, Calendar, Filter, PieChart, Activity } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

function StatisticsPage() {
  const stats = [
    { label: 'Toplam Kullanıcı', value: '1,234', change: '+12%', color: 'from-blue-500 to-cyan-500' },
    { label: 'Aktif Kullanıcı', value: '847', change: '+8%', color: 'from-green-500 to-emerald-500' },
    { label: 'Geri Bildirim', value: '2,847', change: '+18%', color: 'from-purple-500 to-pink-500' },
    { label: 'Memnuniyet', value: '4.8/5', change: '+0.3', color: 'from-yellow-500 to-orange-500' }
  ]

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="İstatistikler" subtitle="Detaylı istatistik ve metrikler" userType="dealer" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📊 İstatistikler</h1>
              <div className="flex gap-2">
                <Button startContent={<Filter className="w-4 h-4" />} variant="bordered">Filtrele</Button>
                <Button startContent={<Download className="w-4 h-4" />} color="primary">Rapor İndir</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                  <Card className={`bg-gradient-to-br ${stat.color} border-0`}>
                    <CardBody className="p-6 text-white">
                      <p className="text-sm opacity-90">{stat.label}</p>
                      <p className="text-4xl font-bold my-2">{stat.value}</p>
                      <Chip size="sm" className="bg-white/20 text-white">{stat.change}</Chip>
                    </CardBody>
                  </Card>
                </motion.div>
              ))}
            </div>

            <Card className="border-2 border-gray-200 dark:border-gray-700">
              <CardBody className="p-6">
                <h3 className="text-xl font-bold mb-4">Aylık Performans Trendi</h3>
                <div className="h-64 flex items-end justify-between gap-2">
                  {[65, 78, 82, 75, 88, 92, 85, 95, 90, 98, 100, 105].map((val, i) => (
                    <div key={i} className="flex-1 bg-gradient-to-t from-purple-500 to-pink-500 rounded-t-lg" style={{ height: `${val}%` }} />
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

export default StatisticsPage







