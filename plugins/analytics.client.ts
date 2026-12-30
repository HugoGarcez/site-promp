/**
 * Google Analytics 4: envia um evento quando o visitante clica em um link de conversão.
 * A tag em si é carregada no nuxt.config.ts.
 *
 * O ouvinte fica no document para cobrir todos os links do site, inclusive os de páginas novas.
 */

const WHATSAPP_VENDAS = '/5522992371763'

function eventoDoLink(link: HTMLAnchorElement): [string, Record<string, string>] | undefined {
  const { hostname, pathname, searchParams } = new URL(link.href, location.href)

  if (hostname === 'app.promp.com.br' && pathname === '/signup') {
    const plano = searchParams.get('plano')
    return ['clique_teste_gratis', plano ? { plano } : {}]
  }
  if (hostname === 'app.promp.com.br' && pathname === '/precos') return ['clique_assinar', {}]
  // Só o número de vendas: compartilhar um artigo do blog pelo WhatsApp não é conversão
  if (hostname === 'wa.me' && pathname === WHATSAPP_VENDAS) return ['clique_whatsapp', {}]
  if (hostname === 'apps.apple.com') return ['clique_app', { loja: 'app_store' }]
  if (hostname === 'play.google.com') return ['clique_app', { loja: 'google_play' }]
}

export default defineNuxtPlugin(() => {
  // Fase de captura: roda antes de o clique trocar de página e mudar o location
  document.addEventListener('click', (e) => {
    const alvo = (e.target as Element | null)?.closest<HTMLElement>('a[href], button')
    if (!alvo) return

    const texto = (alvo.innerText.trim() || alvo.querySelector('img')?.alt || '').replace(/\s+/g, ' ').slice(0, 100)

    const evento = alvo instanceof HTMLAnchorElement ? eventoDoLink(alvo) : undefined
    if (evento) window.gtag?.('event', evento[0], { link_text: texto, ...evento[1] })

    // Na página do Instagram, todo clique conta, para comparar os botões entre si
    if (/\/bio\/?$/i.test(location.pathname)) window.gtag?.('event', 'clique_bio', { link_text: texto })
  }, { capture: true })
})

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}
