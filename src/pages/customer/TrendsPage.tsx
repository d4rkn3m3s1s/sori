import { useMemo, useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Card, CardBody, Chip, Button, Progress } from '@nextui-org/react'
import {
  Sparkles,
  TrendingUp,
  Shield,
  Activity,
  Flame,
  Star,
  MapPin,
  Bell,
  BellOff,
  Heart,
  Navigation,
  Wifi,
  Satellite,
  Triangle,
  Coffee,
  ShoppingBag,
  UtensilsCrossed,
  Sun,
  Moon,
  ArrowRight
} from 'lucide-react'
import * as THREE from 'three'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

interface TrendItem {
  id: string
  name: string
  category: string
  segment: string
  trendValue: number
  rating: number
  commentCount: number
  visitors: number
  icon: any
}

interface TrackedBusiness {
  id: string
  name: string
  category: string
  location: string
  rating: number
  following: boolean
  notifications: boolean
  hasNewUpdate: boolean
  distance: string
  discount?: number
  campaign?: string
  checkIns: number
}

interface CategoryTrend {
  name: string
  count: number
  growth: number
  color: string
  gradient: string
  icon: string
}

interface CityTrend {
  city: string
  count: number
  percentage: number
}

const heroStats = [
  { label: 'Canlı Trend Hızı', value: '+324%', caption: 'Son 24s momentum', gradient: 'from-qratex-cyan via-qratex-purple to-qratex-cyan', icon: Activity },
  { label: 'Kozmik Bağış Hacmi', value: '2.8M₺', caption: 'Blok zincir doğrulandı', gradient: 'from-qratex-purple via-qratex-magenta to-qratex-purple', icon: Flame },
  { label: 'Veri Güven Skoru', value: '99.2', caption: 'SOC2 • L2 ZK Rollup', gradient: 'from-qratex-magenta via-qratex-cyan to-qratex-purple', icon: Shield }
]

const trustBadges = [
  { label: 'Zincir doğrulandı', value: '55,120 işlem', icon: Wifi },
  { label: 'Hiper İzleme', value: '12 canlı anomali', icon: Satellite },
  { label: 'Neo Insight', value: '6 yeni fırsat', icon: Triangle }
]

const signalFilters = [
  { id: 'all', label: 'Tüm sinyaller', aura: 'from-qratex-cyan to-qratex-purple' },
  { id: 'coffee', label: 'Kafe Orbit', aura: 'from-qratex-purple to-qratex-magenta' },
  { id: 'restaurant', label: 'Gastro Nebula', aura: 'from-qratex-magenta to-qratex-cyan' },
  { id: 'market', label: 'Perakende Akışı', aura: 'from-qratex-cyan to-qratex-purple' }
]

const blockchainBeacons = [
  { title: 'Zero-Drift Ledger', desc: 'Her işlem L2 rollup zincirine 2.4sn’de işleniyor.', value: '0.002s jitter' },
  { title: 'Aurora Shield', desc: 'Kara liste & riskli lokasyonlar otomatik izolasyonda.', value: '42 uyarı / gün' },
  { title: 'Genesis Mirror', desc: 'Toplam bağışın %68’i gerçek zamanlı aynalanıyor.', value: '68% mirrored' }
]

const trendingCategories: CategoryTrend[] = [
  { name: 'Kahve & Kafe', count: 456, growth: 32, color: '#f97316', gradient: 'from-white to-[#f97316]', icon: '☕' },
  { name: 'Restoran', count: 389, growth: 28, color: '#a855f7', gradient: 'from-white to-[#a855f7]', icon: '🍽️' },
  { name: 'Fast Food', count: 234, growth: 15, color: '#facc15', gradient: 'from-white to-[#facc15]', icon: '🍔' },
  { name: 'Market', count: 178, growth: 12, color: '#34d399', gradient: 'from-white to-[#34d399]', icon: '🛒' },
  { name: 'Pastane', count: 145, growth: 8, color: '#fb7185', gradient: 'from-white to-[#fb7185]', icon: '🍰' }
]

const hotTopics = [
  { tag: '#KahveSevgisi', count: 234, growth: 45 },
  { tag: '#YeniMekan', count: 189, growth: 38 },
  { tag: '#LezzetDolu', count: 156, growth: 25 },
  { tag: '#HizmetMükemmel', count: 134, growth: 18 }
]

