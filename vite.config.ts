import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import basicSsl from '@vitejs/plugin-basic-ssl'
import { terminalLogPlugin } from './server/logPlugin'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), basicSsl(), terminalLogPlugin()],
  server: {
    port: 3000,
    host: true, // Expose to network for Quest access
  },
  optimizeDeps: {
    include: ['three', '@react-three/fiber', '@react-three/drei', '@react-three/xr'],
  },
})
