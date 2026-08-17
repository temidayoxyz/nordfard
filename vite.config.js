import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/nordfard/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        voyages: resolve(__dirname, 'voyages.html'),
        ship: resolve(__dirname, 'ship.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
