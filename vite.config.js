import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// In production the app is served from https://<user>.github.io/payse/ ,
// so assets need the /payse/ base. Locally (dev/preview) it stays at '/'.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/payse/' : '/',
  plugins: [react()],
}))
