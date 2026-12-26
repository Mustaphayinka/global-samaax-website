// Google Analytics 4. Set the Measurement ID (from GA: Admin → Data streams).
// Leave empty to disable tracking.
export const GA_ID = 'G-YMXL9LTH8K'

export function initAnalytics() {
  // Skip local development so test visits don't pollute the stats
  if (!GA_ID || import.meta.env.DEV) return

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(script)

  window.dataLayer = window.dataLayer || []
  window.gtag = function () {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
}

// Records a custom event, e.g. trackEvent('whatsapp_click', { location: 'footer' })
export function trackEvent(name, params = {}) {
  if (window.gtag) window.gtag('event', name, params)
}
