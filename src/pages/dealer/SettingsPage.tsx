import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Card, 
  CardBody, 
  Button, 
  Input, 
  Switch,
  Textarea,
  Select,
  SelectItem,
  Divider,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter
} from '@nextui-org/react'
import { 
  Settings, 
  User, 
  Building, 
  Mail,
  Phone,
  MapPin,
  Globe,
  Bell,
  Palette,
  Save,
  Upload,
  Camera,
  Image as ImageIcon,
  X
} from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import { useDealerProfile } from '../../contexts/DealerProfileContext'

function SettingsPage() {
  const { profile, updateProfile } = useDealerProfile()
  const [showAvatarModal, setShowAvatarModal] = useState(false)
  const [selectedAvatar, setSelectedAvatar] = useState(profile.avatar)
  
  const [formData, setFormData] = useState({
    // Personal Info
    firstName: profile.displayName.split(' ')[0] || 'John',
    lastName: profile.displayName.split(' ').slice(1).join(' ') || 'Doe',
    email: profile.email,
    phone: '+90 555 123 4567',
    bio: profile.bio,
    
    // Company Info
    companyName: profile.companyName,
    companyWebsite: 'https://qratex.com',
    companyAddress: 'Istanbul, Turkey',
    industry: 'Technology',
    
    // Preferences
    language: 'tr',
    timezone: 'Europe/Istanbul',
    dateFormat: 'DD/MM/YYYY',
    currency: 'TRY',
    
    // Notifications
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    weeklyReports: true,
    
    // Display
    theme: 'system',
    compactMode: false,
    showTutorials: true
  })

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSave = () => {
    console.log('Saving settings:', formData)
    // Update profile with new data
    updateProfile({
      displayName: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      companyName: formData.companyName,
      bio: formData.bio || profile.bio
    })
  }

  const handleAvatarSave = () => {
    updateProfile({ avatar: selectedAvatar })
    setShowAvatarModal(false)
  }

  // Available avatar options
  const avatarOptions = [
    '/images/avatar/AVATAR KADIN 1.svg',
    '/images/avatar/AVATAR KADIN 2.svg',
    '/images/avatar/AVATAR KADIN 3.svg',
    '/images/avatar/AVATAR KADIN 4.svg',
    '/images/avatar/AVATAR KADIN 6.svg',
    '/images/avatar/AVATAR ERKEK 1.svg',
    '/images/avatar/AVATAR ERKEK 2.svg',
    '/images/avatar/AVATAR ERKEK 3.svg',
    '/images/avatar/AVATAR ERKEK 4.svg',
    '/images/avatar/AVATAR ERKEK 5.svg'
  ]

  const languages = [
    { key: 'tr', label: 'Türkçe' },
    { key: 'en', label: 'English' },
    { key: 'de', label: 'Deutsch' },
    { key: 'fr', label: 'Français' }
  ]

  const timezones = [
    { key: 'Europe/Istanbul', label: 'Istanbul (GMT+3)' },
    { key: 'Europe/London', label: 'London (GMT+0)' },
    { key: 'America/New_York', label: 'New York (GMT-5)' },
    { key: 'Asia/Tokyo', label: 'Tokyo (GMT+9)' }
  ]

  const industries = [
    { key: 'Technology', label: 'Technology' },
    { key: 'Retail', label: 'Retail' },
    { key: 'Food & Beverage', label: 'Food & Beverage' },
    { key: 'Healthcare', label: 'Healthcare' },
    { key: 'Education', label: 'Education' },
    { key: 'Other', label: 'Other' }
  ]

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="dealer" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="Settings" 
          subtitle="Manage your account and application preferences"
          userType="dealer" 
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-gray-500 to-gray-700 rounded-lg flex items-center justify-center">
                  <Settings className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Manage your account and application preferences
                  </p>
                </div>
              </div>
              
              <Button
                color="primary"
                startContent={<Save className="w-4 h-4" />}
                onClick={handleSave}
              >
                Save Changes
              </Button>
            </motion.div>

            {/* Profile Photo Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
            >
              <Card className="border-2 border-purple-200 dark:border-purple-800">
                <CardBody className="p-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <Camera className="w-6 h-6 text-purple-500" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Profile Photo
                    </h3>
                  </div>
                  
                  <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="relative group">
                      <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-purple-300 dark:border-purple-700 shadow-xl">
                        {profile.avatar.startsWith('/images/') ? (
                          <img 
                            src={profile.avatar} 
                            alt={profile.displayName}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none'
                            }}
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-5xl">
                            {profile.avatar}
                          </div>
                        )}
                      </div>
                      <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                        <Camera className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    
                    <div className="flex-1 text-center md:text-left">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                        {profile.displayName}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        {profile.email}
                      </p>
                      <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                        <Button
                          color="primary"
                          variant="flat"
                          startContent={<ImageIcon className="w-4 h-4" />}
                          onPress={() => setShowAvatarModal(true)}
                        >
                          Change Avatar
                        </Button>
                        <Button
                          color="secondary"
                          variant="bordered"
                          startContent={<Upload className="w-4 h-4" />}
                        >
                          Upload Custom
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Personal Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardBody className="p-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <User className="w-6 h-6 text-blue-500" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Personal Information
                    </h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="First Name"
                      value={formData.firstName}
                      onValueChange={(value) => handleInputChange('firstName', value)}
                      variant="bordered"
                    />
                    <Input
                      label="Last Name"
                      value={formData.lastName}
                      onValueChange={(value) => handleInputChange('lastName', value)}
                      variant="bordered"
                    />
                    <Input
                      label="Email"
                      type="email"
                      value={formData.email}
                      onValueChange={(value) => handleInputChange('email', value)}
                      variant="bordered"
                      startContent={<Mail className="w-4 h-4 text-gray-400" />}
                    />
                    <Input
                      label="Phone"
                      value={formData.phone}
                      onValueChange={(value) => handleInputChange('phone', value)}
                      variant="bordered"
                      startContent={<Phone className="w-4 h-4 text-gray-400" />}
                    />
                  </div>
                  
                  <Divider className="my-4" />
                  
                  <Textarea
                    label="Bio"
                    placeholder="Tell us about yourself and your company..."
                    value={formData.bio}
                    onValueChange={(value) => handleInputChange('bio', value)}
                    variant="bordered"
                    minRows={3}
                  />
                </CardBody>
              </Card>
            </motion.div>

            {/* Company Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardBody className="p-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <Building className="w-6 h-6 text-green-500" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Company Information
                    </h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Company Name"
                      value={formData.companyName}
                      onValueChange={(value) => handleInputChange('companyName', value)}
                      variant="bordered"
                    />
                    <Input
                      label="Website"
                      value={formData.companyWebsite}
                      onValueChange={(value) => handleInputChange('companyWebsite', value)}
                      variant="bordered"
                      startContent={<Globe className="w-4 h-4 text-gray-400" />}
                    />
                    <Input
                      label="Address"
                      value={formData.companyAddress}
                      onValueChange={(value) => handleInputChange('companyAddress', value)}
                      variant="bordered"
                      startContent={<MapPin className="w-4 h-4 text-gray-400" />}
                    />
                    <Select
                      label="Industry"
                      selectedKeys={[formData.industry]}
                      onSelectionChange={(keys) => handleInputChange('industry', Array.from(keys)[0])}
                      variant="bordered"
                    >
                      {industries.map((industry) => (
                        <SelectItem key={industry.key} value={industry.key}>
                          {industry.label}
                        </SelectItem>
                      ))}
                    </Select>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Preferences */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardBody className="p-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <Palette className="w-6 h-6 text-purple-500" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Preferences
                    </h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Select
                      label="Language"
                      selectedKeys={[formData.language]}
                      onSelectionChange={(keys) => handleInputChange('language', Array.from(keys)[0])}
                      variant="bordered"
                    >
                      {languages.map((language) => (
                        <SelectItem key={language.key} value={language.key}>
                          {language.label}
                        </SelectItem>
                      ))}
                    </Select>
                    
                    <Select
                      label="Timezone"
                      selectedKeys={[formData.timezone]}
                      onSelectionChange={(keys) => handleInputChange('timezone', Array.from(keys)[0])}
                      variant="bordered"
                    >
                      {timezones.map((timezone) => (
                        <SelectItem key={timezone.key} value={timezone.key}>
                          {timezone.label}
                        </SelectItem>
                      ))}
                    </Select>
                    
                    <Input
                      label="Date Format"
                      value={formData.dateFormat}
                      onValueChange={(value) => handleInputChange('dateFormat', value)}
                      variant="bordered"
                    />
                    
                    <Input
                      label="Currency"
                      value={formData.currency}
                      onValueChange={(value) => handleInputChange('currency', value)}
                      variant="bordered"
                    />
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Notifications */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardBody className="p-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <Bell className="w-6 h-6 text-yellow-500" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Notifications
                    </h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Email Notifications</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Receive notifications via email
                        </p>
                      </div>
                      <Switch
                        isSelected={formData.emailNotifications}
                        onValueChange={(value) => handleInputChange('emailNotifications', value)}
                      />
                    </div>
                    
                    <Divider />
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Push Notifications</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Receive push notifications in browser
                        </p>
                      </div>
                      <Switch
                        isSelected={formData.pushNotifications}
                        onValueChange={(value) => handleInputChange('pushNotifications', value)}
                      />
                    </div>
                    
                    <Divider />
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">SMS Notifications</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Receive notifications via SMS
                        </p>
                      </div>
                      <Switch
                        isSelected={formData.smsNotifications}
                        onValueChange={(value) => handleInputChange('smsNotifications', value)}
                      />
                    </div>
                    
                    <Divider />
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Weekly Reports</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Receive weekly performance reports
                        </p>
                      </div>
                      <Switch
                        isSelected={formData.weeklyReports}
                        onValueChange={(value) => handleInputChange('weeklyReports', value)}
                      />
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Display Settings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card>
                <CardBody className="p-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <Palette className="w-6 h-6 text-pink-500" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Display Settings
                    </h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Compact Mode</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Use compact layout for better space utilization
                        </p>
                      </div>
                      <Switch
                        isSelected={formData.compactMode}
                        onValueChange={(value) => handleInputChange('compactMode', value)}
                      />
                    </div>
                    
                    <Divider />
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Show Tutorials</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Display helpful tutorials and tips
                        </p>
                      </div>
                      <Switch
                        isSelected={formData.showTutorials}
                        onValueChange={(value) => handleInputChange('showTutorials', value)}
                      />
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          </div>
        </main>
      </div>

      {/* Avatar Selection Modal */}
      <Modal 
        isOpen={showAvatarModal} 
        onClose={() => setShowAvatarModal(false)}
        size="3xl"
        scrollBehavior="inside"
      >
        <ModalContent>
          <ModalHeader className="flex flex-col gap-1">
            <h3 className="text-xl font-bold">Choose Your Avatar</h3>
            <p className="text-sm text-gray-500 font-normal">
              Select an avatar that represents you
            </p>
          </ModalHeader>
          <ModalBody>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 p-4">
              {avatarOptions.map((avatar, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`cursor-pointer rounded-full overflow-hidden border-4 transition-all ${
                    selectedAvatar === avatar
                      ? 'border-purple-500 shadow-lg shadow-purple-500/50'
                      : 'border-gray-200 dark:border-gray-700 hover:border-purple-300'
                  }`}
                  onClick={() => setSelectedAvatar(avatar)}
                >
                  <div className="w-full aspect-square bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 flex items-center justify-center">
                    <img 
                      src={avatar} 
                      alt={`Avatar ${index + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                  </div>
                  {selectedAvatar === avatar && (
                    <div className="absolute inset-0 bg-purple-500/20 flex items-center justify-center">
                      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </ModalBody>
          <ModalFooter>
            <Button 
              color="danger" 
              variant="light" 
              onPress={() => setShowAvatarModal(false)}
              startContent={<X className="w-4 h-4" />}
            >
              Cancel
            </Button>
            <Button 
              color="primary"
              onPress={handleAvatarSave}
              startContent={<Save className="w-4 h-4" />}
            >
              Save Avatar
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  )
}

export default SettingsPage


