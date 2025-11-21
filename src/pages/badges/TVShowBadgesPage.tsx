import { useState, useMemo, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  Card, CardBody, Button, Chip, Input, Modal,
  ModalContent, ModalHeader, ModalBody, ModalFooter, Progress
} from '@nextui-org/react'
import {
  Search, Sparkles, Tv, Star, Trophy, Filter,
  Flame, Infinity, Gem, Layers, ArrowRight, X
} from 'lucide-react'
import * as THREE from 'three'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import { TV_SHOW_BADGES, GENRE_STATS, TOTAL_TV_BADGES } from '../../data/tvShowBadges'
import { Badge } from '../../types/badge'

const rarityFilters = [
  { id: 'all', label: 'Tüm Nadirlikler', icon: Infinity },
  { id: 'legendary', label: 'Legendary', icon: Flame },
  { id: 'epic', label: 'Epic', icon: Gem },
  { id: 'rare', label: 'Rare', icon: Star },
  { id: 'common', label: 'Common', icon: Layers }
]

const heroStats = [
  { label: 'Toplam Rozet', value: TOTAL_TV_BADGES.toString(), icon: Trophy, gradient: 'from-cyan-400 to-blue-500' },
  { label: 'Anlık Koleksiyoner', value: '4.2K', icon: Sparkles, gradient: 'from-purple-400 to-pink-500' },
  { label: 'Kozmik Etki Skoru', value: '97 / 100', icon: Star, gradient: 'from-amber-400 to-orange-500' }
]

function CosmicCanvas() {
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

    const starsGeometry = new THREE.BufferGeometry()
    const starCount = 800
    const positions = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 20
    }
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const starsMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.03 })
    const stars = new THREE.Points(starsGeometry, starsMaterial)
    scene.add(stars)

    const ambient = new THREE.AmbientLight(0xffffff, 1.2)
    const point = new THREE.PointLight(0x9333ea, 2, 50)
    point.position.set(2, 4, 4)
    scene.add(ambient, point)

    let frameId: number
    const animate = () => {
      frameId = requestAnimationFrame(animate)
      crystal.rotation.x += 0.003
      crystal.rotation.y += 0.004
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
  }, [])

  return (
    <div ref={mountRef} className="absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.2),transparent_60%)] pointer-events-none" />
    </div>
  )
}

function TVShowBadgesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('all')
  const [selectedRarity, setSelectedRarity] = useState('all')
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null)
  const [isLightTheme, setIsLightTheme] = useState(false)

  const unlockedBadgeIds = TV_SHOW_BADGES.filter(b => b.unlocked).map(b => b.id)
  const totalUnlocked = unlockedBadgeIds.length
  const totalPoints = TV_SHOW_BADGES
    .filter(b => unlockedBadgeIds.includes(b.id))
    .reduce((sum, b) => sum + b.points, 0)
  const completionPercentage = Math.round((totalUnlocked / TOTAL_TV_BADGES) * 100)

  const filteredBadges = useMemo(() => {
    return TV_SHOW_BADGES.filter(badge => {
      const matchesSearch =
        badge.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        badge.showName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        badge.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesGenre = selectedGenre === 'all' || badge.genre === selectedGenre
      const matchesRarity = selectedRarity === 'all' || badge.rarity === selectedRarity
      return matchesSearch && matchesGenre && matchesRarity
    })
  }, [searchQuery, selectedGenre, selectedRarity])

  const genres = useMemo(() => ['all', ...Object.keys(GENRE_STATS)], [])

  return (
    <>
    <div className={`neo-theme ${isLightTheme ? 'neo-light' : 'neo-dark'} flex h-screen ${isLightTheme ? 'bg-slate-50 text-slate-900' : 'bg-slate-950 text-white'}`}>
        <Sidebar userType="customer" />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header 
            title="🌌 TV Badge Nebulası" 
            subtitle="Favori karakterlerin kozmik koleksiyonu" 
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
              <section className="neo-hero relative rounded-[40px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 overflow-hidden shadow-[0_40px_120px_rgb(15,23,42,0.7)]">
                <CosmicCanvas />
                <div className="relative z-10 grid lg:grid-cols-[1.2fr_0.8fr] gap-10 p-8 md:p-12">
                  <div className="space-y-6">
                    <Chip className="bg-white/10 border border-white/20 text-white font-semibold w-fit">
                      <Sparkles className="w-4 h-4 mr-2" /> NeoCharity x TV Nebulası
                    </Chip>
                    <motion.h1 
                      className="neo-heading text-4xl md:text-6xl font-black leading-tight bg-gradient-to-r from-cyan-300 via-purple-300 to-pink-300 bg-clip-text text-transparent"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      Kozmik rozet koleksiyonunla ekrana hükmet.
                    </motion.h1>
                    <p className="neo-text-muted text-lg md:text-xl text-slate-200 max-w-2xl">
                      Game of Thrones’tan Stranger Things’e, 80+ karakter rozetini kozmik cam kartlarda keşfet. 
                      Filtrele, ara, etki metriklerini izle.
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <Button
                        size="lg"
                        className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-white font-bold px-8 py-6 shadow-2xl"
                        onPress={() => setSelectedGenre('all')}
                        startContent={<Tv className="w-5 h-5" />}
                      >
                        Tüm Kozmik Rozetler
                      </Button>
                      <Button
                        size="lg"
                        variant="bordered"
                        className="border-white/30 text-white font-semibold px-8 py-6"
                        onPress={() => {
                          setSelectedRarity('legendary')
                        }}
                      >
                        Legendary Koleksiyon
                      </Button>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-4">
                      {heroStats.map(stat => (
                        <div key={stat.label} className="bg-white/5 border border-white/10 rounded-2xl p-4">
                          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center mb-3`}>
                            <stat.icon className="w-6 h-6 text-white" />
                          </div>
                          <p className="text-xs text-slate-300">{stat.label}</p>
                          <p className="text-2xl font-black">{stat.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-5">
                    <Card className="neo-panel bg-white/5 border border-white/10 backdrop-blur-3xl shadow-2xl">
                      <CardBody className="p-6 space-y-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-sm text-slate-300">Kullanılabilir Rozet</p>
                            <p className="text-4xl font-black">{TOTAL_TV_BADGES}</p>
                          </div>
                          <div className="bg-gradient-to-br from-cyan-400 to-purple-500 w-14 h-14 rounded-2xl flex items-center justify-center">
                            <Star className="w-7 h-7 text-white" />
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-slate-300 mb-2">Koleksiyon Tamamlanma</p>
                          <Progress value={completionPercentage} className="h-2" classNames={{ indicator: 'bg-gradient-to-r from-cyan-400 to-purple-500' }} />
                          <p className="text-sm text-slate-200 mt-2">{completionPercentage}% tamamlandı</p>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-white/5 rounded-xl p-3 text-center">
                            <p className="text-xs text-slate-300">Kazanılan</p>
                            <p className="text-lg font-bold">{totalUnlocked}</p>
                          </div>
                          <div className="bg-white/5 rounded-xl p-3 text-center">
                            <p className="text-xs text-slate-300">Toplam Puan</p>
                            <p className="text-lg font-bold">{totalPoints.toLocaleString()}</p>
                          </div>
                        </div>
                      </CardBody>
                    </Card>
                    <div className="bg-white/5 rounded-3xl border border-white/10 p-6 space-y-4">
                      <div className="flex items-center gap-3">
                        <Tv className="w-5 h-5 text-cyan-300" />
                        <span className="text-slate-200">Kozmik Genre Spektrumu</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {Object.entries(GENRE_STATS).slice(0,4).map(([genre, count]) => (
                          <div key={genre} className="bg-white/5 rounded-xl p-3 text-center">
                            <p className="text-xs text-slate-300">{genre}</p>
                            <p className="text-lg font-bold">{count}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Filters */}
              <section className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-2xl space-y-6">
                <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr]">
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    label="Rozet veya karakter ara"
                    startContent={<Search className="w-4 h-4 text-slate-400" />}
                    classNames={{
                      inputWrapper: "bg-white/5 border border-white/10 text-white"
                    }}
                  />
                  <Button
                    variant="flat"
                    className="bg-white/10 border border-white/20 text-white"
                    startContent={<Filter className="w-4 h-4" />}
                    onPress={() => setSelectedGenre('all')}
                  >
                    Filtreleri Sıfırla
                  </Button>
                </div>

                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  {rarityFilters.map(option => (
                    <Button
                      key={option.id}
                      className={`flex items-center gap-2 rounded-full px-5 ${
                        selectedRarity === option.id
                          ? 'bg-white text-slate-900 font-bold'
                          : 'bg-white/10 text-white border border-white/20'
                      }`}
                      onPress={() => setSelectedRarity(option.id)}
                    >
                      <option.icon className="w-4 h-4" />
                      {option.label}
                    </Button>
                  ))}
                </div>

                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  {genres.map(genre => (
                    <Chip
                      key={genre}
                      className={`cursor-pointer rounded-full px-4 ${
                        selectedGenre === genre
                          ? 'bg-white text-slate-900 font-bold'
                          : 'bg-white/10 text-white border border-white/20'
                      }`}
                      onClick={() => setSelectedGenre(genre)}
                    >
                      {genre === 'all' ? `Tümü (${TOTAL_TV_BADGES})` : `${genre} (${GENRE_STATS[genre as keyof typeof GENRE_STATS]})`}
                    </Chip>
                  ))}
                </div>
              </section>

              {/* Badge grid */}
              <section className="space-y-10">
                {genres.filter(g => g === 'all' ? false : filteredBadges.some(b => b.genre === g)).map((genre) => {
                  const genreBadges = filteredBadges.filter(b => b.genre === genre)
                  if (genreBadges.length === 0) return null
                  return (
                    <div key={genre} className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                          <Tv className="w-6 h-6 text-slate-200" />
                        </div>
                        <div>
                          <h2 className="text-2xl font-black">{genre}</h2>
                          <p className="text-sm text-slate-400">{genreBadges.length} rozet</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                        {genreBadges.map((badge, index) => {
                          const gradient = badge.gradient ?? 'from-purple-500 to-pink-500'
                          return (
                          <motion.div
                            key={badge.id}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ y: -8 }}
                          >
                            <Card className="neo-panel relative bg-white/5 border border-white/10 backdrop-blur-2xl h-full shadow-xl overflow-hidden">
                              <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-5`} />
                              <CardBody className="relative p-5 flex flex-col h-full">
                                <div className="flex items-start justify-between mb-4">
                                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-4xl border border-white/20 shadow-lg`}>
                                    {badge.svgPath ? (
                                      <img src={badge.svgPath} alt={badge.name} className="w-14 h-14 object-contain" />
                                    ) : (
                                      badge.icon ?? '✨'
                                    )}
                                  </div>
                                  <Chip className="bg-white/10 text-white border border-white/20">
                                    {badge.points} puan
                                  </Chip>
                                </div>
                                <h3 className="text-lg font-black text-white mb-1">{badge.name}</h3>
                                {badge.showName && (
                                  <p className="text-xs text-slate-400 mb-2 flex items-center gap-1">
                                    <Tv className="w-3 h-3" /> {badge.showName}
                                  </p>
                                )}
                                <p className="text-sm text-slate-300 flex-1">{badge.description}</p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                  <Chip size="sm" className="bg-white/10 border border-white/20 text-white text-xs">
                                    {badge.genre}
                                  </Chip>
                                  <Chip size="sm" className="bg-white/10 border border-white/20 text-white text-xs">
                                    {badge.rarity.toUpperCase()}
                                  </Chip>
                                </div>
                                <Button
                                  className={`w-full mt-4 bg-gradient-to-r ${gradient} text-white font-bold shadow-lg`}
                                  endContent={<ArrowRight className="w-4 h-4" />}
                                  onPress={() => setSelectedBadge(badge)}
                                >
                                  İncele
                                </Button>
                              </CardBody>
                            </Card>
                          </motion.div>
                        )})}
                      </div>
                    </div>
                  )
                })}

                {filteredBadges.filter(b => b.genre === undefined || b.genre === '').length > 0 && (
                  <div>
                    <h2 className="text-2xl font-black mb-4">Diğer</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                      {filteredBadges.filter(b => !b.genre).map(badge => (
                        <Card key={badge.id} className="neo-panel bg-white/5 border border-white/10 backdrop-blur-2xl h-full shadow-xl">
                          <CardBody className="p-5">
                            <h3 className="text-lg font-black">{badge.name}</h3>
                            <p className="text-sm text-slate-300">{badge.description}</p>
                          </CardBody>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {filteredBadges.length === 0 && (
                  <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10">
                    <Tv className="w-16 h-16 mx-auto text-slate-400 mb-4" />
                    <p className="text-lg text-slate-300">Filtrelere uygun rozet bulunamadı.</p>
                    <Button className="mt-4 bg-white text-slate-900 font-bold" onPress={() => {
                      setSelectedGenre('all')
                      setSelectedRarity('all')
                      setSearchQuery('')
                    }}>
                      Filtreleri Temizle
                    </Button>
                  </div>
                )}
              </section>
            </div>
          </main>
        </div>
      </div>

      <Modal 
        isOpen={!!selectedBadge}
        onClose={() => setSelectedBadge(null)}
        size="lg"
        classNames={{
          base: "bg-transparent",
          backdrop: "bg-black/60 backdrop-blur-sm",
          wrapper: "items-center justify-center p-4"
        }}
      >
        <ModalContent>
          {(onClose) => selectedBadge && (
            <>
              <ModalHeader className="bg-slate-900/90 text-white flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-black">{selectedBadge.name}</h3>
                  {selectedBadge.showName && (
                    <p className="text-sm text-slate-300 flex items-center gap-2">
                      <Tv className="w-4 h-4" /> {selectedBadge.showName}
                    </p>
                  )}
                </div>
                <Button isIconOnly variant="light" onPress={onClose}>
                  <X className="w-4 h-4" />
                </Button>
              </ModalHeader>
              <ModalBody className="bg-slate-900/80 text-white space-y-4">
                <div className={`w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br ${selectedBadge.gradient ?? 'from-purple-500 to-pink-500'} flex items-center justify-center`}>
                  {selectedBadge.svgPath ? (
                    <img src={selectedBadge.svgPath} alt={selectedBadge.name} className="w-20 h-20 object-contain" />
                  ) : (
                    <span className="text-4xl">{selectedBadge.icon ?? '✨'}</span>
                  )}
                </div>
                <p className="text-slate-200">{selectedBadge.description}</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 rounded-xl p-3 text-center">
                    <p className="text-xs text-slate-300">Nadirlik</p>
                    <p className="text-lg font-bold">{selectedBadge.rarity.toUpperCase()}</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 text-center">
                    <p className="text-xs text-slate-300">Puan</p>
                    <p className="text-lg font-bold">{selectedBadge.points}</p>
                  </div>
                </div>
                {selectedBadge.requirement && (
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-xs text-slate-300">Kazanma Kriteri</p>
                    <p className="text-sm text-white">{selectedBadge.requirement.value}</p>
                  </div>
                )}
              </ModalBody>
              <ModalFooter className="bg-slate-900/90">
                <Button className="bg-white text-slate-900 font-bold w-full" onPress={onClose}>
                  Anlaşıldı
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
      <style>{`
        .neo-light {
          background-color: #f8fafc;
          color: #0f172a;
        }
        .neo-light .neo-hero {
          background: linear-gradient(135deg, #ffffff, #eef2ff 45%, #e0f2fe) !important;
          border-color: rgba(15,23,42,0.08) !important;
          color: #0f172a;
          box-shadow: 0 35px 80px rgba(15,23,42,0.1);
        }
        .neo-light .neo-panel {
          background: rgba(255,255,255,0.94) !important;
          border-color: rgba(15,23,42,0.1) !important;
          color: #0f172a;
          box-shadow: 0 20px 60px rgba(15,23,42,0.08);
        }
        .neo-light .neo-heading {
          color: #0f172a !important;
        }
        .neo-light .neo-text-muted {
          color: rgba(15,23,42,0.65) !important;
        }
        .neo-light .text-white {
          color: #0f172a !important;
        }
        .neo-light .text-white\\/90 {
          color: rgba(15,23,42,0.9) !important;
        }
        .neo-light .bg-white\\/10,
        .neo-light .bg-white\\/20 {
          background-color: rgba(15,23,42,0.08) !important;
          color: #0f172a !important;
          border-color: rgba(15,23,42,0.12) !important;
        }
        .neo-light .border-white\\/10,
        .neo-light .border-white\\/20 {
          border-color: rgba(15,23,42,0.12) !important;
        }
        .neo-light .neo-toggle {
          background: rgba(255,255,255,0.95) !important;
          color: #0f172a !important;
          border-color: rgba(15,23,42,0.2) !important;
          box-shadow: 0 10px 25px rgba(15,23,42,0.12);
        }
      `}</style>
    </>
  )
}

export default TVShowBadgesPage

