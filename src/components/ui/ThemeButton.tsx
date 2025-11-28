import { ReactNode } from 'react'
import { Button } from '@nextui-org/react'
import { motion } from 'framer-motion'

interface ThemeButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  isLoading?: boolean
  isDisabled?: boolean
  startIcon?: ReactNode
  endIcon?: ReactNode
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  className?: string
}

export function ThemeButton({ 
  children, 
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  isDisabled = false,
  startIcon,
  endIcon,
  onClick,
  type = 'button',
  className = ''
}: ThemeButtonProps) {
  const sizeClasses = {
    sm: 'text-sm px-3 py-1.5',
    md: 'text-base px-4 py-2',
    lg: 'text-lg px-6 py-3'
  }

  const variantClasses = {
    primary: 'bg-gradient-to-r from-qratex-cyan via-qratex-purple to-qratex-magenta text-white font-semibold shadow-lg shadow-qratex-purple/30 hover:shadow-xl hover:shadow-qratex-cyan/40',
    secondary: 'bg-white dark:bg-white/10 text-gray-900 dark:text-white border border-gray-200 dark:border-white/20 hover:bg-gray-50 dark:hover:bg-white/20 font-medium',
    outline: 'bg-transparent border-2 border-qratex-cyan dark:border-qratex-purple text-qratex-cyan dark:text-qratex-purple hover:bg-qratex-cyan/10 dark:hover:bg-qratex-purple/10 font-medium',
    ghost: 'bg-transparent text-gray-700 dark:text-white/70 hover:bg-gray-100 dark:hover:bg-white/10 font-medium'
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={fullWidth ? 'w-full' : 'inline-block'}
    >
      <Button
        type={type}
        onClick={onClick}
        isLoading={isLoading}
        isDisabled={isDisabled}
        startContent={startIcon}
        endContent={endIcon}
        className={`
          ${sizeClasses[size]}
          ${variantClasses[variant]}
          ${fullWidth ? 'w-full' : ''}
          rounded-lg
          transition-all duration-300
          ${className}
        `}
      >
        {children}
      </Button>
    </motion.div>
  )
}

export default ThemeButton