const cityTrends: CityTrend[] = [
  { city: 'İstanbul', count: 1250, percentage: 45 },
  { city: 'Ankara', count: 680, percentage: 24 },
  { city: 'İzmir', count: 520, percentage: 19 },
  { city: 'Bursa', count: 340, percentage: 12 }
]

function NebulaCanvas({ isLight }: { isLight: boolean }) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, mount.clientWidth / mount.clientHeight, 0.1, 100)
    camera.position.z = 6

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    mount.appendChild(renderer.domElement)

    const crystal = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.2, 2),
      new THREE.MeshStandardMaterial({
        color: isLight ? 0x1FB7FF : 0x7A3BFF,
        wireframe: true,
        emissive: isLight ? 0x1FB7FF : 0xC840FF,
        emissiveIntensity: 0.6
      })
    )
    scene.add(crystal)

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.3, 3.3, 64),
      new THREE.MeshBasicMaterial({
        color: isLight ? 0x1FB7FF : 0x7A3BFF,
        transparent: true,
        opacity: 0.15,
        side: THREE.DoubleSide
      })
    )
    ring.rotation.x = Math.PI / 2.4
    scene.add(ring)

    const starsGeometry = new THREE.BufferGeometry()
    const starCount = 700
    const positions = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 20
    }
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const stars = new THREE.Points(
      starsGeometry,
      new THREE.PointsMaterial({ color: isLight ? 0x0f172a : 0xffffff, size: 0.02 })
    )
    scene.add(stars)

    const ambient = new THREE.AmbientLight(0xffffff, isLight ? 0.8 : 0.5)
    const keyLight = new THREE.PointLight(isLight ? 0x1FB7FF : 0x7A3BFF, 1.5, 30)
    keyLight.position.set(4, 4, 6)
    scene.add(ambient, keyLight)

    let frameId: number
    const animate = () => {
      frameId = requestAnimationFrame(animate)
      crystal.rotation.x += 0.002
      crystal.rotation.y += 0.003
      ring.rotation.z += 0.0006
      stars.rotation.y += 0.0004
      renderer.render(scene, camera)
    }
    animate()

    const handleResize = () => {
      if (!mount) return
      camera.aspect = mount.clientWidth / mount.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(mount.clientWidth, mount.clientHeight)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      mount.removeChild(renderer.domElement)
    }
  }, [isLight])

  return <div ref={mountRef} className="absolute inset-0 opacity-90" />
}

