import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/tailwind-test/',
  plugins: [tailwindcss()],
})
