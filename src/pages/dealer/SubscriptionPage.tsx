import { motion } from 'framer-motion'
import { Card, CardBody, Button, Chip, Progress } from '@nextui-org/react'
import { Crown, Check, Zap, Star, TrendingUp, Calendar, CreditCard } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

function SubscriptionPage() {
  const plans = [
    {
      name: 'Basic',
      price: 99,
      features: ['1,000 geri bildirim/ay', '2 kullanıcı', 'Temel raporlar', 'E-posta desteği'],
      current: false,
      color: 'from-gray-400 to-gray-600'
    },
    {
      name: 'Premium',
      price: 299,
      features: ['10,000 geri bildirim/ay', '10 kullanıcı', 'Gelişmiş AI analiz', 'Öncelikli destek', 'API erişimi'],
      current: true,
      color: 'from-purple-500 to-pink-500',
      popular: true
    },
    {
      name: 'Enterprise',
      price: 999,
      features: ['Sınırsız geri bildirim', 'Sınırsız kullanıcı', 'Özel AI modelleri', '7/24 destek', 'Özel entegrasyon'],
      current: false,
      color: 'from-yellow-500 to-orange-500'
    }
  ]

  const usage = [
    { label: 'Geri Bildirim', used: 2847, total: 10000, percentage: 28 },
    { label: 'Kullanıcılar', used: 5, total: 10, percentage: 50 },
    { label: 'Depolama', used: 5.3, total: 50, percentage: 11, unit: 'GB' }
  ]

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Abonelik" subtitle="Plan ve faturalandırma" userType="dealer" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👑 Abonelik Yönetimi</h1>

            <Card className="border-2 border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardBody className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                      <Crown className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">Premium Plan</h3>
                      <p className="text-gray-600 dark:text-gray-400">Aktif abonelik</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-4xl font-bold text-purple-600">₺299</p>
                    <p className="text-sm text-gray-500">/ay</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-purple-500" />
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Yenileme Tarihi</p>
                      <p className="font-bold">30 Kasım 2025</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-purple-500" />
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Ödeme Yöntemi</p>
                      <p className="font-bold">•••• 4242</p>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>

            <Card className="border-2 border-blue-200 dark:border-blue-800">
              <CardBody className="p-6">
                <h3 className="text-xl font-bold mb-6">Kullanım İstatistikleri</h3>
                <div className="space-y-6">
                  {usage.map((item, index) => (
                    <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">{item.label}</span>
                        <span className="text-sm text-gray-500">
                          {item.used.toLocaleString('tr-TR')}{item.unit || ''} / {item.total.toLocaleString('tr-TR')}{item.unit || ''}
                        </span>
                      </div>
                      <Progress value={item.percentage} size="lg" color={item.percentage > 80 ? 'danger' : 'primary'} />
                      <p className="text-xs text-gray-500 mt-1 text-right">%{item.percentage} kullanıldı</p>
                    </motion.div>
                  ))}
                </div>
              </CardBody>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plans.map((plan, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                  <Card className={`border-2 ${plan.current ? 'border-purple-500 shadow-2xl' : 'border-gray-200 dark:border-gray-700'} h-full relative`}>
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <Chip color="secondary" startContent={<Star className="w-3 h-3" />}>
                          Popüler
                        </Chip>
                      </div>
                    )}
                    <CardBody className="p-6">
                      <div className={`w-12 h-12 bg-gradient-to-br ${plan.color} rounded-xl flex items-center justify-center mb-4`}>
                        {plan.name === 'Premium' ? <Crown className="w-6 h-6 text-white" /> : <Zap className="w-6 h-6 text-white" />}
                      </div>
                      
                      <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                      <div className="mb-4">
                        <span className="text-4xl font-bold">₺{plan.price}</span>
                        <span className="text-gray-500">/ay</span>
                      </div>

                      <ul className="space-y-3 mb-6">
                        {plan.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm">
                            <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {plan.current ? (
                        <Button color="success" variant="flat" className="w-full" disabled>
                          <Check className="w-4 h-4 mr-2" />
                          Mevcut Plan
                        </Button>
                      ) : (
                        <Button 
                          color={plan.name === 'Enterprise' ? 'warning' : 'primary'} 
                          className="w-full"
                          startContent={<TrendingUp className="w-4 h-4" />}
                        >
                          {plan.price > 299 ? 'Yükselt' : 'Düşür'}
                        </Button>
                      )}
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

export default SubscriptionPage







