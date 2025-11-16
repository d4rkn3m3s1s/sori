import { motion } from 'framer-motion'
import { Card, CardBody, Button, Chip, Input, Avatar } from '@nextui-org/react'
import { Package, Plus, Search, Edit, Trash2, Star, TrendingUp } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

function ProductsPage() {
  const products = [
    { name: 'Premium Paket', price: 299, stock: 45, sales: 234, rating: 4.8, category: 'Dijital' },
    { name: 'Standard Paket', price: 149, stock: 78, sales: 567, rating: 4.6, category: 'Dijital' },
    { name: 'QR Kod Seti', price: 49, stock: 120, sales: 892, rating: 4.9, category: 'Fiziksel' },
    { name: 'AI Analiz Paketi', price: 399, stock: 23, sales: 145, rating: 4.7, category: 'Dijital' }
  ]

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Ürünler" subtitle="Ürün kataloğunu yönet" userType="dealer" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📦 Ürünler</h1>
              <Button startContent={<Plus className="w-4 h-4" />} color="primary">Yeni Ürün</Button>
            </div>

            <Input placeholder="Ürün ara..." startContent={<Search className="w-4 h-4" />} />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, index) => (
                <motion.div key={index} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }}>
                  <Card className="border-2 border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all">
                    <CardBody className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                          <Package className="w-6 h-6 text-white" />
                        </div>
                        <Chip size="sm" color="warning">{product.category}</Chip>
                      </div>

                      <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                      
                      <div className="flex items-center gap-1 mb-3">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="font-bold text-sm">{product.rating}</span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                        <div>
                          <p className="text-xs text-gray-500">Fiyat</p>
                          <p className="font-bold text-green-600">₺{product.price}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Stok</p>
                          <p className="font-bold text-blue-600">{product.stock}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Satış</p>
                          <p className="font-bold text-purple-600">{product.sales}</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" variant="bordered" className="flex-1" startContent={<Edit className="w-3 h-3" />}>Düzenle</Button>
                        <Button size="sm" color="danger" variant="light" isIconOnly><Trash2 className="w-4 h-4" /></Button>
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

export default ProductsPage







