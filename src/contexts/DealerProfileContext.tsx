import { createContext, useContext, useState, ReactNode } from 'react'

export interface DealerProfile {
  displayName: string
  companyName: string
  email: string
  bio: string
  avatar: string
  subscription: {
    plan: 'free' | 'premium' | 'enterprise'
    status: 'active' | 'inactive' | 'trial'
  }
  stats: {
    totalFeedback: number
    activeUsers: number
    satisfactionScore: number
    responseRate: number
  }
  settings: {
    notifications: {
      email: boolean
      push: boolean
      feedback: boolean
      analytics: boolean
    }
    privacy: {
      showProfile: boolean
      showStats: boolean
      showActivity: boolean
    }
  }
}

interface DealerProfileContextType {
  profile: DealerProfile
  updateProfile: (updates: Partial<DealerProfile>) => void
}

const DealerProfileContext = createContext<DealerProfileContextType | undefined>(undefined)

export function DealerProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<DealerProfile>({
    displayName: 'Sarah Johnson',
    companyName: 'QR-tex Solutions',
    email: 'sarah@qratex.com',
    bio: 'Müşteri deneyimini geliştirmeye odaklanıyoruz 💼',
    avatar: '/images/avatar/AVATAR ERKEK 1.svg',
    subscription: {
      plan: 'premium',
      status: 'active'
    },
    stats: {
      totalFeedback: 2847,
      activeUsers: 1234,
      satisfactionScore: 4.8,
      responseRate: 89
    },
    settings: {
      notifications: {
        email: true,
        push: true,
        feedback: true,
        analytics: true
      },
      privacy: {
        showProfile: true,
        showStats: true,
        showActivity: true
      }
    }
  })

  const updateProfile = (updates: Partial<DealerProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }))
  }

  return (
    <DealerProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </DealerProfileContext.Provider>
  )
}

export function useDealerProfile() {
  const context = useContext(DealerProfileContext)
  if (context === undefined) {
    throw new Error('useDealerProfile must be used within a DealerProfileProvider')
  }
  return context
}


