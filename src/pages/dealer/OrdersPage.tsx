import { motion } from 'framer-motion'
import { Card, CardBody, Button, Chip, Input } from '@nextui-org/react'
import { ShoppingCart, Search, Eye, CheckCircle, Clock, XCircle } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

function OrdersPage() {
  const orders = [
    { id: '#ORD-2345', customer: 'Ahmet Yılmaz', date: '2025-11-01', amount: 299, status: 'completed', items: 3 },
    { id: '#ORD-2346', customer: 'Ayşe Demir', date: '2025-11-01', amount: 149, status: 'pending', items: 1 },
    { id: '#ORD-2347', customer: 'Mehmet Kaya', date: '2025-10-31', amount: 49, status: 'processing', items: 2 },
    { id: '#ORD-2348', customer: 'Fatma Öz', date: '2025-10-31', amount: 399, status: 'cancelled', items: 4 }
  ]

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'completed': return 'success'
      case 'pending': return 'warning'
      case 'processing': return 'primary'
      case 'cancelled': return 'danger'
      default: return 'default'
    }
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />
      case 'pending': return <Clock className="w-4 h-4" />
      case 'processing': return <Clock className="w-4 h-4" />
      case 'cancelled': return <XCircle className="w-4 h-4" />
      default: return null
    }
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Siparişler" subtitle="Sipariş yönetimi" userType="dealer" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🛒 Siparişler</h1>
            </div>

            <Input placeholder="Sipariş ara..." startContent={<Search className="w-4 h-4" />} />

            <div className="space-y-4">
              {orders.map((order, index) => (
                <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }}>
                  <Card className="border-2 border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all">
                    <CardBody className="p-6">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                            <ShoppingCart className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg">{order.id}</h3>
                            <p className="text-sm text-gray-500">{order.customer}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <p className="text-xs text-gray-500">Tarih</p>
                            <p className="font-semibold">{order.date}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-500">Ürün</p>
                            <p className="font-semibold">{order.items} adet</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-500">Tutar</p>
                            <p className="text-xl font-bold text-green-600">₺{order.amount}</p>
                          </div>
                          <Chip 
                            startContent={getStatusIcon(order.status)}
                            color={getStatusColor(order.status)}
                            size="lg"
                          >
                            {order.status}
                          </Chip>
                          <Button isIconOnly variant="light" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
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

export default OrdersPage







