import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Settings for the tests (npm test). Vitest uses the same API as Jest.
  test: {
    environment: 'jsdom', // a fake browser, so components can render
    setupFiles: './src/test/setup.js',
  },
})
