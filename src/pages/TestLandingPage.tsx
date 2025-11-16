import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Button, 
  Card, 
  CardBody, 
  Input, 
  Chip,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Slider
} from '@nextui-org/react'
import { 
  Search,
  Filter,
  Clock,
  Star,
  TrendingUp,
  Sparkles,
  ChevronDown,
  X,
  Check,
  DollarSign,
  Calendar,
  Monitor,
  ArrowRight
} from 'lucide-react'
import { ThemeToggle } from '../components/ui/ThemeToggle'
import TubesCursor from '../components/ui/TubesCursor'

// Mock data for services
const featuredServices = [
  {
    id: 1,
    title: '3D Character Modeling',
    price: 150,
    deliveryTime: 3,
    rating: 4.9,
    reviews: 127,
    image: '🎨',
    category: '3D Modeling'
  },
  {
    id: 2,
    title: 'VFX Compositing',
    price: 250,
    deliveryTime: 5,
    rating: 5.0,
    reviews: 89,
    image: '✨',
    category: 'VFX'
  },
  {
    id: 3,
    title: 'Game Asset Creation',
    price: 180,
    deliveryTime: 4,
    rating: 4.8,
    reviews: 203,
    image: '🎮',
    category: 'Game Dev'
  },
  {
    id: 4,
    title: 'Animation Services',
    price: 200,
    deliveryTime: 7,
    rating: 4.9,
    reviews: 156,
    image: '🎬',
    category: 'Animation'
  }
]

const topSellingServices = [
  {
    id: 5,
    title: 'Environment Design',
    price: 120,
    deliveryTime: 2,
    rating: 4.7,
    reviews: 312,
    image: '🌍',
    category: '3D Modeling'
  },
  {
    id: 6,
    title: 'Rigging Services',
    price: 300,
    deliveryTime: 6,
    rating: 5.0,
    reviews: 98,
    image: '🔧',
    category: 'Animation'
  },
  {
    id: 7,
    title: 'Texture Painting',
    price: 100,
    deliveryTime: 2,
    rating: 4.8,
    reviews: 245,
    image: '🖌️',
    category: '3D Modeling'
  },
  {
    id: 8,
    title: 'Motion Graphics',
    price: 175,
    deliveryTime: 4,
    rating: 4.9,
    reviews: 189,
    image: '📹',
    category: 'VFX'
  }
]

const popularServices = [
  {
    id: 9,
    title: 'UI/UX Design',
    price: 140,
    deliveryTime: 3,
    rating: 4.8,
    reviews: 267,
    image: '💻',
    category: 'Design'
  },
  {
    id: 10,
    title: 'Concept Art',
    price: 160,
    deliveryTime: 5,
    rating: 4.9,
    reviews: 178,
    image: '🎭',
    category: 'Design'
  },
  {
    id: 11,
    title: '3D Printing Models',
    price: 90,
    deliveryTime: 2,
    rating: 4.7,
    reviews: 201,
    image: '🖨️',
    category: '3D Modeling'
  },
  {
    id: 12,
    title: 'Shader Development',
    price: 220,
    deliveryTime: 5,
    rating: 5.0,
    reviews: 134,
    image: '🌈',
    category: 'Game Dev'
  }
]

const platforms = [
  'All Platforms',
  'Blender',
  'Maya',
  'Unity',
  'Unreal Engine',
  'Cinema4D',
  'After Effects',
  'Houdini',
  'Zbrush',
  'Substance'
]

function TestLandingPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState('All Platforms')
  const [priceRange, setPriceRange] = useState([0, 500])
  const [selectedDeliveryTime, setSelectedDeliveryTime] = useState<number | null>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState('Best Match')

  const deliveryTimes = Array.from({ length: 30 }, (_, i) => i + 1)

  const ServiceCard = ({ service }: { service: typeof featuredServices[0] }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="h-full hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
        <CardBody className="p-0">
          <div className="relative h-48 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 flex items-center justify-center">
            <span className="text-6xl">{service.image}</span>
            <Chip 
              className="absolute top-3 right-3"
              color="primary"
              variant="flat"
              size="sm"
            >
              {service.category}
            </Chip>
          </div>
          <div className="p-4">
            <h3 className="font-semibold text-lg mb-2 line-clamp-1">{service.title}</h3>
            <div className="flex items-center gap-2 mb-3">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{service.rating}</span>
              <span className="text-sm text-gray-500">({service.reviews})</span>
            </div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                <Clock className="w-4 h-4" />
                <span>{service.deliveryTime} Day{service.deliveryTime > 1 ? 's' : ''}</span>
              </div>
              <div className="text-lg font-bold text-purple-600 dark:text-purple-400">
                ${service.price}
              </div>
            </div>
            <Button 
              className="w-full"
              color="primary"
              variant="flat"
              endContent={<ArrowRight className="w-4 h-4" />}
            >
              View Service
            </Button>
          </div>
        </CardBody>
      </Card>
    </motion.div>
  )

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 relative">
      {/* Tubes Cursor Background Effect */}
      {typeof window !== 'undefined' && (
        <TubesCursor 
          tubeCount={5}
          colors={['#8B5CF6', '#EC4899', '#3B82F6', '#10B981', '#F59E0B']}
          lightColors={['#A78BFA', '#F472B6', '#60A5FA', '#34D399', '#FBBF24']}
          lightIntensity={300}
        />
      )}
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Ally3D
              </h1>
              <nav className="hidden md:flex items-center gap-6">
                <a href="#" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400">
                  Services
                </a>
                <a href="#" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400">
                  How It Works?
                </a>
                <a href="#" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400">
                  Post Project
                </a>
                <a href="#" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400">
                  Asset Market
                </a>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="light" size="sm">
                Become a Creator
              </Button>
              <Button color="primary" size="sm">
                Get Started
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50/90 via-pink-50/90 to-blue-50/90 dark:from-gray-900/90 dark:via-purple-900/30 dark:to-pink-900/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Chip 
              className="mb-4"
              color="primary"
              variant="flat"
              startContent={<Sparkles className="w-4 h-4" />}
            >
              Studio Quality, On Demand
            </Chip>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              Hire Top Talent for 3D, VFX,<br />
              Game Development & More
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Connect with experienced professionals offering high-quality services across the entire 3D industry.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Button 
                color="primary" 
                size="lg"
                className="px-8"
                endContent={<ArrowRight className="w-5 h-5" />}
              >
                Hire Talent
              </Button>
              <Button 
                variant="bordered" 
                size="lg"
                className="px-8"
              >
                Explore Services
              </Button>
            </div>
          </motion.div>

          {/* Trusted By Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-16"
          >
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Trusted by artists worldwide</p>
            <div className="flex items-center justify-center gap-8 flex-wrap opacity-60">
              {Array.from({ length: 12 }).map((_, i) => (
                <div 
                  key={i}
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-200 to-pink-200 dark:from-purple-800 dark:to-pink-800 flex items-center justify-center text-2xl"
                >
                  🎨
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search and Filters Section */}
      <section className="sticky top-16 z-40 bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <Input
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              startContent={<Search className="w-5 h-5 text-gray-400" />}
              className="flex-1"
              size="lg"
            />

            {/* Filter Button */}
            <Button
              variant={showFilters ? "solid" : "bordered"}
              color={showFilters ? "primary" : "default"}
              startContent={<Filter className="w-4 h-4" />}
              onPress={() => setShowFilters(!showFilters)}
            >
              Filters
            </Button>

            {/* Sort Dropdown */}
            <Dropdown>
              <DropdownTrigger>
                <Button
                  variant="bordered"
                  endContent={<ChevronDown className="w-4 h-4" />}
                  className="min-w-[150px]"
                >
                  {sortBy}
                </Button>
              </DropdownTrigger>
              <DropdownMenu
                aria-label="Sort options"
                selectedKeys={[sortBy]}
                onSelectionChange={(keys) => {
                  const selected = Array.from(keys)[0] as string
                  setSortBy(selected)
                }}
              >
                <DropdownItem key="Best Match">Best Match</DropdownItem>
                <DropdownItem key="Most Sales">Most Sales</DropdownItem>
                <DropdownItem key="Newest">Newest</DropdownItem>
                <DropdownItem key="Oldest">Oldest</DropdownItem>
                <DropdownItem key="Price: Low To High">Price: Low To High</DropdownItem>
                <DropdownItem key="Price: High To Low">Price: High To Low</DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-800"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Budget Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    Budget
                  </label>
                  <div className="space-y-2">
                    <Slider
                      step={10}
                      minValue={0}
                      maxValue={1000}
                      value={priceRange}
                      onChange={(value) => setPriceRange(value as number[])}
                      className="max-w-md"
                    />
                    <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Delivery Time Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Delivery Time
                  </label>
                  <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                    {deliveryTimes.slice(0, 10).map((day) => (
                      <Chip
                        key={day}
                        variant={selectedDeliveryTime === day ? "solid" : "flat"}
                        color={selectedDeliveryTime === day ? "primary" : "default"}
                        onPress={() => setSelectedDeliveryTime(selectedDeliveryTime === day ? null : day)}
                        className="cursor-pointer"
                      >
                        {day} Day{day > 1 ? 's' : ''}
                      </Chip>
                    ))}
                  </div>
                </div>

                {/* Platform Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 flex items-center gap-2">
                    <Monitor className="w-4 h-4" />
                    Platform
                  </label>
                  <Dropdown>
                    <DropdownTrigger>
                      <Button
                        variant="bordered"
                        endContent={<ChevronDown className="w-4 h-4" />}
                        className="w-full justify-between"
                      >
                        {selectedPlatform}
                      </Button>
                    </DropdownTrigger>
                    <DropdownMenu
                      aria-label="Platform selection"
                      selectedKeys={[selectedPlatform]}
                      onSelectionChange={(keys) => {
                        const selected = Array.from(keys)[0] as string
                        setSelectedPlatform(selected)
                      }}
                    >
                      {platforms.map((platform) => (
                        <DropdownItem key={platform}>{platform}</DropdownItem>
                      ))}
                    </DropdownMenu>
                  </Dropdown>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 mt-4">
                <Button
                  variant="light"
                  size="sm"
                  onPress={() => {
                    setPriceRange([0, 500])
                    setSelectedDeliveryTime(null)
                    setSelectedPlatform('All Platforms')
                  }}
                >
                  Clear All
                </Button>
                <Button
                  color="primary"
                  size="sm"
                  onPress={() => setShowFilters(false)}
                >
                  Apply
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Services */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Services</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Top-tier services, personally selected by the Ally3D team.
              </p>
            </div>
            <Button variant="light" endContent={<ArrowRight className="w-4 h-4" />}>
              Start Exploring
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </section>

        {/* Top Selling Services */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold mb-2 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-purple-600" />
                Top Selling Services
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                The most requested and consistently top-rated services on the platform.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topSellingServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </section>

        {/* Most Popular Services This Week */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">Most Popular Services This Week</h2>
              <p className="text-gray-600 dark:text-gray-400">
                This week's most booked services — see what's in demand among creators and studios right now.
              </p>
            </div>
            <Button variant="light" endContent={<ArrowRight className="w-4 h-4" />}>
              Start Exploring
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-gray-50/90 dark:bg-gray-800/90 backdrop-blur-sm border-t border-gray-200 dark:border-gray-700 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-4">For Creators</h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-purple-600 dark:hover:text-purple-400">Become a Creator</a></li>
                <li><a href="#" className="hover:text-purple-600 dark:hover:text-purple-400">Help Center</a></li>
                <li><a href="#" className="hover:text-purple-600 dark:hover:text-purple-400">How it works?</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">For Clients</h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-purple-600 dark:hover:text-purple-400">Post Project</a></li>
                <li><a href="#" className="hover:text-purple-600 dark:hover:text-purple-400">Community</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-purple-600 dark:hover:text-purple-400">About</a></li>
                <li><a href="#" className="hover:text-purple-600 dark:hover:text-purple-400">Blog</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-purple-600 dark:hover:text-purple-400">Terms of Services</a></li>
                <li><a href="#" className="hover:text-purple-600 dark:hover:text-purple-400">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700 text-center text-sm text-gray-600 dark:text-gray-400">
            <p>Copyright 2025 Ally3D. All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default TestLandingPage

