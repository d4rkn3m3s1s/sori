import { motion } from 'framer-motion'
import { Card, CardBody, Button, Chip, Progress } from '@nextui-org/react'
import { Wallet, CreditCard, DollarSign, TrendingUp, Download, Calendar } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

function PaymentsPage() {
  const payments = [
    { date: '2025-11-01', amount: 2500, method: 'Kredi Kartı', status: 'completed', invoice: '#INV-2345' },
    { date: '2025-10-25', amount: 1800, method: 'Banka Transferi', status: 'completed', invoice: '#INV-2344' },
    { date: '2025-10-20', amount: 3200, method: 'Kredi Kartı', status: 'completed', invoice: '#INV-2343' },
    { date: '2025-10-15', amount: 1500, method: 'PayPal', status: 'pending', invoice: '#INV-2342' }
  ]

  const stats = [
    { label: 'Bugün', value: '₺2,500', icon: Calendar, color: 'from-blue-500 to-cyan-500' },
    { label: 'Bu Hafta', value: '₺12,300', icon: TrendingUp, color: 'from-green-500 to-emerald-500' },
    { label: 'Bu Ay', value: '₺45,600', icon: Wallet, color: 'from-purple-500 to-pink-500' },
    { label: 'Toplam', value: '₺342,000', icon: DollarSign, color: 'from-yellow-500 to-orange-500' }
  ]

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Ödemeler" subtitle="Ödeme geçmişi ve finans" userType="dealer" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">💳 Ödemeler</h1>
              <Button startContent={<Download className="w-4 h-4" />} color="primary">Rapor İndir</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                  <Card className={`bg-gradient-to-br ${stat.color} border-0`}>
                    <CardBody className="p-6 text-white">
                      <stat.icon className="w-8 h-8 mb-2 opacity-80" />
                      <p className="text-sm opacity-90">{stat.label}</p>
                      <p className="text-3xl font-bold mt-1">{stat.value}</p>
                    </CardBody>
                  </Card>
                </motion.div>
              ))}
            </div>

            <Card className="border-2 border-gray-200 dark:border-gray-700">
              <CardBody className="p-6">
                <h3 className="text-xl font-bold mb-4">Son Ödemeler</h3>
                <div className="space-y-3">
                  {payments.map((payment, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:shadow-md transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                          <CreditCard className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold">{payment.invoice}</p>
                          <p className="text-sm text-gray-500">{payment.method}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm text-gray-500">{payment.date}</p>
                          <p className="text-xl font-bold text-green-600">₺{payment.amount.toLocaleString('tr-TR')}</p>
                        </div>
                        <Chip color={payment.status === 'completed' ? 'success' : 'warning'} size="sm">
                          {payment.status}
                        </Chip>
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

export default PaymentsPage







