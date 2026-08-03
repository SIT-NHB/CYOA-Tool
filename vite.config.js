import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base is set for the GitHub Pages project site (served under /CYOA-Tool/).
export default defineConfig({
  base: '/CYOA-Tool/',
  plugins: [react()],
})
