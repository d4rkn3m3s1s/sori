import { motion } from 'framer-motion'
import { Card, CardBody, Button, Switch, Input, Select, SelectItem } from '@nextui-org/react'
import { Settings, User, Bell, Shield, Moon, Globe, Mail, Phone } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import { useState } from 'react'
import { NeoCharityWrapper, AuroraScene } from '../../components/ui/NeoCharityWrapper'

function SettingsPage() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    badges: true,
    responses: true
  })

  const [privacy, setPrivacy] = useState({
    profilePublic: true,
    showBadges: true,
    showStats: false
  })

  return (
    <NeoCharityWrapper>
      <AuroraScene />
      <Sidebar userType="customer" />
      
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <Header />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 relative bg-[#03040c]">
          <div className="max-w-4xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="text-3xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-2">
                Ayarlar
              </h1>
              <p className="text-white/70">
                Hesap ve uygulama ayarlarınızı yönetin
              </p>
            </motion.div>

            <div className="space-y-8">
              {/* Profile Settings */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="relative bg-black/40 border border-white/10 backdrop-blur-2xl shadow-[0_8px_32px_rgba(139,92,246,0.3)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10" />
                  <CardBody className="p-6 relative z-10">
                    <h2 className="text-xl font-semibold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-6 flex items-center gap-2">
                      <User className="w-5 h-5 text-purple-400" />
                      Profil Bilgileri
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        label="Ad Soyad"
                        placeholder="Adınızı girin"
                        defaultValue="Didar Mıhçı"
                        startContent={<User className="w-4 h-4 text-white/60" />}
                        classNames={{
                          input: "text-white",
                          inputWrapper: "bg-white/10 backdrop-blur-sm border-white/10",
                          label: "text-white/80"
                        }}
                      />
                      
                      <Input
                        label="E-posta"
                        placeholder="E-posta adresiniz"
                        defaultValue="ahmet@example.com"
                        startContent={<Mail className="w-4 h-4 text-white/60" />}
                        classNames={{
                          input: "text-white",
                          inputWrapper: "bg-white/10 backdrop-blur-sm border-white/10",
                          label: "text-white/80"
                        }}
                      />
                      
                      <Input
                        label="Telefon"
                        placeholder="Telefon numaranız"
                        defaultValue="+90 555 123 4567"
                        startContent={<Phone className="w-4 h-4 text-white/60" />}
                        classNames={{
                          input: "text-white",
                          inputWrapper: "bg-white/10 backdrop-blur-sm border-white/10",
                          label: "text-white/80"
                        }}
                      />
                      
                      <Select
                        label="Dil"
                        placeholder="Dil seçin"
                        defaultSelectedKeys={["tr"]}
                        startContent={<Globe className="w-4 h-4 text-white/60" />}
                        classNames={{
                          trigger: "bg-white/10 backdrop-blur-sm border-white/10",
                          value: "text-white",
                          label: "text-white/80"
                        }}
                      >
                        <SelectItem key="tr" value="tr">Türkçe</SelectItem>
                        <SelectItem key="en" value="en">English</SelectItem>
                      </Select>
                    </div>
                    
                    <div className="flex justify-end mt-6">
                      <Button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-[0_4px_20px_rgba(139,92,246,0.4)] hover:shadow-[0_6px_30px_rgba(139,92,246,0.6)]">
                        Değişiklikleri Kaydet
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Notification Settings */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="relative bg-black/40 border border-white/10 backdrop-blur-2xl shadow-[0_8px_32px_rgba(139,92,246,0.3)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10" />
                  <CardBody className="p-6 relative z-10">
                    <h2 className="text-xl font-semibold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-6 flex items-center gap-2">
                      <Bell className="w-5 h-5 text-purple-400" />
                      Bildirim Ayarları
                    </h2>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-white">E-posta Bildirimleri</p>
                          <p className="text-sm text-white/70">Yeni yanıtlar ve güncellemeler</p>
                        </div>
                        <Switch
                          isSelected={notifications.email}
                          onValueChange={(value) => setNotifications({...notifications, email: value})}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-white">Push Bildirimleri</p>
                          <p className="text-sm text-white/70">Anlık bildirimler</p>
                        </div>
                        <Switch
                          isSelected={notifications.push}
                          onValueChange={(value) => setNotifications({...notifications, push: value})}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-white">SMS Bildirimleri</p>
                          <p className="text-sm text-white/70">Önemli güncellemeler</p>
                        </div>
                        <Switch
                          isSelected={notifications.sms}
                          onValueChange={(value) => setNotifications({...notifications, sms: value})}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-white">Rozet Bildirimleri</p>
                          <p className="text-sm text-white/70">Yeni rozet kazanımları</p>
                        </div>
                        <Switch
                          isSelected={notifications.badges}
                          onValueChange={(value) => setNotifications({...notifications, badges: value})}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-white">Yanıt Bildirimleri</p>
                          <p className="text-sm text-white/70">Geri bildirim yanıtları</p>
                        </div>
                        <Switch
                          isSelected={notifications.responses}
                          onValueChange={(value) => setNotifications({...notifications, responses: value})}
                        />
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Privacy Settings */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="relative bg-black/40 border border-white/10 backdrop-blur-2xl shadow-[0_8px_32px_rgba(139,92,246,0.3)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10" />
                  <CardBody className="p-6 relative z-10">
                    <h2 className="text-xl font-semibold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-6 flex items-center gap-2">
                      <Shield className="w-5 h-5 text-purple-400" />
                      Gizlilik Ayarları
                    </h2>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-white">Profil Görünürlüğü</p>
                          <p className="text-sm text-white/70">Profilinizi herkese açık yapın</p>
                        </div>
                        <Switch
                          isSelected={privacy.profilePublic}
                          onValueChange={(value) => setPrivacy({...privacy, profilePublic: value})}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-white">Rozet Görünürlüğü</p>
                          <p className="text-sm text-white/70">Rozetlerinizi liderlik tablosunda göster</p>
                        </div>
                        <Switch
                          isSelected={privacy.showBadges}
                          onValueChange={(value) => setPrivacy({...privacy, showBadges: value})}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-white">İstatistik Görünürlüğü</p>
                          <p className="text-sm text-white/70">Aktivite istatistiklerinizi göster</p>
                        </div>
                        <Switch
                          isSelected={privacy.showStats}
                          onValueChange={(value) => setPrivacy({...privacy, showStats: value})}
                        />
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* App Settings */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="relative bg-black/40 border border-white/10 backdrop-blur-2xl shadow-[0_8px_32px_rgba(139,92,246,0.3)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10" />
                  <CardBody className="p-6 relative z-10">
                    <h2 className="text-xl font-semibold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-6 flex items-center gap-2">
                      <Settings className="w-5 h-5 text-purple-400" />
                      Uygulama Ayarları
                    </h2>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-white">Koyu Tema</p>
                          <p className="text-sm text-white/70">Karanlık modu etkinleştir</p>
                        </div>
                        <Switch />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-white">Otomatik Yedekleme</p>
                          <p className="text-sm text-white/70">Verilerinizi otomatik yedekle</p>
                        </div>
                        <Switch defaultSelected />
                      </div>
                    </div>
                    
                    <div className="border-t border-white/10 mt-6 pt-6">
                      <div className="flex gap-3">
                        <Button variant="bordered" className="border-red-400/30 text-red-400 hover:bg-red-500/10">
                          Hesabı Sil
                        </Button>
                        <Button variant="bordered" className="border-white/20 text-white hover:bg-white/10 backdrop-blur-sm">
                          Verileri Dışa Aktar
                        </Button>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            </div>
          </div>
        </main>
      </div>
    </NeoCharityWrapper>
  )
}

export default SettingsPage
