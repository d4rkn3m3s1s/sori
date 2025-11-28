import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface TypingTextProps {
  text: string
  speed?: number
  className?: string
  cursorClassName?: string
  showCursor?: boolean
  loop?: boolean
  onComplete?: () => void
}

export const TypingText: React.FC<TypingTextProps> = ({
  text,
  speed = 100,
  className = '',
  cursorClassName = '',
  showCursor = true,
  loop = false,
  onComplete
}) => {
  const [displayedText, setDisplayedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    // Text değişince reset
    setDisplayedText('')
    setCurrentIndex(0)
    setIsComplete(false)
  }, [text])

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, speed)

      return () => clearTimeout(timeout)
    } else {
      setIsComplete(true)
      if (onComplete) onComplete()
      
      // Loop özelliği aktifse, bir süre bekledikten sonra baştan başla
      if (loop) {
        const resetTimeout = setTimeout(() => {
          setDisplayedText('')
          setCurrentIndex(0)
          setIsComplete(false)
        }, 2000)
        return () => clearTimeout(resetTimeout)
      }
    }
  }, [currentIndex, text, speed, loop, onComplete])

  return (
    <span className={className}>
      {displayedText}
      {showCursor && (
        <motion.span
          className={`inline-block ml-1 ${cursorClassName}`}
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        >
          |
        </motion.span>
      )}
    </span>
  )
}

export default TypingText

