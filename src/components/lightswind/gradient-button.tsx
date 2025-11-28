import React from 'react'
import { motion } from 'framer-motion'

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'accent'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export const GradientButton: React.FC<GradientButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  disabled,
  type = 'button',
  ...props
}) => {
  const variants = {
    primary: 'from-qratex-cyan via-qratex-purple to-qratex-magenta',
    secondary: 'from-qratex-purple via-qratex-magenta to-qratex-cyan',
    accent: 'from-qratex-magenta via-qratex-cyan to-qratex-purple'
  }

  const sizes = {
    sm: 'h-8 px-3 text-sm min-w-16',
    md: 'h-10 px-4 text-sm min-w-20',
    lg: 'h-12 px-6 text-base min-w-24'
  }

  return (
    <>
      <style>{`
        @keyframes gradient-shift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        .gradient-button {
          background-size: 200% 200%;
          animation: gradient-shift 3s ease infinite;
          position: relative;
          overflow: hidden;
        }
        .gradient-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.3),
            transparent
          );
          transition: left 0.5s;
        }
        .gradient-button:hover::before {
          left: 100%;
        }
      `}</style>
      <motion.button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`gradient-button inline-flex items-center justify-center gap-2 bg-gradient-to-r ${variants[variant]} text-white font-semibold rounded-lg ${sizes[size]} ${className} transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed`}
        whileHover={disabled ? {} : { scale: 1.05 }}
        whileTap={disabled ? {} : { scale: 0.95 }}
      >
        {children}
      </motion.button>
    </>
  )
}

export default GradientButton

