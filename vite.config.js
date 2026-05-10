import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  server: {
    // Configuración para React Router - todas las rutas sirven index.html
    historyApiFallback: true,
  },
  build: {
    // Build cliente → dist/client, build SSR → dist/server
    outDir: isSsrBuild ? 'dist/server' : 'dist/client',
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
}))
