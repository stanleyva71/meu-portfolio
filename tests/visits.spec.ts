import { runInNewContext } from 'node:vm'
import { test, expect } from '@playwright/test'
import ts from 'typescript'
import { readFileSync } from 'node:fs'

const script = ts.transpile(readFileSync('src/visits.ts', 'utf8'), {
  module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
})

function simulate(code?: string, search = '?origem=vaga&nome=privado', doNotTrack = '0') {
  const hits: URL[] = []
  let click = (_event: unknown) => {}
  class Element {
    pathname = '/assets/CV-STANLEY.pdf'
    download = false
    closest() { return this }
    hasAttribute() { return this.download }
  }
  const api = {} as { startVisits: (code?: string) => void }
  runInNewContext(script, {
    exports: api, Element, URLSearchParams,
    location: { hostname: 'stanleyva71.github.io', pathname: '/meu-portfolio/', search },
    navigator: { doNotTrack },
    document: { addEventListener: (_: string, handler: typeof click) => { click = handler } },
    fetch: async (url: string) => { hits.push(new URL(url)) },
  })
  api.startVisits(code)
  const target = new Element()
  click({ target })
  target.download = true
  click({ target })
  return hits
}

test('não coleta sem configuração ou com Do Not Track', () => {
  expect(simulate('')).toEqual([])
  expect(simulate('teste', '', '1')).toEqual([])
})

test('conta o canal e os cliques sem repassar parâmetros livres', () => {
  const hits = simulate()
  expect(hits.map(url => url.origin + url.pathname)).toEqual(Array(3).fill('https://stanleyvale.goatcounter.com/count'))
  expect(hits.map(url => url.searchParams.get('e'))).toEqual(['0', '1', '1'])
  expect(hits.map(url => url.searchParams.get('p'))).toEqual([
    '/meu-portfolio/vaga', 'abrir-cv-vaga', 'baixar-cv-vaga',
  ])
  expect(hits.join()).not.toContain('privado')
  expect(simulate('teste', '?origem=privado')[0].searchParams.get('p')).toBe('/meu-portfolio/geral')
})
