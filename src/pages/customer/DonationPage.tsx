import { useState, useEffect, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Card, CardBody, Button, Chip, Progress, 
  Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Input 
} from '@nextui-org/react'
import { 
  Heart, Droplet, TreePine, Gift, Award, Star, TrendingUp, Trophy,
  ArrowLeft, Sparkles, Check, Users, Target, MessageCircle,
  Shield, ArrowRight, Flame, Infinity, Globe, Leaf, BookOpen, Coins
} from 'lucide-react'
import * as THREE from 'three'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import { useNavigate } from 'react-router-dom'
import confetti from 'canvas-confetti'

interface DonationProgram {
  id: string
  title: string
  description: string
  emoji: string
  gradient: string
  pointCost: number
  realValue: string
  impact: string
  donated: number
  goal: number
  tags: string[]
  highlights: { label: string; value: string }[]
}

const donationPrograms: DonationProgram[] = [
  {
    id: 'water',
    title: 'HidroPulse: 1 Aylık Su İstasyonu',
    description: 'Nano-filtreli taşınabilir istasyonlarla Afrika köylerine 30 gün temiz su.',
    emoji: '💧',
    gradient: 'from-cyan-400 via-blue-500 to-indigo-600',
    pointCost: 5200,
    realValue: '1 köy / 30 gün su',
    impact: 'Günde 250 kişiye temiz su; su kaynaklı hastalıklarda %63 azalma.',
    donated: 847,
    goal: 1200,
    tags: ['Temel İhtiyaç', 'Nano Filtre'],
    highlights: [
      { label: 'Köy', value: '1' },
      { label: 'Su', value: '25.000 lt' },
      { label: 'Etki', value: '250 kişi' }
    ]
  },
  {
    id: 'paw',
    title: 'NeoPaw: Akıllı Mama İstasyonu',
    description: 'Güneş enerjili sensörlü istasyonlarla şehirdeki dostlar doyar, veriler izlenir.',
    emoji: '🐾',
    gradient: 'from-rose-400 via-pink-500 to-fuchsia-500',
    pointCost: 3100,
    realValue: '10 kg mama + IoT istasyon',
    impact: 'Günlük 18 canlı beslenir; sağlık verisi merkezi sisteme akar.',
    donated: 1243,
    goal: 2000,
    tags: ['Hayvan Hakları', 'IoT'],
    highlights: [
      { label: 'İstasyon', value: '1' },
      { label: 'Beslenen', value: '18+' },
      { label: 'Enerji', value: 'Solar' }
    ]
  },
  {
    id: 'forest',
    title: 'PulseForest: Bio-Işık Orman',
    description: 'Bio-ışıklı fidanlar karbon emisyonunu emer ve gece doğayı aydınlatır.',
    emoji: '🌲',
    gradient: 'from-emerald-400 via-lime-500 to-green-600',
    pointCost: 2600,
    realValue: '5 adet bio-fidan',
    impact: 'Yılda 140 kg CO₂ emilir, sensörlerle canlı izlenir.',
    donated: 2156,
    goal: 5000,
    tags: ['İklim', 'Bio-Tech'],
    highlights: [
      { label: 'Fidan', value: '5' },
      { label: 'CO₂', value: '140 kg' },
      { label: 'Sensör', value: '5/5' }
    ]
  },
  {
    id: 'edu',
    title: 'HoloClass: Gelecek Okulu',
    description: 'VR destekli sınıflarla dezavantajlı öğrencilerin tüm yılı desteklenir.',
    emoji: '📚',
    gradient: 'from-violet-400 via-purple-500 to-indigo-600',
    pointCost: 4200,
    realValue: '1 öğrenci / 1 yıl set',
    impact: '120+ interaktif ders, fiziksel materyaller ve mentor desteği.',
    donated: 567,
    goal: 1000,
    tags: ['XR', 'Eğitim'],
    highlights: [
      { label: 'Öğrenci', value: '1' },
      { label: 'Ders', value: '120+' },
      { label: 'Kit', value: 'Tam set' }
    ]
  }
]

