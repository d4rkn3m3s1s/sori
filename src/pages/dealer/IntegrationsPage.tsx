import { motion } from 'framer-motion'
import { Card, CardBody, Button, Chip, Switch } from '@nextui-org/react'
import { Plug, Check, X, ExternalLink } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

function IntegrationsPage() {
  const integrations = [
    { 
      name: 'Google Analytics', 
      description: 'Web analitik ve raporlama', 
      status: 'connected', 
      icon: '📊',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      name: 'Stripe', 
      description: 'Ödeme işlemleri', 
      status: 'connected', 
      icon: '💳',
      color: 'from-purple-500 to-pink-500'
    },
    { 
      name: 'Mailchimp', 
      description: 'E-posta pazarlama', 
      status: 'disconnected', 
      icon: '📧',
      color: 'from-yellow-500 to-orange-500'
    },
    { 
      name: 'Slack', 
      description: 'Takım iletişimi', 
      status: 'connected', 
      icon: '💬',
      color: 'from-green-500 to-emerald-500'
    },
    { 
      name: 'Zapier', 
      description: 'Otomasyon platformu', 
      status: 'disconnected', 
      icon: '⚡',
      color: 'from-red-500 to-pink-500'
    },
    { 
      name: 'Salesforce', 
      description: 'CRM entegrasyonu', 
      status: 'disconnected', 
      icon: '☁️',
      color: 'from-indigo-500 to-purple-500'
    }
  ]

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Entegrasyonlar" subtitle="Üçüncü parti entegrasyonlar" userType="dealer" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔌 Entegrasyonlar</h1>
              <Chip size="lg" color="success" variant="flat">
                {integrations.filter(i => i.status === 'connected').length} / {integrations.length} Aktif
              </Chip>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {integrations.map((integration, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="border-2 border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all h-full">
                    <CardBody className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-16 h-16 bg-gradient-to-br ${integration.color} rounded-2xl flex items-center justify-center text-3xl shadow-lg`}>
                          {integration.icon}
                        </div>
                        <Switch 
                          isSelected={integration.status === 'connected'} 
                          color="success"
                          size="sm"
                        />
                      </div>

                      <h3 className="font-bold text-xl mb-2">{integration.name}</h3>
                      <p className="text-sm text-gray-500 mb-4">{integration.description}</p>

                      <div className="flex items-center justify-between">
                        <Chip 
                          size="sm" 
                          color={integration.status === 'connected' ? 'success' : 'default'}
                          startContent={integration.status === 'connected' ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                        >
                          {integration.status === 'connected' ? 'Bağlı' : 'Bağlı Değil'}
                        </Chip>
                        <Button 
                          size="sm" 
                          variant="light" 
                          isIconOnly
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>

                      {integration.status === 'connected' ? (
                        <Button 
                          color="danger" 
                          variant="flat" 
                          className="w-full mt-4"
                          size="sm"
                        >
                          Bağlantıyı Kes
                        </Button>
                      ) : (
                        <Button 
                          color="primary" 
                          className="w-full mt-4"
                          size="sm"
                          startContent={<Plug className="w-4 h-4" />}
                        >
                          Bağlan
                        </Button>
                      )}
                    </CardBody>
                  </Card>
                </motion.div>
              ))}
            </div>

            <Card className="border-2 border-blue-200 dark:border-blue-800">
              <CardBody className="p-6">
                <h3 className="text-xl font-bold mb-4">API Erişimi</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">API Key</p>
                    <code className="text-sm font-mono bg-white dark:bg-gray-800 p-2 rounded block">
                      sk_live_xxxxxxxxxxxxxxxxxxxx
                    </code>
                  </div>
                  <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Webhook URL</p>
                    <code className="text-sm font-mono bg-white dark:bg-gray-800 p-2 rounded block">
                      https://api.sori.com/webhook
                    </code>
                  </div>
                </div>
                <Button color="primary" className="mt-4">Yeni API Key Oluştur</Button>
              </CardBody>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}

export default IntegrationsPage







