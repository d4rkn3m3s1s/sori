import { ReactNode } from 'react'

interface ResponsiveContainerProps {
  children: ReactNode
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'
  padding?: boolean
  className?: string
}

export function ResponsiveContainer({ 
  children, 
  maxWidth = '2xl',
  padding = true,
  className = ''
}: ResponsiveContainerProps) {
  const maxWidthClasses = {
    sm: 'max-w-screen-sm',
    md: 'max-w-screen-md',
    lg: 'max-w-screen-lg',
    xl: 'max-w-screen-xl',
    '2xl': 'max-w-screen-2xl',
    full: 'max-w-full'
  }

  return (
    <div 
      className={`
        w-full 
        ${maxWidthClasses[maxWidth]} 
        mx-auto 
        ${padding ? 'px-4 sm:px-6 md:px-8 lg:px-12' : ''} 
        ${className}
      `}
    >
      {children}
    </div>
  )
}

export default ResponsiveContainer



