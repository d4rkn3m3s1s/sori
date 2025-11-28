import { useState } from 'react'
import { Card, CardBody, Button, Slider } from '@nextui-org/react'
import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import GiftBoxAnimation from '../components/animations/GiftBoxAnimation'

function TestGiftBoxAnimation() {
  const navigate = useNavigate()
  const [size, setSize] = useState(100)
  const [boxColor, setBoxColor] = useState('hsl(10 90% 90%)')
  const [ribbonColor, setRibbonColor] = useState('hsl(15 100% 50%)')
  const [bowColor, setBowColor] = useState('hsl(10 80% 50%)')

  const presets = [
    {
      name: 'Klasik Kırmızı',
      box: 'hsl(0 90% 90%)',
      ribbon: 'hsl(0 100% 50%)',
      bow: 'hsl(0 80% 50%)'
    },
    {
      name: 'Mavi Rüya',
      box: 'hsl(200 90% 90%)',
      ribbon: 'hsl(210 100% 50%)',
      bow: 'hsl(200 80% 50%)'
    },
    {
      name: 'Altın Lüks',
      box: 'hsl(45 90% 85%)',
      ribbon: 'hsl(45 100% 50%)',
      bow: 'hsl(40 80% 50%)'
    },
    {
      name: 'Mor Mistik',
      box: 'hsl(280 90% 90%)',
      ribbon: 'hsl(280 100% 50%)',
      bow: 'hsl(280 80% 50%)'
    },
    {
      name: 'Yeşil Doğa',
      box: 'hsl(120 90% 90%)',
      ribbon: 'hsl(120 100% 40%)',
      bow: 'hsl(120 80% 45%)'
    },
    {
      name: 'Pembe Şeker',
      box: 'hsl(330 90% 92%)',
      ribbon: 'hsl(330 100% 60%)',
      bow: 'hsl(330 80% 55%)'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Button
          variant="light"
          startContent={<ArrowLeft className="w-4 h-4" />}
          onPress={() => navigate(-1)}
          className="mb-6"
        >
          Geri Dön
        </Button>

        <h1 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-transparent bg-clip-text">
          3D Hediye Kutusu Animasyonu
        </h1>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Sol Panel - Animasyon */}
          <Card className="shadow-2xl">
            <CardBody className="p-8">
              <div className="h-[500px] flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-xl">
                <GiftBoxAnimation
                  size={size}
                  boxColor={boxColor}
                  ribbonColor={ribbonColor}
                  bowColor={bowColor}
                />
              </div>
            </CardBody>
          </Card>

          {/* Sağ Panel - Kontroller */}
          <div className="space-y-6">
            {/* Boyut Kontrolü */}
            <Card className="shadow-lg">
              <CardBody className="p-6">
                <h3 className="text-xl font-bold mb-4">Boyut Ayarı</h3>
                <Slider
                  label="Kutu Boyutu"
                  step={10}
                  minValue={50}
                  maxValue={200}
                  value={size}
                  onChange={(value) => setSize(value as number)}
                  className="max-w-md"
                  showTooltip
                  getValue={(value) => `${value}px`}
                />
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Mevcut: {size}px
                </p>
              </CardBody>
            </Card>

            {/* Renk Presetleri */}
            <Card className="shadow-lg">
              <CardBody className="p-6">
                <h3 className="text-xl font-bold mb-4">Renk Temaları</h3>
                <div className="grid grid-cols-2 gap-3">
                  {presets.map((preset, index) => (
                    <Button
                      key={index}
                      className="h-auto py-3"
                      variant="bordered"
                      onPress={() => {
                        setBoxColor(preset.box)
                        setRibbonColor(preset.ribbon)
                        setBowColor(preset.bow)
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-8 h-8 rounded-full border-2 border-white shadow-lg"
                          style={{ background: preset.ribbon }}
                        />
                        <span className="font-semibold">{preset.name}</span>
                      </div>
                    </Button>
                  ))}
                </div>
              </CardBody>
            </Card>

            {/* Manuel Renk Kontrolü */}
            <Card className="shadow-lg">
              <CardBody className="p-6">
                <h3 className="text-xl font-bold mb-4">Manuel Renk Ayarları</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Kutu Rengi</label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={boxColor}
                        onChange={(e) => setBoxColor(e.target.value)}
                        className="w-12 h-12 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={boxColor}
                        onChange={(e) => setBoxColor(e.target.value)}
                        className="flex-1 px-3 py-2 border rounded dark:bg-gray-800 dark:border-gray-700"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Kurdele Rengi</label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={ribbonColor}
                        onChange={(e) => setRibbonColor(e.target.value)}
                        className="w-12 h-12 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={ribbonColor}
                        onChange={(e) => setRibbonColor(e.target.value)}
                        className="flex-1 px-3 py-2 border rounded dark:bg-gray-800 dark:border-gray-700"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Fiyonk Rengi</label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={bowColor}
                        onChange={(e) => setBowColor(e.target.value)}
                        className="w-12 h-12 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={bowColor}
                        onChange={(e) => setBowColor(e.target.value)}
                        className="flex-1 px-3 py-2 border rounded dark:bg-gray-800 dark:border-gray-700"
                      />
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Bilgi */}
            <Card className="shadow-lg bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30">
              <CardBody className="p-6">
                <h3 className="text-xl font-bold mb-3">Animasyon Detayları</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500">•</span>
                    <span>3D CSS Transform animasyonu</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500">•</span>
                    <span>Kutu düşer, kapak açılır, kutu açılır</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500">•</span>
                    <span>İç kutu yuvarlanır ve tekrar düşer</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500">•</span>
                    <span>Sonsuz döngü - 7 saniyelik animasyon</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500">•</span>
                    <span>CodePen: @TAtAi-MAnnA</span>
                  </li>
                </ul>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TestGiftBoxAnimation

