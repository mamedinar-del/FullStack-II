import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/FullStack-II",
  test: {
    globals: true,
    environment: 'jsdom', // [cite: 520]
    setupFiles: './src/setupTests.js',
    css: true,
  },
})