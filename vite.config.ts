import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // Core React vendors
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react'
          }
          if (id.includes('node_modules/react-router')) {
            return 'vendor-router'
          }
          
          // Animation & 3D libraries
          if (id.includes('node_modules/framer-motion')) {
            return 'vendor-framer'
          }
          if (id.includes('node_modules/three') || id.includes('node_modules/vanta')) {
            return 'vendor-three'
          }
          
          // UI & Charts
          if (id.includes('node_modules/@nextui-org')) {
            return 'vendor-ui'
          }
          if (id.includes('node_modules/recharts')) {
            return 'vendor-charts'
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons'
          }
          
          // Utilities
          if (id.includes('node_modules/xlsx') || id.includes('node_modules/jspdf') || 
              id.includes('node_modules/html2canvas') || id.includes('node_modules/dompurify')) {
            return 'vendor-utils'
          }
          
          // Canvas & Particles
          if (id.includes('node_modules/canvas-confetti') || id.includes('node_modules/tsparticles')) {
            return 'vendor-particles'
          }
          
          // GSAP animations
          if (id.includes('node_modules/gsap')) {
            return 'vendor-gsap'
          }
        },
      },
    },
  },
})
