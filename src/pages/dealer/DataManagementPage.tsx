import { motion } from 'framer-motion'
import { Card, CardBody, Button, Chip, Progress } from '@nextui-org/react'
import { Database, Download, Upload, Trash2, HardDrive, Cloud, Shield } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

function DataManagementPage() {
  const storageData = [
    { type: 'Geri Bildirimler', size: '2.4 GB', percentage: 45, color: 'from-blue-500 to-cyan-500' },
    { type: 'Medya Dosyaları', size: '1.8 GB', percentage: 34, color: 'from-purple-500 to-pink-500' },
    { type: 'Raporlar', size: '750 MB', percentage: 14, color: 'from-green-500 to-emerald-500' },
    { type: 'Diğer', size: '370 MB', percentage: 7, color: 'from-yellow-500 to-orange-500' }
  ]

  const backups = [
    { date: '2025-11-01 03:00', size: '5.3 GB', status: 'completed', type: 'Otomatik' },
    { date: '2025-10-31 03:00', size: '5.1 GB', status: 'completed', type: 'Otomatik' },
    { date: '2025-10-30 15:30', size: '5.2 GB', status: 'completed', type: 'Manuel' }
  ]

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Veri Yönetimi" subtitle="Verileri yönet ve yedekle" userType="dealer" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">💾 Veri Yönetimi</h1>
              <div className="flex gap-2">
                <Button startContent={<Upload className="w-4 h-4" />} variant="bordered">İçe Aktar</Button>
                <Button startContent={<Download className="w-4 h-4" />} color="primary">Dışa Aktar</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-2 border-blue-200 dark:border-blue-800 col-span-2">
                <CardBody className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <HardDrive className="w-6 h-6 text-blue-500" />
                    <h3 className="text-xl font-bold">Depolama Kullanımı</h3>
                  </div>

                  <div className="space-y-4">
                    {storageData.map((data, index) => (
                      <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold">{data.type}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-500">{data.size}</span>
                            <span className="font-bold text-blue-600">%{data.percentage}</span>
                          </div>
                        </div>
                        <Progress 
                          value={data.percentage}
                          size="md"
                          classNames={{
                            indicator: `bg-gradient-to-r ${data.color}`
                          }}
                        />
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Toplam Kullanım</p>
                        <p className="text-3xl font-bold text-blue-600">5.32 GB</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Kalan Alan</p>
                        <p className="text-3xl font-bold text-green-600">44.68 GB</p>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>

              <Card className="border-2 border-purple-200 dark:border-purple-800">
                <CardBody className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Shield className="w-6 h-6 text-purple-500" />
                    <h3 className="text-lg font-bold">Güvenlik</h3>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <p className="font-bold text-sm">Otomatik Yedekleme</p>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Her gün 03:00</p>
                    </div>

                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <Cloud className="w-4 h-4 text-blue-500" />
                        <p className="font-bold text-sm">Bulut Senkronizasyonu</p>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Aktif</p>
                    </div>

                    <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className="w-4 h-4 text-purple-500" />
                        <p className="font-bold text-sm">Şifreleme</p>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">256-bit AES</p>
                    </div>
                  </div>

                  <Button color="danger" variant="flat" className="w-full mt-4" startContent={<Trash2 className="w-4 h-4" />}>
                    Tüm Verileri Temizle
                  </Button>
                </CardBody>
              </Card>
            </div>

            <Card className="border-2 border-green-200 dark:border-green-800">
              <CardBody className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <Database className="w-6 h-6 text-green-500" />
                    <h3 className="text-xl font-bold">Yedekleme Geçmişi</h3>
                  </div>
                  <Button color="success" startContent={<Database className="w-4 h-4" />}>
                    Şimdi Yedekle
                  </Button>
                </div>

                <div className="space-y-3">
                  {backups.map((backup, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                          <Database className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold">{backup.date}</p>
                          <p className="text-sm text-gray-500">{backup.type} Yedekleme</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-bold text-green-600">{backup.size}</span>
                        <Chip color="success" size="sm">{backup.status}</Chip>
                        <Button isIconOnly size="sm" variant="light">
                          <Download className="w-4 h-4" />
                        </Button>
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

export default DataManagementPage







