import { createContext, useContext, useState, ReactNode } from 'react'

export interface UserProfile {
  displayName: string
  bio: string
  avatar: string
  showcaseBadges: string[]
  theme: string
  accentColor: string
  privacy: {
    showProfile: boolean
    showBadges: boolean
    showStats: boolean
    showActivity: boolean
  }
  notifications: {
    email: boolean
    push: boolean
    badges: boolean
    comments: boolean
  }
}

interface UserProfileContextType {
  profile: UserProfile
  updateProfile: (updates: Partial<UserProfile>) => void
}

const UserProfileContext = createContext<UserProfileContextType | undefined>(undefined)

export function UserProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>({
    displayName: 'Didar Mıhçı',
    bio: 'QR-tex topluluğunun aktif üyesi 🌟 Her yorumla fark yaratıyorum!',
    avatar: '/images/avatar/AVATAR KADIN 10.svg',
    showcaseBadges: ['barney-stinson', 'sherlock-holmes', 'joker'],
    theme: 'purple',
    accentColor: '#8B5CF6',
    privacy: {
      showProfile: true,
      showBadges: true,
      showStats: true,
      showActivity: false
    },
    notifications: {
      email: true,
      push: true,
      badges: true,
      comments: false
    }
  })

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }))
  }

  return (
    <UserProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </UserProfileContext.Provider>
  )
}

export function useUserProfile() {
  const context = useContext(UserProfileContext)
  if (context === undefined) {
    throw new Error('useUserProfile must be used within a UserProfileProvider')
  }
  return context
}




