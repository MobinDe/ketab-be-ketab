import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // ← اضافه شود
import path from 'path'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // ← اضافه شود
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})