import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Poll for changes: the project is often edited from Windows while Vite
    // runs in WSL, where inotify events from the 9p mount are unreliable.
    watch: { usePolling: true, interval: 300 },
  },
})
