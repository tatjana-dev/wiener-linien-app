/// <reference types="vitest" />

import legacy from '@vitejs/plugin-legacy'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    legacy()
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
  },
  //Zugriffsproblem:
  server: {
    proxy: {
      '/wienerlinien': {
        target: 'https://www.wienerlinien.at',
        changeOrigin: true,
        secure: false,
        rewrite: (path) =>
            path.replace(/^\/wienerlinien/, '/ogd_realtime/doku/ogd/wienerlinien-ogd-haltepunkte.csv'),
      },
    },
  },
})
