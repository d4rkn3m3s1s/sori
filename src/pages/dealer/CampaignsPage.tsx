import { motion } from 'framer-motion'
import { Card, CardBody, Button, Chip, Progress } from '@nextui-org/react'
import { Megaphone, Plus, TrendingUp, Users, Eye, Calendar } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

function CampaignsPage() {
  const campaigns = [
    { name: 'Yaz İndirimi 2025', status: 'active', reach: 2453, clicks: 847, conversion: 18, budget: 5000 },
    { name: 'Black Friday', status: 'scheduled', reach: 0, clicks: 0, conversion: 0, budget: 10000 },
    { name: 'Bahar Kampanyası', status: 'completed', reach: 3421, clicks: 1234, conversion: 24, budget: 7500 }
  ]

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Kampanyalar" subtitle="Pazarlama kampanyalarını yönet" userType="dealer" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📢 Kampanyalar</h1>
              <Button startContent={<Plus className="w-4 h-4" />} color="primary">Yeni Kampanya</Button>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {campaigns.map((campaign, index) => (
                <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}>
                  <Card className="border-2 border-gray-200 dark:border-gray-700">
                    <CardBody className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold">{campaign.name}</h3>
                          <Chip size="sm" color={campaign.status === 'active' ? 'success' : campaign.status === 'scheduled' ? 'warning' : 'default'} className="mt-2">
                            {campaign.status}
                          </Chip>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500">Bütçe</p>
                          <p className="text-2xl font-bold text-green-600">₺{campaign.budget.toLocaleString('tr-TR')}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mt-4">
                        <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <Users className="w-5 h-5 text-blue-500 mx-auto mb-1" />
                          <p className="text-2xl font-bold text-blue-600">{campaign.reach}</p>
                          <p className="text-xs text-gray-500">Erişim</p>
                        </div>
                        <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                          <Eye className="w-5 h-5 text-purple-500 mx-auto mb-1" />
                          <p className="text-2xl font-bold text-purple-600">{campaign.clicks}</p>
                          <p className="text-xs text-gray-500">Tıklama</p>
                        </div>
                        <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                          <TrendingUp className="w-5 h-5 text-green-500 mx-auto mb-1" />
                          <p className="text-2xl font-bold text-green-600">%{campaign.conversion}</p>
                          <p className="text-xs text-gray-500">Dönüşüm</p>
                        </div>
                      </div>

                      {campaign.status === 'active' && (
                        <Progress value={campaign.conversion} className="mt-4" color="success" />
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

export default CampaignsPage







