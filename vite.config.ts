
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
const apiTarget = process.env.VITE_API_TARGET || 'http://78.154.103.30:13153'
export default defineConfig({
  plugins: [react()],
  preview: {
    host: '0.0.0.0',
    allowedHosts: [
      'uidauthsystem-f671.onrender.com',
      'uidauthsystem-1.onrender.com'
    ]
  }
})
