import { useState, useEffect } from 'react'
import { Badge, UserBadgeStats, BadgeProgress, LeaderboardEntry, BadgeNotification } from '../types/badge'
import { ALL_BADGES, BADGE_LEVELS } from '../data/badges'

export function useBadgeSystem(userId: string) {
  const [userBadges, setUserBadges] = useState<Badge[]>([])
  const [userStats, setUserStats] = useState<UserBadgeStats | null>(null)
  const [badgeProgress, setBadgeProgress] = useState<BadgeProgress[]>([])
  const [notifications, setNotifications] = useState<BadgeNotification[]>([])
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Simulated user data - in real app this would come from API
  const mockUserData = {
    commentCount: 47,
    behaviorPatterns: [
      'detailed_comments', 
      'fast_responses', 
      'funny_comments',
      'emoji_user',
      'positive_energy',
      'suggestion_maker'
    ],
    brandLoyalty: {
      mcdonalds: 12,
      starbucks: 8,
      nike: 3
    },
    specialActions: ['community_impact', 'dragon_fire_comments'],
    joinDate: new Date('2024-01-15'),
    lastActive: new Date(),
    commentFrequency: 'regular_sparse', // Konuk Oyuncu için
    commentStyle: 'concise_impactful', // Kelime Büyücüsü için
    specialInterests: ['coffee_comments', 'food_comments'] // Kafein Bağımlısı, Gurme için
  }

  // Auto badge checking system
  const checkAndUnlockBadges = () => {
    const newUnlocks: Badge[] = []
    
    ALL_BADGES.forEach(badge => {
      if (badge.unlocked) return

      let shouldUnlock = false

      switch (badge.requirement.type) {
        case 'comment_count':
          shouldUnlock = mockUserData.commentCount >= (badge.requirement.value as number)
          break
        
        case 'behavior_pattern':
          const patternValue = badge.requirement.value as string
          shouldUnlock = mockUserData.behaviorPatterns.includes(patternValue) ||
                        mockUserData.commentFrequency === patternValue ||
                        mockUserData.commentStyle === patternValue ||
                        mockUserData.specialInterests.includes(patternValue)
          break
        
        case 'brand_loyalty':
          if (badge.brandId) {
            const brandCount = mockUserData.brandLoyalty[badge.brandId as keyof typeof mockUserData.brandLoyalty] || 0
            shouldUnlock = brandCount >= (badge.requirement.value as number)
          }
          break
        
        case 'special_action':
          shouldUnlock = mockUserData.specialActions.includes(badge.requirement.value as string)
          break
      }

      if (shouldUnlock) {
        const unlockedBadge = { ...badge, unlocked: true, unlockedAt: new Date() }
        newUnlocks.push(unlockedBadge)
        
        // Create notification
        const notification: BadgeNotification = {
          id: `notif-${badge.id}-${Date.now()}`,
          type: 'unlock',
          badge: unlockedBadge,
          message: `Tebrikler! "${badge.name}" rozetini kazandınız!`,
          timestamp: new Date(),
          seen: false,
          celebrationLevel: badge.rarity === 'legendary' ? 'legendary' : 
                          badge.rarity === 'epic' ? 'epic' : 'normal'
        }
        
        setNotifications(prev => [notification, ...prev])
      }
    })

    if (newUnlocks.length > 0) {
      setUserBadges(prev => [...prev, ...newUnlocks])
      calculateUserStats([...userBadges, ...newUnlocks])
    }
  }

  // Calculate user statistics
  const calculateUserStats = (badges: Badge[]) => {
    const unlockedBadges = badges.filter(b => b.unlocked)
    const totalPoints = unlockedBadges.reduce((sum, badge) => sum + badge.points, 0)
    
    // Calculate level
    let level = 1
    let nextLevelPoints = 100
    
    for (const levelData of BADGE_LEVELS) {
      if (totalPoints >= levelData.requiredPoints) {
        level = levelData.level
        const nextLevel = BADGE_LEVELS.find(l => l.level === level + 1)
        nextLevelPoints = nextLevel ? nextLevel.requiredPoints - totalPoints : 0
      }
    }

    // Calculate category distribution
    const badgesByCategory = {
      activity: unlockedBadges.filter(b => b.category === 'activity').length,
      behavior: unlockedBadges.filter(b => b.category === 'behavior').length,
      brand: unlockedBadges.filter(b => b.category === 'brand').length,
      special: unlockedBadges.filter(b => b.category === 'special').length,
      mysterious: unlockedBadges.filter(b => b.category === 'mysterious').length
    }

    // Find favorite category
    const favoriteCategory = Object.entries(badgesByCategory)
      .sort(([,a], [,b]) => b - a)[0][0]

    const stats: UserBadgeStats = {
      totalBadges: unlockedBadges.length,
      totalPoints,
      rank: Math.floor(Math.random() * 100) + 1, // Mock rank
      level,
      nextLevelPoints,
      badgesByCategory,
      recentUnlocks: unlockedBadges.slice(-3),
      favoriteCategory
    }

    setUserStats(stats)
  }

  // Calculate badge progress
  const calculateBadgeProgress = () => {
    const progress: BadgeProgress[] = []

    ALL_BADGES.forEach(badge => {
      if (badge.unlocked) return

      let currentValue = 0
      let targetValue = badge.requirement.value as number

      switch (badge.requirement.type) {
        case 'comment_count':
          currentValue = mockUserData.commentCount
          break
        
        case 'brand_loyalty':
          if (badge.brandId) {
            currentValue = mockUserData.brandLoyalty[badge.brandId as keyof typeof mockUserData.brandLoyalty] || 0
          }
          break
      }

      if (typeof targetValue === 'number' && currentValue < targetValue) {
        progress.push({
          badgeId: badge.id,
          currentValue,
          targetValue,
          percentage: Math.min((currentValue / targetValue) * 100, 100),
          isCompleted: currentValue >= targetValue
        })
      }
    })

    setBadgeProgress(progress)
  }

  // Generate mock leaderboard
  const generateLeaderboard = () => {
    const mockLeaderboard: LeaderboardEntry[] = [
      {
        userId: '1',
        username: 'Didar Mıhçı',
        avatar: '/images/avatar/AVATAR KADIN 10.svg',
        totalBadges: 15,
        totalPoints: 1250,
        rank: 1,
        topBadges: ALL_BADGES.slice(0, 3),
        level: 5,
        isVip: true
      },
      {
        userId: '2',
        username: 'Elif Kaya',
        avatar: '/images/avatar/AVATAR KADIN 3.svg',
        totalBadges: 12,
        totalPoints: 980,
        rank: 2,
        topBadges: ALL_BADGES.slice(1, 4),
        level: 4,
        isVip: true
      },
      {
        userId: '3',
        username: 'Mehmet Demir',
        avatar: '/images/avatar/AVATAR ERKEK 1.svg',
        totalBadges: 10,
        totalPoints: 750,
        rank: 3,
        topBadges: ALL_BADGES.slice(2, 5),
        level: 4,
        isVip: false
      },
      {
        userId: '4',
        username: 'Ayşe Yılmaz',
        avatar: '/images/avatar/AVATAR KADIN 2.svg',
        totalBadges: 9,
        totalPoints: 680,
        rank: 4,
        topBadges: ALL_BADGES.slice(3, 6),
        level: 3,
        isVip: true
      },
      {
        userId: '5',
        username: 'Can Öztürk',
        avatar: '/images/avatar/AVATAR ERKEK 2.svg',
        totalBadges: 8,
        totalPoints: 620,
        rank: 5,
        topBadges: ALL_BADGES.slice(4, 7),
        level: 3,
        isVip: false
      },
      {
        userId: '6',
        username: 'Zeynep Arslan',
        avatar: '/images/avatar/AVATAR KADIN 7.svg',
        totalBadges: 8,
        totalPoints: 590,
        rank: 6,
        topBadges: ALL_BADGES.slice(5, 8),
        level: 3,
        isVip: true
      },
      {
        userId: '7',
        username: 'Burak Şahin',
        avatar: '/images/avatar/AVATAR ERKEK 3.svg',
        totalBadges: 7,
        totalPoints: 550,
        rank: 7,
        topBadges: ALL_BADGES.slice(6, 9),
        level: 3,
        isVip: false
      },
      {
        userId: '8',
        username: 'Selin Aydın',
        avatar: '/images/avatar/AVATAR KADIN 4.svg',
        totalBadges: 7,
        totalPoints: 520,
        rank: 8,
        topBadges: ALL_BADGES.slice(7, 10),
        level: 2,
        isVip: false
      },
      {
        userId: '9',
        username: 'Emre Çelik',
        avatar: '/images/avatar/AVATAR ERKEK 4.svg',
        totalBadges: 6,
        totalPoints: 480,
        rank: 9,
        topBadges: ALL_BADGES.slice(8, 11),
        level: 2,
        isVip: false
      },
      {
        userId: '10',
        username: 'Deniz Koç',
        avatar: '/images/avatar/AVATAR KADIN 6.svg',
        totalBadges: 6,
        totalPoints: 450,
        rank: 10,
        topBadges: ALL_BADGES.slice(9, 12),
        level: 2,
        isVip: false
      },
      {
        userId: '11',
        username: 'Ahmet Yıldız',
        avatar: '/images/avatar/AVATAR ERKEK 5.svg',
        totalBadges: 5,
        totalPoints: 420,
        rank: 11,
        topBadges: ALL_BADGES.slice(10, 13),
        level: 2,
        isVip: false
      },
      {
        userId: '12',
        username: 'Merve Kara',
        avatar: '/images/avatar/AVATAR KADIN 8.svg',
        totalBadges: 5,
        totalPoints: 390,
        rank: 12,
        topBadges: ALL_BADGES.slice(11, 14),
        level: 2,
        isVip: false
      },
      {
        userId: '13',
        username: 'Kerem Aksoy',
        avatar: '/images/avatar/AVATAR ERKEK 6.svg',
        totalBadges: 5,
        totalPoints: 360,
        rank: 13,
        topBadges: ALL_BADGES.slice(12, 15),
        level: 2,
        isVip: false
      },
      {
        userId: '14',
        username: 'Ece Güneş',
        avatar: '/images/avatar/AVATAR KADIN 9.svg',
        totalBadges: 4,
        totalPoints: 330,
        rank: 14,
        topBadges: ALL_BADGES.slice(13, 16),
        level: 1,
        isVip: false
      },
      {
        userId: '15',
        username: 'Berk Doğan',
        avatar: '/images/avatar/AVATAR ERKEK 8.svg',
        totalBadges: 4,
        totalPoints: 300,
        rank: 15,
        topBadges: ALL_BADGES.slice(14, 17),
        level: 1,
        isVip: false
      },
      {
        userId: '16',
        username: 'İrem Yılmaz',
        avatar: '/images/avatar/AVATAR KADIN 10.svg',
        totalBadges: 4,
        totalPoints: 280,
        rank: 16,
        topBadges: ALL_BADGES.slice(15, 18),
        level: 1,
        isVip: false
      },
      {
        userId: '17',
        username: 'Arda Polat',
        avatar: '/images/avatar/AVATAR ERKEK 8.svg',
        totalBadges: 3,
        totalPoints: 250,
        rank: 17,
        topBadges: ALL_BADGES.slice(16, 19),
        level: 1,
        isVip: false
      },
      {
        userId: '18',
        username: 'Beyza Turan',
        avatar: '/images/avatar/AVATAR KADIN 1.svg',
        totalBadges: 3,
        totalPoints: 220,
        rank: 18,
        topBadges: ALL_BADGES.slice(17, 20),
        level: 1,
        isVip: false
      },
      {
        userId: '19',
        username: 'Kaan Şimşek',
        avatar: '/images/avatar/AVATAR ERKEK 10.svg',
        totalBadges: 3,
        totalPoints: 190,
        rank: 19,
        topBadges: ALL_BADGES.slice(18, 21),
        level: 1,
        isVip: false
      },
      {
        userId: '20',
        username: 'Nil Özdemir',
        avatar: '/images/avatar/AVATAR ERKEK 11.svg',
        totalBadges: 2,
        totalPoints: 160,
        rank: 20,
        topBadges: ALL_BADGES.slice(19, 22),
        level: 1,
        isVip: false
      },
      {
        userId: userId,
        username: 'Sen',
        avatar: '/images/avatar/AVATAR KADIN 10.svg',
        totalBadges: userStats?.totalBadges || 0,
        totalPoints: userStats?.totalPoints || 0,
        rank: userStats?.rank || 50,
        topBadges: userBadges.slice(0, 3),
        level: userStats?.level || 1,
        isVip: (userStats?.totalPoints || 0) > 500
      }
    ].sort((a, b) => b.totalPoints - a.totalPoints)

    setLeaderboard(mockLeaderboard)
  }

  // Badge unlock animation trigger
  const triggerBadgeUnlock = (badge: Badge) => {
    // This would trigger celebration animations
    console.log(`🎉 Badge unlocked: ${badge.name}`)
    
    // Play sound effect based on rarity
    if (badge.rarity === 'legendary') {
      console.log('🎵 Playing legendary unlock sound')
    } else if (badge.rarity === 'epic') {
      console.log('🎵 Playing epic unlock sound')
    }
  }

  // Mark notification as seen
  const markNotificationSeen = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId ? { ...notif, seen: true } : notif
      )
    )
  }

  // Get user privileges
  const getUserPrivileges = () => {
    const privileges: string[] = []
    
    userBadges.forEach(badge => {
      if (badge.unlocked && badge.privileges) {
        badge.privileges.forEach(privilege => {
          if (privilege.active && !privileges.includes(privilege.type)) {
            privileges.push(privilege.type)
          }
        })
      }
    })

    return privileges
  }

  // Initialize system
  useEffect(() => {
    setIsLoading(true)
    
    // Simulate API call delay
    setTimeout(() => {
      checkAndUnlockBadges()
      calculateBadgeProgress()
      setIsLoading(false)
    }, 1000)
  }, [userId])

  useEffect(() => {
    if (userStats) {
      generateLeaderboard()
    }
  }, [userStats])

  return {
    userBadges,
    userStats,
    badgeProgress,
    notifications,
    leaderboard,
    isLoading,
    checkAndUnlockBadges,
    triggerBadgeUnlock,
    markNotificationSeen,
    getUserPrivileges,
    allBadges: ALL_BADGES
  }
}
