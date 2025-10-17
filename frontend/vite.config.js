import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  server: {
    allowedHosts: [
      '2e265b35af3a.ngrok-free.app' // 👈 Add your ngrok URL here
    ],
    host: true, // 👈 allows external connections
    port: 5173, // optional
  }
})