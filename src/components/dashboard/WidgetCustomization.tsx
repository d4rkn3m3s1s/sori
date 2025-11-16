import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, Switch, Card, CardBody } from '@nextui-org/react'
import { Settings, Eye, EyeOff, Target, Trophy, Clock, BarChart3, Sparkles, CloudSun, Zap } from 'lucide-react'

interface Widget {
  id: string
  name: string
  description: string
  icon: any
  color: string
  enabled: boolean
}

interface WidgetCustomizationProps {
  isOpen: boolean
  onClose: () => void
  widgets: Widget[]
  onToggleWidget: (widgetId: string) => void
}

function WidgetCustomization({ isOpen, onClose, widgets, onToggleWidget }: WidgetCustomizationProps) {
  const enabledCount = widgets.filter(w => w.enabled).length

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="2xl"
      scrollBehavior="inside"
      classNames={{
        backdrop: "bg-black/50 backdrop-blur-sm",
        base: "bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-900"
      }}
    >
      <ModalContent>
        <ModalHeader className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-700">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <Settings className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              Widget Özelleştirme
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Hangi widget'ları görmek istediğini seç
            </p>
          </div>
        </ModalHeader>

        <ModalBody className="py-6">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-2 border-green-200 dark:border-green-800">
              <CardBody className="p-4">
                <div className="flex items-center gap-3">
                  <Eye className="w-8 h-8 text-green-600 dark:text-green-400" />
                  <div>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {enabledCount}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Aktif Widget
                    </p>
                  </div>
                </div>
              </CardBody>
            </Card>

            <Card className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20 border-2 border-gray-200 dark:border-gray-700">
              <CardBody className="p-4">
                <div className="flex items-center gap-3">
                  <EyeOff className="w-8 h-8 text-gray-600 dark:text-gray-400" />
                  <div>
                    <p className="text-2xl font-bold text-gray-600 dark:text-gray-400">
                      {widgets.length - enabledCount}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Gizli Widget
                    </p>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Widget List */}
          <div className="space-y-3">
            <AnimatePresence>
              {widgets.map((widget, index) => {
                const Icon = widget.icon
                return (
                  <motion.div
                    key={widget.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className={`
                      border-2 transition-all duration-300
                      ${widget.enabled
                        ? 'bg-white dark:bg-gray-800 border-purple-300 dark:border-purple-600 shadow-md'
                        : 'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 opacity-60'
                      }
                    `}>
                      <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                          {/* Widget Info */}
                          <div className="flex items-center gap-3 flex-1">
                            <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${widget.color} flex items-center justify-center`}>
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                            <div className="flex-1">
                              <h4 className={`font-bold text-sm ${widget.enabled ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                                {widget.name}
                              </h4>
                              <p className="text-xs text-gray-600 dark:text-gray-400">
                                {widget.description}
                              </p>
                            </div>
                          </div>

                          {/* Toggle Switch */}
                          <Switch
                            isSelected={widget.enabled}
                            onValueChange={() => onToggleWidget(widget.id)}
                            classNames={{
                              wrapper: widget.enabled ? 'bg-gradient-to-r from-purple-500 to-pink-500' : ''
                            }}
                          />
                        </div>
                      </CardBody>
                    </Card>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>

          {/* Info Box */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200 dark:border-blue-800"
          >
            <div className="flex items-start gap-2">
              <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                  💡 İpucu
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Widget'ları dilediğin gibi gösterip gizleyebilirsin. Değişiklikler anında uygulanır ve tarayıcında saklanır.
                </p>
              </div>
            </div>
          </motion.div>
        </ModalBody>

        <ModalFooter className="border-t border-gray-200 dark:border-gray-700">
          <Button
            color="default"
            variant="flat"
            onClick={onClose}
          >
            Kapat
          </Button>
          <Button
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold"
            onClick={onClose}
          >
            Değişiklikleri Kaydet
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

export default WidgetCustomization









