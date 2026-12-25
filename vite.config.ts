import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  base: '/',
  // The server build only feeds scripts/prerender.mjs.
  build: { copyPublicDir: !isSsrBuild },
}))
