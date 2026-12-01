import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Relative asset paths work with GitHub Pages project repositories.
  base: './',
  plugins: [react()],
})