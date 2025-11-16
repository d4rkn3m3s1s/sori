import { motion } from 'framer-motion'
import { Card, CardBody, Progress, Button, Chip } from '@nextui-org/react'
import { Target, Plus, CheckCircle, Clock, TrendingUp } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

function GoalsPage() {
  const goals = [
    { title: 'Aylık Satış Hedefi', target: 50000, current: 34200, unit: '₺', status: 'active', deadline: '30 Kasım' },
    { title: 'Yeni Müşteri Kazanımı', target: 100, current: 78, unit: 'kişi', status: 'active', deadline: '30 Kasım' },
    { title: 'Memnuniyet Skoru', target: 5.0, current: 4.8, unit: '⭐', status: 'active', deadline: '31 Aralık' },
    { title: 'Geri Bildirim Toplama', target: 1000, current: 847, unit: 'adet', status: 'active', deadline: '15 Aralık' }
  ]

  const kpis = [
    { name: 'Dönüşüm Oranı', value: '18%', target: '20%', status: 'warning' },
    { name: 'Müşteri Tutma', value: '89%', target: '85%', status: 'success' },
    { name: 'Ortalama Sepet', value: '₺267', target: '₺250', status: 'success' },
    { name: 'Yanıt Süresi', value: '2.3 saat', target: '< 3 saat', status: 'success' }
  ]

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Hedefler & KPI" subtitle="Performans hedefleri ve göstergeler" userType="dealer" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🎯 Hedefler & KPI</h1>
              <Button startContent={<Plus className="w-4 h-4" />} color="primary">Yeni Hedef</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {goals.map((goal, index) => (
                <motion.div key={index} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }}>
                  <Card className="border-2 border-purple-200 dark:border-purple-800 hover:shadow-xl transition-all">
                    <CardBody className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                            <Target className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold">{goal.title}</h3>
                            <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                              <Clock className="w-3 h-3" /> {goal.deadline}
                            </p>
                          </div>
                        </div>
                        <Chip size="sm" color="success">{goal.status}</Chip>
                      </div>

                      <div className="mb-3">
                        <div className="flex justify-between mb-2">
                          <span className="text-2xl font-bold text-purple-600">{goal.current.toLocaleString('tr-TR')} {goal.unit}</span>
                          <span className="text-sm text-gray-500">Hedef: {goal.target.toLocaleString('tr-TR')} {goal.unit}</span>
                        </div>
                        <Progress 
                          value={(goal.current / goal.target) * 100} 
                          color="secondary"
                          size="lg"
                          classNames={{
                            indicator: "bg-gradient-to-r from-purple-500 to-pink-500"
                          }}
                        />
                        <p className="text-right text-sm text-gray-500 mt-1">
                          %{Math.round((goal.current / goal.target) * 100)}
                        </p>
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>
              ))}
            </div>

            <Card className="border-2 border-blue-200 dark:border-blue-800">
              <CardBody className="p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-blue-500" />
                  KPI Göstergeleri
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {kpis.map((kpi, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + (index * 0.1) }}
                      className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border-2 border-blue-200 dark:border-blue-800"
                    >
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{kpi.name}</p>
                      <p className="text-2xl font-bold text-blue-600 mb-1">{kpi.value}</p>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-gray-500">Hedef: {kpi.target}</p>
                        <CheckCircle className={`w-4 h-4 ${kpi.status === 'success' ? 'text-green-500' : 'text-yellow-500'}`} />
                      </div>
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

export default GoalsPage







