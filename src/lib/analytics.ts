import { CFG } from '../data/config'

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag: (...args: unknown[]) => void
  }
}

/* analytics */
export function initAnalytics() {
  if (!CFG.ga) return
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + CFG.ga
  document.head.appendChild(s)
  window.dataLayer = []
  window.gtag = function () {
    // gtag necesita el objeto arguments, no un array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', CFG.ga)
}
