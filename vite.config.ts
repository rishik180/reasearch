import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Standard Vite config with React plugin (ESM)
export default defineConfig({
  plugins: [react()]
})
