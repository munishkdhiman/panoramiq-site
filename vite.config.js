import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  plugins: [react()],

  // Always '/' — Vercel serves from root (not a GitHub Pages subdirectory)
  base: '/',

  build: {
    // Lower chunk size warning to 400kB
    chunkSizeWarningLimit: 400,

    rollupOptions: {
      output: {
        // Split vendor code into separate cacheable chunks
        manualChunks(id) {
          // React core — tiny, always cached separately
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react'
          }
          // Framer Motion — heavy animation library
          if (id.includes('node_modules/framer-motion')) {
            return 'vendor-framer'
          }
          // Pannellum viewer — only needed for TourDemo
          if (id.includes('node_modules/pannellum') || id.includes('pannellum')) {
            return 'vendor-pannellum'
          }
          // Lucide icons — medium sized
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons'
          }
          // EmailJS — only needed on contact submit
          if (id.includes('node_modules/@emailjs')) {
            return 'vendor-emailjs'
          }
        },
      },
    },

    // Inline assets smaller than 4kB as base64
    assetsInlineLimit: 4096,

    // Disable source maps in production for smaller bundles
    sourcemap: false,
  },

  // Enable CSS code splitting
  css: {
    modules: {
      localsConvention: 'camelCase',
    },
  },
}))
