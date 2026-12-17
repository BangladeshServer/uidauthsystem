
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const API_TARGET = 'http://78.154.103.30:13153'

const apiProxy = {
  '/api': {
    target: API_TARGET,
    changeOrigin: true,
    secure: false
  }
}

export default defineConfig({
  plugins: [react()],

  server: {
    host: '0.0.0.0',
    proxy: apiProxy
  },

  preview: {
    host: '0.0.0.0',
    allowedHosts: [
      'uidauthsystem-f671.onrender.com',
      'uidauthsystem-1.onrender.com'
    ],
    proxy: apiProxy
  }
})
