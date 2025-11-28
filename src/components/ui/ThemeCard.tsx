import { ReactNode } from 'react'
import { Card, CardBody, CardHeader, CardFooter } from '@nextui-org/react'
import { motion } from 'framer-motion'

interface ThemeCardProps {
  children: ReactNode
  header?: ReactNode
  footer?: ReactNode
  className?: string
  hover?: boolean
  gradient?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
  onClick?: () => void
}

export function ThemeCard({ 
  children, 
  header, 
  footer, 
  className = '', 
  hover = false,
  gradient = false,
  padding = 'md',
  onClick 
}: ThemeCardProps) {
  const paddingClasses = {
    none: 'p-0',
    sm: 'p-3 sm:p-4',
    md: 'p-4 sm:p-6',
    lg: 'p-6 sm:p-8'
  }

  const cardContent = (
    <Card 
      className={`
        bg-white dark:bg-qratex-surface 
        border border-gray-200 dark:border-white/10 
        shadow-lg dark:shadow-qratex-purple/10
        ${hover ? 'hover:shadow-xl dark:hover:shadow-qratex-purple/20 hover:border-qratex-cyan/30 dark:hover:border-qratex-cyan/30 hover:scale-[1.02] cursor-pointer' : ''}
        ${gradient ? 'bg-gradient-to-br from-white to-gray-50 dark:from-qratex-surface dark:to-qratex-dark' : ''}
        transition-all duration-300
        ${className}
      `}
      onClick={onClick}
    >
      {header && (
        <CardHeader className="border-b border-gray-200 dark:border-white/10">
          {header}
        </CardHeader>
      )}
      <CardBody className={paddingClasses[padding]}>
        {children}
      </CardBody>
      {footer && (
        <CardFooter className="border-t border-gray-200 dark:border-white/10">
          {footer}
        </CardFooter>
      )}
    </Card>
  )

  if (hover) {
    return (
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
      >
        {cardContent}
      </motion.div>
    )
  }

  return cardContent
}

export default ThemeCard



