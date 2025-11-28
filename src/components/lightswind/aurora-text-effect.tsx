import React from 'react'

interface AuroraTextEffectProps {
  children: React.ReactNode
  className?: string
  colors?: string[]
  duration?: number
}

export const AuroraTextEffect: React.FC<AuroraTextEffectProps> = ({
  children,
  className = '',
  colors = ['#a855f7', '#ec4899', '#f97316', '#3b82f6'],
  duration = 3
}) => {
  const gradientColors = [...colors, colors[0]].join(', ')
  
  return (
    <>
      <style>{`
        @keyframes aurora-gradient-flow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .aurora-text {
          background: linear-gradient(90deg, ${gradientColors});
          background-size: 300% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: aurora-gradient-flow ${duration}s linear infinite;
        }
      `}</style>
      <span className={`aurora-text ${className}`}>
        {children}
      </span>
    </>
  )
}

export default AuroraTextEffect

