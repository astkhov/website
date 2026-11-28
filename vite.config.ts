import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Set VITE_BASE (e.g. "/website/") when deploying under a sub-path, such as GitHub Pages project sites.
  base: process.env.VITE_BASE ?? '/',
})
