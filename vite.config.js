import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.BASE_PATH || process.env.VITE_BASE_PATH || './',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 3,
            },
            {
              name: 'astryx-ui',
              test: /node_modules[\\/](@astryxdesign|@stylexjs)[\\/]/,
              priority: 2,
            },
            {
              name: 'qr-vendor',
              test: /node_modules[\\/]qrcode\.react[\\/]/,
              priority: 2,
            },
          ],
        },
      },
    },
  },
})
