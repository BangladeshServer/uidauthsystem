
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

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
