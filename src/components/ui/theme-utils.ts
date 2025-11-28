// Theme-aware utility components and functions
export { ThemeCard } from './ThemeCard'
export { ThemeButton } from './ThemeButton'
export { ResponsiveContainer } from './ResponsiveContainer'

// Theme-aware class name generators
export const themeClasses = {
  // Card classes
  card: 'bg-white dark:bg-qratex-surface border border-gray-200 dark:border-white/10 rounded-xl shadow-lg dark:shadow-qratex-purple/10',
  cardHover: 'bg-white dark:bg-qratex-surface border border-gray-200 dark:border-white/10 rounded-xl shadow-lg dark:shadow-qratex-purple/10 hover:shadow-xl dark:hover:shadow-qratex-purple/20 hover:border-qratex-cyan/30 dark:hover:border-qratex-cyan/30 transition-all duration-300',
  
  // Text classes
  text: 'text-gray-900 dark:text-white',
  textSecondary: 'text-gray-600 dark:text-white/70',
  textMuted: 'text-gray-500 dark:text-white/50',
  
  // Background classes
  bg: 'bg-white dark:bg-qratex-dark',
  bgSurface: 'bg-gray-50 dark:bg-qratex-surface',
  bgHover: 'hover:bg-gray-100 dark:hover:bg-white/5',
  
  // Border classes
  border: 'border-gray-200 dark:border-white/10',
  borderHover: 'border-gray-200 dark:border-white/10 hover:border-qratex-cyan/30 dark:hover:border-qratex-cyan/30',
  
  // Input classes
  input: 'bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-white/40 focus:border-qratex-cyan dark:focus:border-qratex-purple focus:ring-2 focus:ring-qratex-cyan/20 dark:focus:ring-qratex-purple/20',
  
  // Button classes
  buttonPrimary: 'bg-gradient-to-r from-qratex-cyan via-qratex-purple to-qratex-magenta text-white font-semibold shadow-lg shadow-qratex-purple/30 hover:shadow-xl hover:shadow-qratex-cyan/40',
  buttonSecondary: 'bg-white dark:bg-white/10 text-gray-900 dark:text-white border border-gray-200 dark:border-white/20 hover:bg-gray-50 dark:hover:bg-white/20',
  
  // Responsive classes
  responsivePadding: 'p-4 sm:p-6 md:p-8',
  responsivePaddingX: 'px-4 sm:px-6 md:px-8 lg:px-12',
  responsivePaddingY: 'py-4 sm:py-6 md:py-8',
  responsiveGap: 'gap-3 sm:gap-4 md:gap-6 lg:gap-8',
  responsiveText: 'text-sm sm:text-base md:text-lg',
  responsiveHeading: 'text-2xl sm:text-3xl md:text-4xl lg:text-5xl',
}

// Responsive breakpoint helper
export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
}

// Check if mobile
export const isMobile = () => {
  if (typeof window === 'undefined') return false
  return window.innerWidth < 768
}

// Check if tablet
export const isTablet = () => {
  if (typeof window === 'undefined') return false
  return window.innerWidth >= 768 && window.innerWidth < 1024
}

// Check if desktop
export const isDesktop = () => {
  if (typeof window === 'undefined') return false
  return window.innerWidth >= 1024
}

// Get current breakpoint
export const getCurrentBreakpoint = () => {
  if (typeof window === 'undefined') return 'sm'
  const width = window.innerWidth
  if (width < 640) return 'xs'
  if (width < 768) return 'sm'
  if (width < 1024) return 'md'
  if (width < 1280) return 'lg'
  if (width < 1536) return 'xl'
  return '2xl'
}



