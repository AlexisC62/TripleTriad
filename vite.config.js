import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Décommenter et ajuster si déployé dans un sous-dossier, ex: GitHub Pages
  // base: '/triple-triad/',
})
