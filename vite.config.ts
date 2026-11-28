import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (/[\\/]@mui[\\/]x-data-grid/.test(id)) return 'mui-datagrid'
          if (/[\\/](@mui|@emotion)[\\/]/.test(id)) return 'mui'
          if (/[\\/]@mantine[\\/]/.test(id)) return 'mantine'
          if (/[\\/]@heroui[\\/]/.test(id)) return 'heroui'
          if (/[\\/](i18next|react-i18next)/.test(id)) return 'i18n'
          if (/[\\/](react|react-dom|react-router|scheduler)[\\/]/.test(id)) return 'react'
          return
        },
      },
    },
  },
})
