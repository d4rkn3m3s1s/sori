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
    // Performance optimizations
    target: 'es2015',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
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
          
          // Animation libraries - split separately for lazy loading
          if (id.includes('node_modules/framer-motion')) {
            return 'vendor-framer'
          }
          
          // 3D libraries - separate chunk for lazy loading on login pages only
          if (id.includes('node_modules/three')) {
            return 'vendor-three'
          }
          if (id.includes('node_modules/vanta')) {
            return 'vendor-vanta'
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
          
          // Utilities - split into smaller chunks
          if (id.includes('node_modules/xlsx')) {
            return 'vendor-xlsx'
          }
          if (id.includes('node_modules/jspdf') || id.includes('node_modules/html2canvas')) {
            return 'vendor-pdf'
          }
          if (id.includes('node_modules/dompurify')) {
            return 'vendor-sanitize'
          }
          
          // Canvas & Particles
          if (id.includes('node_modules/canvas-confetti') || id.includes('node_modules/tsparticles')) {
            return 'vendor-particles'
          }
          
          // GSAP animations
          if (id.includes('node_modules/gsap')) {
            return 'vendor-gsap'
          }
          
          // Lottie animations
          if (id.includes('node_modules/@lottiefiles')) {
            return 'vendor-lottie'
          }
        },
      },
    },
  },
  // Development server optimizations
  server: {
    hmr: {
      overlay: false,
    },
  },
  // Optimize dependencies
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      '@nextui-org/react',
      'framer-motion',
      'lucide-react',
    ],
    exclude: ['three', 'vanta'], // Lazy load heavy 3D libraries
  },
})
