import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Rutas relativas: el zip funciona desde cualquier carpeta del servidor
  base: './',
  plugins: [react()],
})
