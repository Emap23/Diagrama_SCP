import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Generar source maps para debugging en producción
    sourcemap: false,
    // Minimizar con esbuild (más rápido que terser)
    minify: 'esbuild',
    // Tamaño máximo de chunk antes de advertencia (kB)
    chunkSizeWarningLimit: 500,
    rollupOptions: {
      output: {
        // Code splitting manual: separar vendor libs pesadas
        manualChunks(id) {
          // Leaflet + react-leaflet en su propio chunk
          if (id.includes('node_modules/leaflet') || id.includes('node_modules/react-leaflet')) {
            return 'vendor-leaflet';
          }
          // React core en su propio chunk
          if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/')) {
            return 'vendor-react';
          }
        },
        // Nombres de archivos con hash para cache-busting
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      },
    },
    // Comprimir assets CSS
    cssMinify: true,
    // Target moderno para menos polyfills
    target: 'es2020',
  },
  // Optimizar dependencias en dev
  optimizeDeps: {
    include: ['react', 'react-dom', 'leaflet', 'react-leaflet'],
  },
})
