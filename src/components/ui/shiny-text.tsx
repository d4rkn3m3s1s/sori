import React from 'react'

interface ShinyTextProps {
  children: React.ReactNode
  className?: string
  shimmerWidth?: number
  speed?: number
}

export const ShinyText: React.FC<ShinyTextProps> = ({
  children,
  className = '',
  shimmerWidth = 100,
  speed = 3
}) => {
  return (
    <>
      <style>{`
        @keyframes shimmer-slide {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .shiny-text {
          position: relative;
          display: inline-block;
          overflow: hidden;
          vertical-align: baseline;
        }
        .shiny-text::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: ${shimmerWidth}px;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.6),
            transparent
          );
          animation: shimmer-slide ${speed}s infinite;
        }
      `}</style>
      <span className={`shiny-text ${className}`}>
        {children}
      </span>
    </>
  )
}

export default ShinyText

