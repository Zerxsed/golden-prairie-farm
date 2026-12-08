import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['three', '@react-three/fiber', '@react-three/drei', 'zustand'],
  },
  build: {
    target: 'es2020',
    minify: 'esbuild',
  },
  server: {
    port: 3000,
    open: true,
  },
})