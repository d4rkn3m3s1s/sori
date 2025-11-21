import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useUserProfile } from '../../contexts/UserProfileContext'
import { useDealerProfile } from '../../contexts/DealerProfileContext'
import { 
  Input, 
  Button, 
  Dropdown, 
  DropdownTrigger, 
  DropdownMenu, 
  DropdownItem,
  Badge,
  Avatar,
  Card,
  CardBody,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter
} from '@nextui-org/react'
import { 
  Search, 
  Bell, 
  Settings, 
  User, 
  LogOut, 
  Plus,
  Download,
  HelpCircle,
  Moon,
  Sun
} from 'lucide-react'
import { ThemeToggle } from '../ui/ThemeToggle'
import GlobalSearch from '../ui/GlobalSearch'

interface HeaderProps {
  title?: string
  subtitle?: string
  userType?: 'dealer' | 'customer'
}

function Header({ title = 'Dashboard', subtitle, userType = 'customer' }: HeaderProps) {
  const customerProfile = userType === 'customer' ? useUserProfile() : null
  const dealerProfile = userType === 'dealer' ? useDealerProfile() : null
  const profile = userType === 'customer' ? customerProfile?.profile : dealerProfile?.profile
  
  const navigate = useNavigate()
  const [searchValue, setSearchValue] = useState('')
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isHelpOpen, setIsHelpOpen] = useState(false)
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)
  const notifications = [
    {
      id: 1,
      title: 'New positive review received',
      message: '2 minutes ago',
      type: 'success',
      unread: true
    },
    {
      id: 2,
      title: 'Support ticket escalated',
      message: '15 minutes ago',
      type: 'warning',
      unread: true
    },
    {
      id: 3,
      title: 'AI analysis completed',
      message: '1 hour ago',
      type: 'info',
      unread: false
    }
  ]

  const unreadCount = notifications.filter(n => n.unread).length

  const handleSearch = (value: string) => {
    setSearchValue(value)
    if (value.trim()) {
      setIsSearchOpen(true)
    }
  }

  const handleSearchFocus = () => {
    setIsSearchOpen(true)
  }

  const handleNewSurvey = () => {
    navigate('/dealer/surveys?create=true')
  }

  const handleDownload = () => {
    // Export dashboard data as JSON
    const exportData = {
      generatedAt: new Date().toISOString(),
      generatedBy: userType === 'dealer' ? 'Dealer Dashboard' : 'Customer Dashboard',
      data: {
        timestamp: new Date().toISOString(),
        userType: userType
      }
    }
    
    const data = JSON.stringify(exportData, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `qratex-dashboard-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleLogout = () => {
    navigate('/')
  }

  // Ctrl+K keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setIsSearchOpen(true)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="
        relative overflow-hidden
        bg-white/10 dark:bg-black/10
        backdrop-blur-xl
        border-b border-white/20 dark:border-white/10
        shadow-lg shadow-black/5 dark:shadow-black/20
        px-3 sm:px-4 md:px-6 py-3 sm:py-4
        before:absolute before:inset-0
        before:bg-gradient-to-r before:from-white/5 before:to-transparent
        before:opacity-50
      "
    >
      <div className="relative z-10 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left Section */}
        <div className="flex items-center space-x-2 sm:space-x-6 flex-1 min-w-0">
          <div className="min-w-0">
            <h1 className="text-base sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white truncate">{title}</h1>
            {subtitle && (
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1 truncate hidden sm:block">{subtitle}</p>
            )}
          </div>
        </div>

        {/* Center Section - Search (Hidden on mobile) */}
        <div className="flex-1 max-w-md mx-2 sm:mx-4 md:mx-8 hidden lg:block">
          <Input
            placeholder="Search... (Ctrl+K)"
            value={searchValue}
            onValueChange={handleSearch}
            onFocus={handleSearchFocus}
            startContent={<Search className="w-4 h-4 text-gray-400" />}
            variant="bordered"
            classNames={{
              input: "bg-transparent cursor-pointer",
              inputWrapper: "border-gray-200 hover:border-gray-300 focus-within:border-purple-500"
            }}
            readOnly
          />
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-1 sm:space-x-2 md:space-x-4">
          {/* Action Buttons (Hidden on mobile) */}
          {userType === 'dealer' && (
            <>
              <Button
                variant="bordered"
                startContent={<Plus className="w-4 h-4" />}
                className="border-purple-200 text-purple-600 hover:bg-purple-50 hidden md:flex"
                onClick={handleNewSurvey}
              >
                New Survey
              </Button>
              
              <Button
                variant="light"
                isIconOnly
                className="text-gray-500 hover:text-gray-700 hidden sm:flex"
                onClick={handleDownload}
                title="Rapor İndir"
              >
                <Download className="w-5 h-5" />
              </Button>
            </>
          )}

          {/* Liquid Glass Theme Toggle */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative"
          >
            <Button
              isIconOnly
              variant="bordered"
              onClick={() => {
                const root = document.documentElement
                const hasDark = root.classList.contains('dark')
                if (hasDark) {
                  root.classList.remove('dark')
                  localStorage.setItem('qratex-theme', 'light')
                } else {
                  root.classList.add('dark')
                  localStorage.setItem('qratex-theme', 'dark')
                }
                console.log('Theme toggled:', hasDark ? 'light' : 'dark')
              }}
              className="
                relative overflow-hidden
                bg-white/10 dark:bg-black/10
                backdrop-blur-md
                border border-white/20 dark:border-white/10
                hover:bg-white/20 dark:hover:bg-black/20
                hover:border-white/30 dark:hover:border-white/20
                shadow-lg shadow-black/5 dark:shadow-black/20
                transition-all duration-300 ease-out
                before:absolute before:inset-0
                before:bg-gradient-to-r before:from-white/10 before:to-transparent
                before:opacity-0 hover:before:opacity-100
                before:transition-opacity before:duration-300
                after:absolute after:inset-0
                after:bg-gradient-to-br after:from-white/5 after:to-transparent
                after:opacity-0 hover:after:opacity-100
                after:transition-opacity after:duration-500
              "
            >
              <motion.div
                initial={false}
                animate={{ rotate: 0 }}
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="relative z-10"
              >
                <Sun className="w-4 h-4 text-amber-400 dark:hidden drop-shadow-sm" />
                <Moon className="w-4 h-4 text-blue-300 hidden dark:block drop-shadow-sm" />
              </motion.div>
              
              {/* Liquid Glass Shine Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />
            </Button>
          </motion.div>

          {/* Help (Hidden on mobile) */}
          <Button
            variant="light"
            isIconOnly
            className="text-gray-500 hover:text-gray-700 hidden sm:flex"
            onClick={() => setIsHelpOpen(true)}
          >
            <HelpCircle className="w-5 h-5" />
          </Button>

          {/* Notifications */}
          <Button 
            variant="light" 
            isIconOnly 
            className="relative hidden sm:flex"
            onClick={() => navigate(userType === 'dealer' ? '/dealer/notifications' : '/customer/enhanced-notifications')}
          >
            <Badge 
              content={unreadCount} 
              color="danger" 
              size="sm"
              isInvisible={unreadCount === 0}
            >
              <Bell className="w-5 h-5 text-gray-500 hover:text-gray-700" />
            </Badge>
          </Button>

          {/* User Menu */}
          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <button 
                className="transition-transform hover:scale-105"
                onClick={(e) => {
                  if (userType === 'customer') {
                    e.stopPropagation()
                    setIsProfileModalOpen(true)
                  }
                }}
              >
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-purple-300 flex items-center justify-center bg-gradient-to-br from-purple-100 to-pink-100 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                  {profile?.avatar?.startsWith('/images/') ? (
                    <img 
                      src={profile.avatar} 
                      alt={profile.displayName || 'User'}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback to default avatar
                        e.currentTarget.src = userType === 'dealer' 
                          ? '/images/avatar/AVATAR ERKEK 1.svg'
                          : '/images/avatar/AVATAR KADIN 10.svg'
                      }}
                    />
                  ) : profile?.avatar ? (
                    <div className="text-xl">{profile.avatar}</div>
                  ) : (
                    <img 
                      src={userType === 'dealer' 
                        ? '/images/avatar/AVATAR ERKEK 1.svg'
                        : '/images/avatar/AVATAR KADIN 10.svg'
                      }
                      alt="Profile" 
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </button>
            </DropdownTrigger>
            <DropdownMenu aria-label="Profile Actions" variant="flat">
              <DropdownItem key="profile" className="h-14 gap-2" textValue="Profile">
                <p className="font-semibold">Signed in as</p>
                <p className="font-semibold">
                  {userType === 'dealer' && dealerProfile?.profile?.email ? dealerProfile.profile.email : 
                   userType === 'customer' && customerProfile?.profile?.displayName ? customerProfile.profile.displayName : 
                   'user@email.com'}
                </p>
              </DropdownItem>
              
              <DropdownItem 
                key="settings" 
                startContent={<Settings className="w-4 h-4" />}
                textValue="Settings"
                onClick={() => navigate(userType === 'dealer' ? '/dealer/settings' : '/customer/settings')}
              >
                Settings
              </DropdownItem>
              
              {userType === 'dealer' && (
                <DropdownItem 
                  key="profile-settings" 
                  startContent={<User className="w-4 h-4" />}
                  textValue="Profile"
                  onClick={() => navigate('/dealer/profile-customization')}
                >
                  Profile
                </DropdownItem>
              )}
              {userType === 'customer' && (
                <DropdownItem 
                  key="profile-settings" 
                  startContent={<User className="w-4 h-4" />}
                  textValue="Profile"
                  onClick={() => setIsProfileModalOpen(true)}
                >
                  Profile
                </DropdownItem>
              )}
              
              <DropdownItem 
                key="logout" 
                color="danger" 
                startContent={<LogOut className="w-4 h-4" />}
                textValue="Log Out"
                onClick={handleLogout}
              >
                Log Out
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      </div>
      
      {/* Global Search Modal */}
      <GlobalSearch 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
      />

      {/* Profile Customization Modal - Only for customers */}
      {userType === 'customer' && (
        <Modal 
          isOpen={isProfileModalOpen} 
          onClose={() => setIsProfileModalOpen(false)}
          size="5xl"
          scrollBehavior="inside"
          classNames={{
            base: "max-h-[90vh]",
            body: "p-0"
          }}
        >
          <ModalContent>
            <ModalHeader className="flex items-center gap-2 border-b">
              <User className="w-5 h-5 text-purple-500" />
              <span>Profil Özelleştirme</span>
            </ModalHeader>
            <ModalBody>
              <iframe 
                src="/customer/profile-customization" 
                className="w-full h-[80vh] border-0"
                title="Profile Customization"
              />
            </ModalBody>
          </ModalContent>
        </Modal>
      )}

      {/* Help Modal */}
      <Modal 
        isOpen={isHelpOpen} 
        onClose={() => setIsHelpOpen(false)}
        size="2xl"
        scrollBehavior="inside"
      >
        <ModalContent>
          <ModalHeader className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-purple-500" />
            <span>Yardım & Destek</span>
          </ModalHeader>
          <ModalBody>
            <div className="space-y-6">
              {/* Hızlı Yardım */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">🚀 Hızlı Başlangıç</h3>
                <div className="space-y-2">
                  <Card className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                    <CardBody className="p-4">
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        <strong>1.</strong> Dashboard'da tüm istatistiklerinizi görüntüleyin
                      </p>
                    </CardBody>
                  </Card>
                  <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
                    <CardBody className="p-4">
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        <strong>2.</strong> Rozetlerinizi toplayın ve seviye atlayın
                      </p>
                    </CardBody>
                  </Card>
                  <Card className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
                    <CardBody className="p-4">
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        <strong>3.</strong> Günlük görevleri tamamlayarak puan kazanın
                      </p>
                    </CardBody>
                  </Card>
                </div>
              </div>

              {/* Klavye Kısayolları */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">⌨️ Klavye Kısayolları</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                    <span className="text-sm">Arama</span>
                    <kbd className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-xs">Ctrl + K</kbd>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                    <span className="text-sm">Tema Değiştir</span>
                    <kbd className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-xs">T</kbd>
                  </div>
                </div>
              </div>

              {/* İletişim */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">📞 İletişim</h3>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    <strong>Email:</strong> destek@qratex.com
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    <strong>Telefon:</strong> +90 (850) 123 45 67
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    <strong>Destek Saatleri:</strong> Pazartesi - Cuma, 09:00 - 18:00
                  </p>
                </div>
              </div>
            </div>
          </ModalBody>
          <ModalFooter>
            <Button 
              color="primary" 
              variant="flat"
              onPress={() => setIsHelpOpen(false)}
            >
              Anladım
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </motion.header>
  )
}

export default Header
