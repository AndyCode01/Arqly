import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Configuración para React Router - todas las rutas sirven index.html
    historyApiFallback: true,
  },
  build: {
    // Asegura que las rutas funcionen en producción
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
})
