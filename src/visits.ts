// Public site code only. Keep empty until the owner configures GoatCounter.
const siteCode = ''

export function startVisits(code = siteCode) {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(code) || location.hostname !== 'stanleyva71.github.io'
    || !location.pathname.startsWith('/meu-portfolio/') || navigator.doNotTrack === '1'
    || ('globalPrivacyControl' in navigator && navigator.globalPrivacyControl)) return

  const source = new URLSearchParams(location.search).get('origem')
  const channel = source && ['vaga', 'linkedin', 'curriculo'].includes(source) ? source : 'geral'

  function count(action?: string) {
    const query = new URLSearchParams({
      p: action ? action + '-' + channel : '/meu-portfolio/' + channel,
      e: action ? '1' : '0',
      rnd: String(Math.random()),
    })
    void fetch('https://' + code + '.goatcounter.com/count?' + query, {
      mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
    }).catch(() => {}) // Blocking analytics must never interfere with navigation.
  }

  count()
  document.addEventListener('click', event => {
    const link = event.target instanceof Element && event.target.closest('a')
    if (link && link.pathname.endsWith('/CV-STANLEY.pdf')) {
      count(link.hasAttribute('download') ? 'baixar-cv' : 'abrir-cv')
    }
  }, true)
}
