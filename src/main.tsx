import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { initAnalytics } from './lib/analytics'

initAnalytics()

const root = createRoot(document.getElementById('root')!)

// Dibuja antes de que termine la carga, así el navegador puede ir a un #ancla y recuperar el scroll al recargar
flushSync(() => {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
