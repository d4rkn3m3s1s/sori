import { motion } from 'framer-motion'
import { Card, CardBody, Avatar, Button, Chip, Input } from '@nextui-org/react'
import { Users, Mail, Phone, Shield, Plus, Search, MoreVertical } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

function TeamPage() {
  const teamMembers = [
    { name: 'Ahmet Yılmaz', role: 'Admin', email: 'ahmet@company.com', avatar: '/images/avatar/AVATAR ERKEK 1.svg', status: 'active' },
    { name: 'Ayşe Demir', role: 'Manager', email: 'ayse@company.com', avatar: '/images/avatar/AVATAR KADIN 2.svg', status: 'active' },
    { name: 'Mehmet Kaya', role: 'Support', email: 'mehmet@company.com', avatar: '/images/avatar/AVATAR ERKEK 3.svg', status: 'active' },
    { name: 'Fatma Öz', role: 'Analyst', email: 'fatma@company.com', avatar: '/images/avatar/AVATAR KADIN 4.svg', status: 'away' }
  ]

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Takım Yönetimi" subtitle="Ekip üyelerini yönet" userType="dealer" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👥 Takım Üyeleri</h1>
              <Button startContent={<Plus className="w-4 h-4" />} color="primary">Üye Ekle</Button>
            </div>

            <Input placeholder="Ara..." startContent={<Search className="w-4 h-4" />} />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamMembers.map((member, index) => (
                <motion.div key={index} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }}>
                  <Card className="border-2 border-gray-200 dark:border-gray-700">
                    <CardBody className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <Avatar src={member.avatar} size="lg" className="border-2 border-purple-300" />
                        <Button isIconOnly size="sm" variant="light"><MoreVertical className="w-4 h-4" /></Button>
                      </div>
                      <h3 className="font-bold text-lg">{member.name}</h3>
                      <Chip size="sm" className="mt-2">{member.role}</Chip>
                      <div className="mt-4 space-y-2">
                        <div className="flex items-center gap-2 text-sm"><Mail className="w-4 h-4" /> {member.email}</div>
                        <div className="flex items-center gap-2 text-sm"><Shield className="w-4 h-4" /> {member.status}</div>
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

export default TeamPage