const impactJourney = [
  { id: 1, title: 'Nano Su Ağları', value: '847+ birim', detail: '19 ülkede susuz köyleri destekliyoruz.' },
  { id: 2, title: 'Bio-Işıyan Ormanlar', value: '2156 fidan', detail: 'Yıllık 420 ton CO₂’yi absorbe ediyoruz.' },
  { id: 3, title: 'AI Mama İstasyonu', value: '1243 cihaz', detail: 'Şehir ekosistemini canlı izliyoruz.' },
  { id: 4, title: 'HoloClass Öğrencileri', value: '567 genç', detail: 'VR müfredatı ile geleceği şekillendiriyorlar.' }
]

const realtimeMetrics = [
  { label: 'Anlık Aktif İyilikçi', value: '4.246', icon: Users, accent: 'from-sky-500 to-cyan-500' },
  { label: 'Bugünkü Bağış', value: '128.500', icon: Star, accent: 'from-amber-400 to-orange-500' },
  { label: 'Yıllık CO₂ Dengesi', value: '1.2K ton', icon: Leaf, accent: 'from-emerald-400 to-green-500' },
  { label: 'Etki Skoru', value: '9.7 / 10', icon: TrendingUp, accent: 'from-purple-400 to-pink-500' }
]

const filterOptions = [
  { id: 'all', label: 'Tümü', icon: Infinity },
  { id: 'impact', label: 'Tamamlanmaya Yakın', icon: Flame },
  { id: 'climate', label: 'İklim', icon: Leaf },
  { id: 'tech', label: 'Teknoloji', icon: Globe }
]

function AuroraScene() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, mount.clientWidth / mount.clientHeight, 0.1, 1000)
    camera.position.z = 6

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)

    const geometry = new THREE.IcosahedronGeometry(2.5, 3)
    const material = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      emissive: 0x6366f1,
      emissiveIntensity: 0.6
    })
    const crystal = new THREE.Mesh(geometry, material)
    scene.add(crystal)

    const starGeometry = new THREE.BufferGeometry()
    const starCount = 1000
    const positions = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 20
    }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const starMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.03 })
    const stars = new THREE.Points(starGeometry, starMaterial)
    scene.add(stars)

    const auroraGeometry = new THREE.PlaneGeometry(15, 15, 64, 64)
    const auroraMaterial = new THREE.MeshBasicMaterial({
      color: 0x1d4ed8,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide
    })
    const aurora = new THREE.Mesh(auroraGeometry, auroraMaterial)
    aurora.rotation.x = Math.PI / 2
    aurora.position.y = -2
    scene.add(aurora)

    const ambient = new THREE.AmbientLight(0xffffff, 1.3)
    const point = new THREE.PointLight(0x9333ea, 2, 50)
    point.position.set(2, 4, 4)
    scene.add(ambient, point)

    let frameId: number
    const animate = () => {
      frameId = requestAnimationFrame(animate)
      crystal.rotation.x += 0.002
      crystal.rotation.y += 0.003
      stars.rotation.y += 0.0005

      const pos = auroraGeometry.attributes.position.array as Float32Array
      const time = performance.now() * 0.0003
      for (let i = 0; i < pos.length; i += 3) {
        pos[i + 2] = Math.sin((i / 3 + time) * 0.5) * 0.4
      }
      auroraGeometry.attributes.position.needsUpdate = true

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
  }, [])

  return (
    <div ref={mountRef} className="absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.25),_transparent_60%)] pointer-events-none" />
    </div>
  )
}

