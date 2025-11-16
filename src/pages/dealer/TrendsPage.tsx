import { motion } from 'framer-motion'
import { Card, CardBody, Chip, Progress } from '@nextui-org/react'
import { LineChart, TrendingUp, TrendingDown, Activity } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

function TrendsPage() {
  const trends = [
    { topic: 'AI & Otomasyon', growth: 45, sentiment: 'positive', volume: 2345 },
    { topic: 'Sürdürülebilirlik', growth: 32, sentiment: 'positive', volume: 1876 },
    { topic: 'Dijital Dönüşüm', growth: 28, sentiment: 'positive', volume: 3421 },
    { topic: 'E-Ticaret', growth: -5, sentiment: 'negative', volume: 987 },
    { topic: 'Sosyal Medya', growth: 18, sentiment: 'positive', volume: 4532 }
  ]

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Trend Analizi" subtitle="Pazar trendleri ve öngörüler" userType="dealer" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📈 Trend Analizi</h1>

            <div className="grid grid-cols-1 gap-4">
              {trends.map((trend, index) => (
                <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}>
                  <Card className="border-2 border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all">
                    <CardBody className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 bg-gradient-to-br ${trend.growth > 0 ? 'from-green-500 to-emerald-500' : 'from-red-500 to-pink-500'} rounded-xl flex items-center justify-center`}>
                            {trend.growth > 0 ? <TrendingUp className="w-6 h-6 text-white" /> : <TrendingDown className="w-6 h-6 text-white" />}
                          </div>
                          <div>
                            <h3 className="font-bold text-xl">{trend.topic}</h3>
                            <p className="text-sm text-gray-500">{trend.volume} bahsedilme</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Chip size="lg" color={trend.growth > 0 ? 'success' : 'danger'} variant="flat">
                            {trend.growth > 0 ? '+' : ''}{trend.growth}%
                          </Chip>
                        </div>
                      </div>
                      <Progress 
                        value={Math.abs(trend.growth)} 
                        color={trend.growth > 0 ? 'success' : 'danger'}
                        size="md"
                        className="mt-2"
                      />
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

export default TrendsPage







