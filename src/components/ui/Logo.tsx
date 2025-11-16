import { motion } from 'framer-motion'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  animated?: boolean
  showText?: boolean
  className?: string
}

function Logo({ 
  size = 'md', 
  animated = true, 
  showText = true, 
  className = '' 
}: LogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20'
  }

  const fontSizeClasses = {
    sm: 'h-4',
    md: 'h-5',
    lg: 'h-6',
    xl: 'h-8'
  }

  return (
    <motion.div
      className={`flex items-center space-x-1 ${className}`}
      initial={animated ? { opacity: 0, scale: 0.8 } : {}}
      animate={animated ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Logo Icon */}
      <motion.div
        className={`
          relative overflow-visible
          bg-transparent
          ${sizeClasses[size]}
          flex items-center justify-center
        `}
        whileHover={animated ? { scale: 1.1, rotate: 5 } : {}}
        transition={{ duration: 0.3 }}
      >
        <motion.img
          src="/logo/logo.png"
          alt="QRATEX Logo"
          className="w-full h-full object-contain"
          initial={animated ? { scale: 0, opacity: 0 } : {}}
          animate={animated ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
        />
      </motion.div>

      {/* Font Image */}
      {showText && (
        <motion.div
          className="flex items-center"
          initial={animated ? { opacity: 0, x: -20 } : {}}
          animate={animated ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <motion.img
            src="/logo/font.png"
            alt="QRATEX"
            className={`${fontSizeClasses[size]} object-contain`}
            style={{ height: 'auto', maxWidth: '120px' }}
            whileHover={animated ? { scale: 1.05 } : {}}
            transition={{ duration: 0.2 }}
          />
        </motion.div>
      )}
    </motion.div>
  )
}

export default Logo