function DonationPage() {
  const navigate = useNavigate()
  const [userPoints, setUserPoints] = useState(25000)
  const [totalDonated, setTotalDonated] = useState(0)
  const [selectedProgram, setSelectedProgram] = useState<DonationProgram | null>(null)
  const [donationAmount, setDonationAmount] = useState(1)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [donationMessage, setDonationMessage] = useState('')
  const [hearts, setHearts] = useState<Array<{ id: number, x: number, y: number }>>([])
  const [filter, setFilter] = useState('all')
  const [isLightTheme, setIsLightTheme] = useState(false)
  const [myDonations, setMyDonations] = useState<Array<{
    id: string
    title: string
    emoji: string
    amount: number
    points: number
    date: string
    status: string
  }>>([
    { id: '1', title: 'HidroPulse Su Bağışı', emoji: '💧', amount: 2, points: 10400, date: '5 Ocak 2025', status: 'Tamamlandı' },
    { id: '2', title: 'NeoPaw Mama Bağışı', emoji: '🐾', amount: 3, points: 9300, date: '3 Ocak 2025', status: 'Tamamlandı' }
  ])

  const filteredPrograms = useMemo(() => {
    if (filter === 'all') return donationPrograms
    if (filter === 'impact') return donationPrograms.filter(p => p.goal - p.donated < 300)
    if (filter === 'climate') return donationPrograms.filter(p => p.tags.includes('İklim') || p.tags.includes('Bio-Tech'))
    if (filter === 'tech') return donationPrograms.filter(p => p.tags.includes('XR') || p.tags.includes('IoT'))
    return donationPrograms
  }, [filter])

  const cosmicImpact = useMemo(() => ({
    waves: (totalDonated / 1000).toFixed(1),
    trust: '100% On-chain',
    badge: totalDonated > 50000 ? 'Galaksi Lideri' : totalDonated > 15000 ? 'Nebula Hakimi' : 'Yıldız Toplayıcı'
  }), [totalDonated])

  const handleDonate = () => {
    if (!selectedProgram) return
    const totalCost = selectedProgram.pointCost * donationAmount
    if (totalCost > userPoints) {
      alert('Yetersiz puan! Daha fazla puan kazanmak için aktivitelere katılın.')
      return
    }

    const messages = [
      '💠 Quantum bağış kuyruğu açılıyor...',
      '🚀 Puanlar ışığa dönüşüyor...',
      '🌍 Etki koordinatlarına gönderiliyor...',
      '✨ İyilik tamamlandı!'
    ]
    messages.forEach((msg, idx) => setTimeout(() => setDonationMessage(msg), idx * 700))

    for (let i = 0; i < 16; i++) {
      setTimeout(() => {
        setHearts(prev => [...prev, {
          id: Date.now() + i,
          x: Math.random() * window.innerWidth,
          y: window.innerHeight - 40
        }])
      }, i * 100)
    }

    confetti({
      particleCount: 220,
      spread: 120,
      origin: { y: 0.6 },
      colors: ['#14b8a6', '#38bdf8', '#a855f7', '#f472b6', '#facc15']
    })

    setTimeout(() => {
      setUserPoints(prev => prev - totalCost)
      setTotalDonated(prev => prev + totalCost)
      const newDonation = {
        id: Date.now().toString(),
        title: selectedProgram.title,
        emoji: selectedProgram.emoji,
        amount: donationAmount,
        points: totalCost,
        date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
        status: 'Tamamlandı'
      }
      setMyDonations(prev => [newDonation, ...prev])
      setShowSuccessModal(true)
      setDonationAmount(1)
    }, 2200)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(prev => prev.filter(heart => Date.now() - heart.id < 2500))
    }, 400)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
    <div className={`neo-theme ${isLightTheme ? 'neo-light' : 'neo-dark'} flex h-screen ${isLightTheme ? 'bg-slate-50 text-slate-900' : 'bg-slate-950 text-white'}`}>
      <Sidebar userType="customer" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="🌌 NeoCharity Engine" 
          subtitle="Puanların evrensel iyiliğe dönüştüğü alan"
          userType="customer" 
        />
        <main className="relative flex-1 overflow-y-auto">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.08),transparent_55%)] pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
            <div className="flex justify-end">
              <Button
                variant="bordered"
                className="neo-toggle border-white/30 text-white"
                onPress={() => setIsLightTheme(prev => !prev)}
              >
                {isLightTheme ? '🌞 Aydınlık Tema' : '🌌 Kozmik Tema'}
              </Button>
            </div>
            {/* HERO */}
            <section className="neo-hero relative rounded-[40px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 overflow-hidden shadow-[0_40px_120px_rgb(15,23,42,0.7)]">
              <AuroraScene />
              <div className="relative z-10 grid lg:grid-cols-[1.2fr_0.8fr] gap-10 p-8 md:p-12">
                <div className="space-y-6">
                    <Chip className="neo-chip bg-white/10 border border-white/20 text-white font-semibold w-fit">
                    <Sparkles className="w-4 h-4 mr-2" /> Kuantum Etki Tüneli
                  </Chip>
                    <motion.h1 
                      className="neo-heading text-4xl md:text-6xl font-black leading-tight bg-gradient-to-r from-cyan-300 via-purple-300 to-pink-300 bg-clip-text text-transparent"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    Puanlarını evrensel iyiliğe dönüştür.
                  </motion.h1>
                    <p className="neo-text-muted text-lg md:text-xl text-slate-200 max-w-2xl">
                    NeoCharity Engine; su, iklim, eğitime dair blokzincir onaylı projeleri, üç boyutlu bir etki haritası içinde birleştirir. Seçtiğin her proje gerçek zamanlı olarak izlenebilir.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-white font-bold px-8 py-6 shadow-2xl"
                      onPress={() => setSelectedProgram(donationPrograms[0])}
                      startContent={<Heart className="w-5 h-5" />}
                    >
                      Hemen Bağış Yap
                    </Button>
                    <Button
                      size="lg"
                      variant="bordered"
                      className="border-white/30 text-white font-semibold px-8 py-6"
                      onPress={() => navigate('/customer/ssp-leaderboard')}
                    >
                      Kozmik Liderlik Tablosu
                    </Button>
                  </div>
                  {donationMessage && (
                    <motion.p
                      className="text-sm text-cyan-200 font-mono tracking-wide"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      {donationMessage}
                    </motion.p>
                  )}
                  <div className="grid sm:grid-cols-3 gap-4 pt-4">
                    {['100% Şeffaflık', 'Canlı Sensör Verisi', 'Blokzincir Sertifikası'].map((item) => (
                      <div key={item} className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center text-sm font-semibold text-slate-200">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-5">
                  <Card className="neo-panel bg-white/5 border border-white/10 backdrop-blur-3xl shadow-2xl">
                    <CardBody className="p-6 space-y-6">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm text-slate-300">Kullanılabilir Puan</p>
                          <p className="text-4xl font-black text-white mt-2">{userPoints.toLocaleString()}</p>
                        </div>
                        <div className="bg-gradient-to-br from-cyan-400 to-purple-500 w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg">
                          <Coins className="w-7 h-7 text-white" />
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-slate-300 mb-2">Kozmik Dalga Skoru</p>
                        <div className="flex items-center gap-3">
                          <Progress value={Math.min(totalDonated / 1000, 100)} className="flex-1 h-2" classNames={{ indicator: 'bg-gradient-to-r from-cyan-400 to-purple-500' }} />
                          <span className="text-sm text-slate-200">{cosmicImpact.waves}k</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white/5 rounded-xl p-3 text-center">
                          <p className="text-xs text-slate-300">Güven Seviyesi</p>
                          <p className="text-lg font-bold text-white mt-1">{cosmicImpact.trust}</p>
                        </div>
                        <div className="bg-white/5 rounded-xl p-3 text-center">
                          <p className="text-xs text-slate-300">Rozet</p>
                          <p className="text-lg font-bold text-white mt-1">{cosmicImpact.badge}</p>
                        </div>
                      </div>
                    </CardBody>
                  </Card>
                  <div className="bg-white/5 rounded-3xl border border-white/10 p-6 space-y-5">
                    {impactJourney.slice(0, 2).map((milestone) => (
                      <div key={milestone.id} className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400/40 to-blue-500/40 flex items-center justify-center text-xl">✨</div>
                        <div>
                          <p className="text-sm text-slate-300">{milestone.title}</p>
                          <p className="text-lg font-bold">{milestone.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* REALTIME METRICS */}
            <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {realtimeMetrics.map((metric) => (
                <motion.div
                  key={metric.label}
                  whileHover={{ y: -6 }}
                  className="rounded-2xl bg-white/5 border border-white/10 p-5 backdrop-blur-2xl shadow-lg"
                >
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${metric.accent} flex items-center justify-center mb-4`}>
                    <metric.icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-sm text-slate-300">{metric.label}</p>
                  <p className="text-2xl font-black text-white">{metric.value}</p>
                </motion.div>
              ))}
            </section>

            {/* DONATION PROGRAMS */}
            <section className="space-y-6">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <h2 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center gap-3">
                    <Heart className="w-8 h-8 text-pink-400" /> Bağış Galaksisi
                  </h2>
                  <p className="text-slate-300">Her proje canlı veriler ve sensörlerle desteklenir.</p>
                </div>
                <Button
                  variant="light"
                  className="text-white border border-white/20"
                  startContent={<ArrowLeft className="w-4 h-4" />}
                  onClick={() => navigate('/customer/dashboard')}
                >
                  Dashboard
                </Button>
              </div>

              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {filterOptions.map(option => (
                  <Button
                    key={option.id}
                    className={`flex items-center gap-2 rounded-full px-5 ${
                      filter === option.id
                        ? 'bg-white text-slate-900 font-bold'
                        : 'bg-white/10 text-white border border-white/20'
                    }`}
                    onPress={() => setFilter(option.id)}
                  >
                    <option.icon className="w-4 h-4" />
                    {option.label}
                  </Button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {filteredPrograms.map((program, index) => {
                  const progress = (program.donated / program.goal) * 100
                  const canAfford = userPoints >= program.pointCost
                  return (
                    <motion.div
                      key={program.id}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -8, scale: 1.01 }}
                    >
                      <Card className="neo-panel bg-white/5 border border-white/10 backdrop-blur-2xl h-full shadow-xl">
                        <CardBody className="p-5 flex flex-col h-full">
                          <div className="flex items-center justify-between mb-4">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-white/0 flex items-center justify-center text-4xl">
                              {program.emoji}
                            </div>
                            <Chip className={`bg-gradient-to-r ${program.gradient} text-white font-semibold`}>
                              {program.realValue}
                            </Chip>
                          </div>
                          <h3 className="text-xl font-black text-white mb-2">{program.title}</h3>
                          <p className="text-sm text-slate-300 flex-1">{program.description}</p>
                          <div className="flex flex-wrap gap-2 my-4">
                            {program.tags.map(tag => (
                              <Chip key={tag} size="sm" className="bg-white/10 border border-white/20 text-white text-xs">{tag}</Chip>
                            ))}
                          </div>
                          <div className="mb-4">
                            <div className="flex items-center justify-between text-sm mb-2">
                              <span>{program.donated}</span>
                              <span>/{program.goal}</span>
                            </div>
                            <Progress value={progress} className="h-2" classNames={{ indicator: `bg-gradient-to-r ${program.gradient}` }} />
                          </div>
                          <div className="grid grid-cols-3 gap-2 mb-4">
                            {program.highlights.map(item => (
                              <div key={item.label} className="bg-white/5 rounded-lg p-2 text-center">
                                <p className="text-[11px] text-slate-300">{item.label}</p>
                                <p className="text-sm font-bold text-white">{item.value}</p>
                              </div>
                            ))}
                          </div>
                          <div className="bg-white/5 rounded-xl p-3 mb-4">
                            <div className="flex items-center justify-between text-sm text-white">
                              <span>Maliyet</span>
                              <Chip size="sm" className={`bg-gradient-to-r ${program.gradient} text-white font-black`}>
                                <Star className="w-3 h-3 mr-1" />
                                {program.pointCost.toLocaleString()}
                              </Chip>
                            </div>
                          </div>
                          <Button
                            className={`w-full bg-gradient-to-r ${program.gradient} text-white font-black shadow-lg`}
                            disabled={!canAfford}
                            onPress={() => setSelectedProgram(program)}
                            endContent={<ArrowRight className="w-4 h-4" />}
                          >
                            {canAfford ? 'Bağış Yap' : 'Puan Yetersiz'}
                          </Button>
                        </CardBody>
                      </Card>
                    </motion.div>
                  )
                })}
              </div>
            </section>

            {/* IMPACT TIMELINE */}
            <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <TreePine className="w-6 h-6 text-emerald-300" />
                  <h3 className="text-2xl font-black">Etki Yolculuğu</h3>
                </div>
                <div className="space-y-6 relative">
                  <div className="absolute left-7 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/60 to-purple-500/60" />
                  {impactJourney.map((step) => (
                    <div key={step.id} className="flex items-start gap-4">
                      <div className="relative z-10">
                        <div className="w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)] mt-1.5" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-300">{step.title}</p>
                        <p className="text-xl font-bold text-white">{step.value}</p>
                        <p className="text-sm text-slate-400">{step.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Card className="bg-gradient-to-br from-purple-900/60 via-slate-900/70 to-slate-950 border border-white/10 rounded-3xl shadow-2xl">
                <CardBody className="p-6 space-y-6">
                  <div className="flex items-center gap-3">
                    <Gift className="w-6 h-6 text-pink-300" />
                    <h3 className="text-2xl font-black">Kozmik Puan Akışı</h3>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-slate-200">Toplam Bağış</p>
                        <p className="text-3xl font-black text-white mt-1">{totalDonated.toLocaleString()}</p>
                      </div>
                      <Chip className="bg-white text-slate-900 font-bold">{cosmicImpact.badge}</Chip>
                    </div>
                    <Progress value={Math.min(totalDonated / 1000, 100)} className="h-3 mt-4" classNames={{ indicator: 'bg-gradient-to-r from-pink-400 to-yellow-300' }} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/5 rounded-xl p-4 text-center">
                      <p className="text-xs text-slate-300">Kalan Puan</p>
                      <p className="text-2xl font-bold text-white">{userPoints.toLocaleString()}</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-4 text-center">
                      <p className="text-xs text-slate-300">Güven Seviyesi</p>
                      <p className="text-xl font-bold text-white">{cosmicImpact.trust}</p>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </section>

            {/* MY DONATIONS */}
            <section>
              <Card className="neo-panel bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl">
                <CardBody className="p-6 md:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <h2 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent flex items-center gap-3">
                        <MessageCircle className="w-6 h-6 text-blue-300" />
                        Son Bağışlarım
                      </h2>
                      <p className="text-sm md:text-base text-slate-300">Yaptığınız tüm bağışların kaydı</p>
                    </div>
                    <Chip size="lg" className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-black w-fit">
                      {myDonations.length} Bağış
                    </Chip>
                  </div>
                  <div className="space-y-3 md:space-y-4">
                    {myDonations.map((donation, index) => (
                      <motion.div
                        key={donation.id}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ x: 5, scale: 1.01 }}
                      >
                        <Card className="bg-gradient-to-r from-white/5 to-white/2 border border-white/10">
                          <CardBody className="p-4 md:p-6">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                              <div className="text-4xl md:text-5xl flex-shrink-0">{donation.emoji}</div>
                              <div className="flex-1 min-w-0">
                                <h3 className="text-lg md:text-xl font-black text-white mb-1">
                                  {donation.amount}x {donation.title}
                                </h3>
                                <div className="flex flex-wrap items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-300">
                                  <span className="flex items-center gap-1">
                                    <Star className="w-3 h-3 md:w-4 md:h-4 text-yellow-400" />
                                    {donation.points.toLocaleString()} puan
                                  </span>
                                  <span>📅 {donation.date}</span>
                                  <Chip size="sm" color="success" variant="flat" className="text-xs">{donation.status}</Chip>
                                </div>
                              </div>
                              <Button
                                color="secondary"
                                variant="flat"
                                size="sm"
                                className="w-full sm:w-auto"
                                startContent={<Award className="w-3 h-3 md:w-4 md:h-4" />}
                                onPress={() => alert('Sertifika indiriliyor! (Demo)')}
                              >
                                Sertifika
                              </Button>
                            </div>
                          </CardBody>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </section>
          </div>
        </main>
      </div>
    </div>

    {/* Donation Modal */}
    <Modal 
      isOpen={!!selectedProgram} 
      onClose={() => setSelectedProgram(null)}
      size="lg"
      scrollBehavior="inside"
      classNames={{
        base: "bg-transparent",
        backdrop: "bg-black/60 backdrop-blur-sm",
        wrapper: "items-center justify-center p-4"
      }}
    >
      <ModalContent className="max-h-[90vh] overflow-hidden">
        {(onClose) => selectedProgram && (
          <>
            <ModalHeader className="bg-slate-900/90 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${selectedProgram.gradient} flex items-center justify-center text-3xl`}>
                  {selectedProgram.emoji}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white">{selectedProgram.title}</h3>
                  <p className="text-sm text-slate-300">{selectedProgram.description}</p>
                </div>
              </div>
            </ModalHeader>
            <ModalBody className="bg-slate-900/70 text-white space-y-5">
              <Input
                type="number"
                value={donationAmount.toString()}
                onChange={(e) => setDonationAmount(Math.max(1, parseInt(e.target.value) || 1))}
                min={1}
                size="lg"
                label="Bağış Miktarı"
                endContent={<span className="text-slate-400 text-sm">adet</span>}
              />
              <div className="bg-white/5 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-300">Miktar</span>
                  <span className="font-bold">{donationAmount} adet</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-300">Toplam</span>
                  <Chip className={`bg-gradient-to-r ${selectedProgram.gradient} text-white font-black`}>
                    <Star className="w-3 h-3 mr-1" />
                    {(selectedProgram.pointCost * donationAmount).toLocaleString()} puan
                  </Chip>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-300">Kalan Puan</span>
                  <span className="font-semibold text-emerald-300">
                    {(userPoints - selectedProgram.pointCost * donationAmount).toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="bg-white/5 rounded-2xl p-5">
                <p className="text-sm text-slate-300 mb-2">Yaratacağınız Etki</p>
                <p className="text-base">{selectedProgram.impact}</p>
              </div>
            </ModalBody>
            <ModalFooter className="bg-slate-900/90 border-t border-white/10 flex-col sm:flex-row gap-2">
              <Button variant="light" onPress={onClose} className="w-full sm:w-auto">
                İptal
              </Button>
              <Button
                className={`w-full sm:w-auto bg-gradient-to-r ${selectedProgram.gradient} text-white font-black`}
                size="lg"
                startContent={<Heart className="w-4 h-4" />}
                onPress={handleDonate}
              >
                Bağış Yap
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>

    {/* Success Modal */}
    <Modal 
      isOpen={showSuccessModal} 
      onClose={() => setShowSuccessModal(false)}
      size="lg"
      classNames={{
        base: "bg-transparent",
        backdrop: "bg-black/60 backdrop-blur-sm",
        wrapper: "items-center justify-center p-4"
      }}
    >
      <ModalContent>
        <ModalBody className="bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 text-center text-white p-10 space-y-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-7xl"
          >
            🎉
          </motion.div>
          <h3 className="text-3xl font-black">Bağış Tamamlandı!</h3>
          <p className="text-lg">
            Daha iyi bir dünya için katkın sisteme işlendi. Teşekkür ederiz!
          </p>
          <Button
            className="bg-white text-green-600 font-bold w-full"
            size="lg"
            onPress={() => setShowSuccessModal(false)}
          >
            Harika!
          </Button>
        </ModalBody>
      </ModalContent>
    </Modal>

    {/* Flying Hearts */}
    <AnimatePresence>
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: heart.y, x: heart.x, opacity: 1, scale: 0.5 }}
          animate={{ 
            y: -100, 
            x: heart.x + (Math.random() - 0.5) * 100,
            opacity: 0,
            scale: 1.5
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="fixed pointer-events-none z-[9999] text-4xl md:text-5xl"
          style={{ left: heart.x, top: heart.y }}
        >
          ❤️
        </motion.div>
      ))}
    </AnimatePresence>
    <style>{`
      .neo-light {
        background-color: #f8fafc;
        color: #0f172a;
      }
      .neo-light .neo-hero {
        background: linear-gradient(135deg, #ffffff, #eef2ff 45%, #e0f2fe) !important;
        border-color: rgba(15,23,42,0.08) !important;
        color: #0f172a;
        box-shadow: 0 35px 80px rgba(15,23,42,0.15);
      }
      .neo-light .neo-panel {
        background: rgba(255,255,255,0.94) !important;
        border-color: rgba(15,23,42,0.1) !important;
        color: #0f172a;
        box-shadow: 0 20px 60px rgba(15,23,42,0.08);
      }
      .neo-light .neo-chip,
      .neo-light .bg-white\\/10,
      .neo-light .bg-white\\/20 {
        background-color: rgba(15,23,42,0.08) !important;
        color: #0f172a !important;
        border-color: rgba(15,23,42,0.08) !important;
      }
      .neo-light .neo-heading {
        color: #0f172a !important;
      }
      .neo-light .neo-text-muted {
        color: rgba(15,23,42,0.65) !important;
      }
      .neo-light .border-white\\/10,
      .neo-light .border-white\\/20,
      .neo-light .border-white\\/30 {
        border-color: rgba(15,23,42,0.12) !important;
      }
      .neo-light .neo-toggle {
        background: rgba(255,255,255,0.95) !important;
        color: #0f172a !important;
        border-color: rgba(15,23,42,0.2) !important;
        box-shadow: 0 10px 30px rgba(15,23,42,0.15);
      }
      .neo-light .text-white {
        color: #0f172a !important;
      }
      .neo-light .text-white\\/90 {
        color: rgba(15,23,42,0.9) !important;
      }
      .neo-light .text-white\\/80 {
        color: rgba(15,23,42,0.8) !important;
      }
    `}</style>
    </>
  )
}

export default DonationPage