function TrendsPage() {
  const [isLightTheme, setIsLightTheme] = useState(false)
  const [activeFilter, setActiveFilter] = useState('all')

  const [trackedBusinesses, setTrackedBusinesses] = useState<TrackedBusiness[]>([
    {
      id: '1',
      name: 'Starbucks Kadıköy',
      category: 'Kafe',
      location: 'Kadıköy, İstanbul',
      rating: 4.8,
      following: true,
      notifications: true,
      hasNewUpdate: true,
      distance: '1.2 km',
      campaign: 'Her 3. kahve hediye!',
      discount: 15,
      checkIns: 12
    },
    {
      id: '2',
      name: 'Mado Beyoğlu',
      category: 'Restoran',
      location: 'Beyoğlu, İstanbul',
      rating: 4.6,
      following: true,
      notifications: false,
      hasNewUpdate: false,
      distance: '3.5 km',
      checkIns: 8
    },
    {
      id: '3',
      name: 'CarrefourSA Nişantaşı',
      category: 'Market',
      location: 'Şişli, İstanbul',
      rating: 4.5,
      following: true,
      notifications: true,
      hasNewUpdate: true,
      distance: '2.1 km',
      discount: 10,
      checkIns: 15
    }
  ])

  const toggleNotifications = (id: string) => {
    setTrackedBusinesses(prev => prev.map(item => (item.id === id ? { ...item, notifications: !item.notifications } : item)))
  }

  const toggleFollow = (id: string) => {
    setTrackedBusinesses(prev => prev.map(item => (item.id === id ? { ...item, following: !item.following } : item)))
  }

  const trendingBusinesses: TrendItem[] = [
    {
      id: '1',
      name: 'Starbucks Kadıköy',
      category: 'Kafe',
      segment: 'coffee',
      trendValue: 45,
      rating: 4.8,
      commentCount: 234,
      visitors: 1250,
      icon: Coffee
    },
    {
      id: '2',
      name: 'Mado Beyoğlu',
      category: 'Restoran',
      segment: 'restaurant',
      trendValue: 38,
      rating: 4.6,
      commentCount: 189,
      visitors: 980,
      icon: UtensilsCrossed
    },
    {
      id: '3',
      name: 'CarrefourSA Nişantaşı',
      category: 'Market',
      segment: 'market',
      trendValue: 25,
      rating: 4.5,
      commentCount: 156,
      visitors: 750,
      icon: ShoppingBag
    },
    {
      id: '4',
      name: 'Espressolab Moda',
      category: 'Kafe',
      segment: 'coffee',
      trendValue: 29,
      rating: 4.7,
      commentCount: 168,
      visitors: 910,
      icon: Coffee
    },
    {
      id: '5',
      name: 'Numnum Kanyon',
      category: 'Restoran',
      segment: 'restaurant',
      trendValue: 33,
      rating: 4.6,
      commentCount: 142,
      visitors: 830,
      icon: UtensilsCrossed
    },
    {
      id: '6',
      name: 'MacroCenter Etiler',
      category: 'Market',
      segment: 'market',
      trendValue: 22,
      rating: 4.4,
      commentCount: 121,
      visitors: 702,
      icon: ShoppingBag
    }
  ]

  const filteredSignals = useMemo(() => {
    if (activeFilter === 'all') return trendingBusinesses
    return trendingBusinesses.filter(item => item.segment === activeFilter)
  }, [activeFilter, trendingBusinesses])

  return (
    <div className={`neo-theme ${isLightTheme ? 'neo-light' : 'neo-dark'} flex min-h-screen ${isLightTheme ? 'bg-white text-slate-900' : 'bg-qratex-dark text-white'}`}>
      <Sidebar userType="customer" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          title="🌌 Trend Nebulası"
          subtitle="NeoCharity Engine, bağış zincirindeki en parlak momentumları izliyor."
          userType="customer"
        />

        <main className="relative flex-1 overflow-y-auto">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(31,183,255,0.12),transparent_60%)]" />
          <NebulaCanvas isLight={isLightTheme} />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-white/60">NeoCharity Engine</p>
                <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-qratex-cyan via-white to-qratex-magenta text-transparent bg-clip-text drop-shadow-[0_15px_35px_rgba(31,183,255,0.25)]">
                  Galaktik Trend Radar
                </h1>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="bordered"
                  className="border-white/20 text-white backdrop-blur-md"
                  onPress={() => setIsLightTheme(prev => !prev)}
                  startContent={isLightTheme ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                >
                  {isLightTheme ? 'Aydınlık Rejim' : 'Karanlık Kozmos'}
                </Button>
                <Button className="bg-gradient-to-r from-qratex-cyan via-qratex-purple to-qratex-magenta text-white font-semibold shadow-[0_15px_60px_rgba(122,59,255,0.35)]">
                  NeoTrend raporunu indir
                </Button>
              </div>
            </div>

            <section className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-qratex-surface/70 via-qratex-dark/70 to-qratex-purple/20 shadow-[0_35px_120px_rgba(122,59,255,0.35)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(31,183,255,0.08),transparent_60%)] pointer-events-none" />
              <div className="relative z-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] p-8 md:p-12">
                <div className="space-y-6">
                  <p className="text-lg text-white/70 max-w-2xl">
                    Karanlık temalı panomuz; bağış istatistikleri, zincir onayları ve şehir bazlı mikrodalgaları bir arada sunar.
                    Her kart cam yüzeyde süzülür, hover olduğunda hafifçe yükselir.
                  </p>
                  <div className="grid gap-4 md:grid-cols-3">
                    {heroStats.map(stat => {
                      const Icon = stat.icon
                      return (
                        <motion.div key={stat.label} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 200 }}>
                          <Card className="bg-white/5 border border-white/10 backdrop-blur-2xl">
                            <CardBody className="p-5 space-y-2">
                              <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-slate-900`}>
                                <Icon className="w-4 h-4" />
                              </div>
                              <p className="text-sm text-white/70">{stat.label}</p>
                              <p className="text-3xl font-black">{stat.value}</p>
                              <p className="text-xs text-white/50">{stat.caption}</p>
                            </CardBody>
                          </Card>
                        </motion.div>
                      )
                    })}
                  </div>
                </div>

                <div className="relative rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur-3xl space-y-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-white/60">Blockchain güven beacons</p>
                  <div className="space-y-4">
                    {trustBadges.map(item => {
                      const Icon = item.icon
                      return (
                        <div key={item.label} className="flex items-center justify-between border border-white/10 rounded-2xl px-4 py-3 bg-white/5">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                              <Icon className="w-4 h-4 text-emerald-300" />
                            </div>
                            <div>
                              <p className="text-sm text-white/70">{item.label}</p>
                              <p className="text-lg font-semibold text-white">{item.value}</p>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-white/60" />
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </section>

            <section className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-white/60">Kozmik filtreler</p>
                  <h2 className="text-2xl font-semibold">Gerçek zamanlı trend sinyalleri</h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  {signalFilters.map(filter => (
                    <Chip
                      key={filter.id}
                      variant="flat"
                      className={`px-4 py-1 text-sm cursor-pointer border border-white/10 transition-all backdrop-blur-md ${
                        activeFilter === filter.id ? 'text-black bg-gradient-to-r ' + filter.aura : 'text-white/70 bg-white/5'
                      }`}
                      onClick={() => setActiveFilter(filter.id)}
                    >
                      {filter.label}
                    </Chip>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {filteredSignals.map((business, index) => {
                  const Icon = business.icon
                  return (
                    <motion.div
                      key={business.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.08 }}
                      whileHover={{ y: -8, scale: 1.01 }}
                      className="group"
                    >
                      <Card className="h-full bg-black/40 border border-white/10 backdrop-blur-2xl shadow-[0_25px_80px_rgba(2,6,23,0.55)]">
                        <CardBody className="p-6 space-y-5">
                          <div className="flex items-start justify-between">
                            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-xl group-hover:shadow-[0_10px_40px_rgba(248,250,252,0.15)] transition">
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                            <Chip
                              size="sm"
                              className="bg-gradient-to-r from-green-400 to-emerald-500 text-black font-semibold"
                              startContent={<TrendingUp className="w-3 h-3" />}
                            >
                              +{business.trendValue}%
                            </Chip>
                          </div>
                          <div>
                            <h3 className="text-xl font-bold">{business.name}</h3>
                            <p className="text-sm text-white/60">{business.category}</p>
                          </div>
                          <div className="space-y-3 text-sm">
                            <div className="flex items-center justify-between text-white/70">
                              <span>Puan</span>
                              <span className="font-semibold flex items-center gap-1">
                                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                {business.rating}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-white/70">
                              <span>Yorum</span>
                              <span className="font-semibold">{business.commentCount}</span>
                            </div>
                            <div className="flex items-center justify-between text-white/70">
                              <span>Ziyaretçi</span>
                              <span className="font-semibold">{business.visitors}</span>
                            </div>
                          </div>
                        </CardBody>
                      </Card>
                    </motion.div>
                  )
                })}
              </div>
            </section>

            <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <Card className="bg-black/40 border border-white/10 backdrop-blur-2xl">
                <CardBody className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white/60">Watchlist</p>
                      <h3 className="text-2xl font-semibold">Takip ettiğin işletmeler</h3>
                    </div>
                    <Button variant="bordered" className="border-white/15 text-white/80">Yeni işletme ekle</Button>
                  </div>

                  <div className="space-y-4">
                    {trackedBusinesses.map((business, index) => (
                      <motion.div key={business.id} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.08 }}>
                        <div className="rounded-3xl border border-white/10 p-4 bg-white/5 flex flex-wrap items-center gap-4">
                          <div className="flex items-center gap-4 flex-1 min-w-[220px]">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500/40 to-sky-500/40 flex items-center justify-center text-2xl">
                              {business.category === 'Kafe' ? '☕' : business.category === 'Restoran' ? '🍽️' : '🛒'}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="font-semibold">{business.name}</h4>
                                {business.hasNewUpdate && (
                                  <Chip size="sm" className="bg-gradient-to-r from-yellow-400 to-rose-500 text-black font-semibold">
                                    YENİ
                                  </Chip>
                                )}
                              </div>
                              <p className="text-sm text-white/60 flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                {business.location} · {business.distance}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 text-sm text-white/70">
                            <span className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                              {business.rating}
                            </span>
                            <span>{business.checkIns} check-in</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              isIconOnly
                              variant={business.notifications ? 'solid' : 'bordered'}
                              color={business.notifications ? 'warning' : 'default'}
                              onClick={() => toggleNotifications(business.id)}
                            >
                              {business.notifications ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                            </Button>
                            <Button
                              isIconOnly
                              variant={business.following ? 'solid' : 'bordered'}
                              color={business.following ? 'danger' : 'default'}
                              onClick={() => toggleFollow(business.id)}
                            >
                              <Heart className={`w-4 h-4 ${business.following ? 'fill-current' : ''}`} />
                            </Button>
                            <Button isIconOnly variant="bordered" className="border-white/20 text-white">
                              <Navigation className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardBody>
              </Card>

              <Card className="bg-black/40 border border-white/10 backdrop-blur-2xl">
                <CardBody className="p-6 space-y-5">
                  <p className="text-sm text-white/60">Kozmik kategori dalgaları</p>
                  <div className="space-y-4">
                    {trendingCategories.map(cat => (
                      <div key={cat.name} className="rounded-2xl border border-white/10 p-4 bg-white/5 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl" style={{ backgroundColor: `${cat.color}22` }}>
                              {cat.icon}
                            </div>
                            <div>
                              <p className="font-semibold">{cat.name}</p>
                              <p className="text-xs text-white/60">{cat.count} yorum</p>
                            </div>
                          </div>
                          <Chip size="sm" className="bg-gradient-to-r from-green-400 to-emerald-500 text-black font-semibold">+{cat.growth}%</Chip>
                        </div>
                        <Progress
                          value={(cat.count / 500) * 100}
                          classNames={{
                            indicator: `bg-gradient-to-r ${cat.gradient}`
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </section>

            <section className="grid gap-6 lg:grid-cols-2">
              <Card className="bg-black/40 border border-white/10 backdrop-blur-2xl">
                <CardBody className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold">Şehir Nabızları</h3>
                    <Button variant="bordered" className="border-white/20 text-white/80" size="sm">
                      Şehir arşivini aç
                    </Button>
                  </div>
                  <div className="space-y-4">
                    {cityTrends.map((city, index) => (
                      <motion.div key={city.city} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <MapPin className="w-5 h-5 text-emerald-300" />
                            <p className="font-semibold">{city.city}</p>
                          </div>
                          <p className="text-sm text-white/60">{city.count} yorum</p>
                        </div>
                        <Progress
                          value={city.percentage}
                          className="h-2"
                          classNames={{
                            indicator: 'bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500'
                          }}
                        />
                        <p className="text-xs text-white/50 mt-1">Toplam yorumların %{city.percentage}'i</p>
                      </motion.div>
                    ))}
                  </div>
                </CardBody>
              </Card>

              <Card className="bg-black/40 border border-white/10 backdrop-blur-2xl">
                <CardBody className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold">Blokzincir güven akışı</h3>
                    <Button variant="bordered" className="border-white/20 text-white/80" size="sm">
                      Manifesto
                    </Button>
                  </div>
                  <div className="space-y-4">
                    {blockchainBeacons.map(item => (
                      <div key={item.title} className="rounded-2xl border border-white/10 p-4 bg-white/5">
                        <div className="flex items-center justify-between">
                          <p className="text-lg font-semibold">{item.title}</p>
                          <Chip size="sm" className="bg-white/10 text-white/70">{item.value}</Chip>
                        </div>
                        <p className="text-sm text-white/60 mt-1">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {hotTopics.map(topic => (
                      <Chip
                        key={topic.tag}
                        className="bg-gradient-to-r from-emerald-400/20 to-blue-500/20 border border-white/10 text-white flex items-center gap-2"
                      >
                        {topic.tag}
                        <span className="text-xs text-emerald-300 font-semibold">+{topic.growth}%</span>
                      </Chip>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}

export default TrendsPage
