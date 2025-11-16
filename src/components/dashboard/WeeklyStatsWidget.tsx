import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardBody, Chip, Tabs, Tab } from '@nextui-org/react'
import { TrendingUp, TrendingDown, Minus, BarChart3, MessageSquare, Camera, ThumbsUp, Star, Zap } from 'lucide-react'

interface StatItem {
  label: string
  current: number
  previous: number
  icon: any
  color: string
  suffix?: string
}

function WeeklyStatsWidget() {
  const [selectedPeriod, setSelectedPeriod] = useState<string>('week')

  const weeklyStats: StatItem[] = [
    {
      label: 'Yorumlar',
      current: 24,
      previous: 18,
      icon: MessageSquare,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      label: 'Fotoğraflar',
      current: 12,
      previous: 15,
      icon: Camera,
      color: 'from-pink-500 to-rose-500'
    },
    {
      label: 'Beğeniler',
      current: 86,
      previous: 68,
      icon: ThumbsUp,
      color: 'from-red-500 to-pink-500'
    },
    {
      label: 'Puan',
      current: 425,
      previous: 320,
      icon: Zap,
      color: 'from-amber-500 to-orange-500'
    }
  ]

  const monthlyStats: StatItem[] = [
    {
      label: 'Yorumlar',
      current: 96,
      previous: 72,
      icon: MessageSquare,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      label: 'Fotoğraflar',
      current: 48,
      previous: 54,
      icon: Camera,
      color: 'from-pink-500 to-rose-500'
    },
    {
      label: 'Beğeniler',
      current: 342,
      previous: 285,
      icon: ThumbsUp,
      color: 'from-red-500 to-pink-500'
    },
    {
      label: 'Puan',
      current: 1850,
      previous: 1420,
      icon: Zap,
      color: 'from-amber-500 to-orange-500'
    }
  ]

  const currentStats = selectedPeriod === 'week' ? weeklyStats : monthlyStats

  const calculateChange = (current: number, previous: number) => {
    if (previous === 0) return { percentage: 0, isPositive: true, isNeutral: true }
    const change = ((current - previous) / previous) * 100
    return {
      percentage: Math.abs(Math.round(change)),
      isPositive: change > 0,
      isNeutral: change === 0
    }
  }

  const getTrendIcon = (current: number, previous: number) => {
    const { isPositive, isNeutral } = calculateChange(current, previous)
    if (isNeutral) return <Minus className="w-4 h-4" />
    return isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />
  }

  const getTrendColor = (current: number, previous: number) => {
    const { isPositive, isNeutral } = calculateChange(current, previous)
    if (isNeutral) return 'text-gray-500'
    return isPositive ? 'text-green-500' : 'text-red-500'
  }

  // Simple sparkline data generator
  const generateSparklineData = (current: number, previous: number) => {
    const points = 7
    const data = []
    const diff = current - previous
    const step = diff / points
    
    for (let i = 0; i <= points; i++) {
      const value = previous + (step * i) + (Math.random() - 0.5) * (diff * 0.2)
      data.push(Math.max(0, value))
    }
    return data
  }

  const Sparkline = ({ data, color }: { data: number[], color: string }) => {
    const width = 60
    const height = 24
    const max = Math.max(...data)
    const min = Math.min(...data)
    const range = max - min || 1

    const points = data.map((value, index) => {
      const x = (index / (data.length - 1)) * width
      const y = height - ((value - min) / range) * height
      return `${x},${y}`
    }).join(' ')

    return (
      <svg width={width} height={height} className="opacity-80">
        <defs>
          <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <polyline
          points={points}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points={`0,${height} ${points} ${width},${height}`}
          fill={`url(#gradient-${color})`}
        />
      </svg>
    )
  }

  return (
    <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-900 border-2 border-green-200 dark:border-green-800">
      <CardBody className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                İstatistikler
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Performans analizi
              </p>
            </div>
          </div>
        </div>

        {/* Period Tabs */}
        <Tabs
          selectedKey={selectedPeriod}
          onSelectionChange={(key) => setSelectedPeriod(key as string)}
          className="mb-4"
          classNames={{
            tabList: "bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700",
            tab: "text-sm font-semibold",
            cursor: "bg-gradient-to-r from-green-500 to-emerald-500"
          }}
        >
          <Tab key="week" title="Haftalık" />
          <Tab key="month" title="Aylık" />
        </Tabs>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          {currentStats.map((stat, index) => {
            const Icon = stat.icon
            const { percentage, isPositive, isNeutral } = calculateChange(stat.current, stat.previous)
            const sparklineData = generateSparklineData(stat.current, stat.previous)

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-4 border-2 border-gray-200 dark:border-gray-700 hover:border-green-300 dark:hover:border-green-600 transition-all duration-300"
              >
                {/* Icon and Sparkline */}
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className={getTrendColor(stat.current, stat.previous)}>
                    <Sparkline data={sparklineData} color={stat.color.split(' ')[1]} />
                  </div>
                </div>

                {/* Label */}
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                  {stat.label}
                </p>

                {/* Current Value */}
                <div className="flex items-end justify-between mb-2">
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stat.current.toLocaleString()}
                    {stat.suffix && <span className="text-sm ml-1">{stat.suffix}</span>}
                  </p>
                </div>

                {/* Change Indicator */}
                <div className="flex items-center justify-between">
                  <div className={`flex items-center gap-1 ${getTrendColor(stat.current, stat.previous)}`}>
                    {getTrendIcon(stat.current, stat.previous)}
                    <span className="text-xs font-bold">
                      {percentage}%
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-500">
                    vs. önceki
                  </span>
                </div>

                {/* Previous Value */}
                <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    Önceki: {stat.previous.toLocaleString()}{stat.suffix}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200 dark:border-blue-800"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                {selectedPeriod === 'week' ? 'Bu Hafta' : 'Bu Ay'} Özet
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {currentStats.filter(s => calculateChange(s.current, s.previous).isPositive).length} metrik yükselişte
              </p>
            </div>
            <Chip
              size="lg"
              className="bg-gradient-to-r from-green-400 to-emerald-500 text-white font-bold"
              startContent={<TrendingUp className="w-4 h-4" />}
            >
              Harika! 🎉
            </Chip>
          </div>
        </motion.div>

        {/* Weekly Goal Progress */}
        {selectedPeriod === 'week' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-3 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-800"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                Haftalık Hedef
              </p>
              <p className="text-sm font-bold text-purple-600 dark:text-purple-400">
                85%
              </p>
            </div>
            <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '85%' }}
                transition={{ duration: 1, delay: 0.7 }}
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
              />
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
              500 puandan 425 kazandın! 💪 Sadece 75 puan kaldı!
            </p>
          </motion.div>
        )}
      </CardBody>
    </Card>
  )
}

export default WeeklyStatsWidget









