import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Stanley Vale')
})

test('navegação, tema e currículo', async ({ page }) => {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  const menu = page.getByRole('button', { name: 'Abrir menu' })
  if (await menu.isVisible()) {
    await menu.click()
    await page.keyboard.press('Escape')
    await expect(menu).toBeFocused()
    await menu.click()
  }
  await page.getByRole('navigation').getByText('Projetos').click()
  await expect(page).toHaveURL(/#projetos$/)
  await page.getByLabel('Ativar tema claro').click()
  await page.reload()
  await expect(page.getByLabel('Ativar tema escuro')).toBeVisible()
  const download = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Currículo' }).click()
  expect((await download).suggestedFilename()).toBe('CV-STANLEY.pdf')
})

test('filtros e retorno do foco ao fechar um projeto', async ({ page }) => {
  const group = page.getByRole('group', { name: 'Filtrar projetos' })
  for (const [label, count] of [
    ['Web', 3],
    ['IA e automação', 2],
    ['Java', 1],
    ['Todos', 6],
  ] as const) {
    await group.getByText(label, { exact: true }).click()
    await expect(page.getByRole('article')).toHaveCount(count)
  }
  for (const card of await page.getByRole('article').all()) {
    const button = card.locator('h3 button')
    await button.click()
    await expect(page.getByRole('dialog')).toHaveAccessibleName(
      await button.locator('span.project-name').innerText(),
    )
    await page.keyboard.press('Escape')
    await expect(button).toBeFocused()
  }
})

test('formulário mantém os dados em caso de erro e limpa após sucesso', async ({ page }) => {
  let attempts = 0
  await page.route('https://api.emailjs.com/**', (route) =>
    route.fulfill({
      status: ++attempts === 1 ? 503 : 200,
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: 'OK',
    }),
  )
  await page.getByLabel('Nome', { exact: true }).fill('Teste')
  await page.getByLabel('E-mail', { exact: true }).fill('teste@example.org')
  const message = page.getByLabel('Mensagem', { exact: true })
  const submit = page.getByRole('button', { name: 'Enviar mensagem' })
  await message.fill('   ')
  await submit.click()
  expect(attempts).toBe(0)
  await message.fill('Mensagem local')
  await submit.click()
  await expect(page.locator('#contato').getByRole('status')).toContainText('Não foi possível enviar')
  await expect(message).toHaveValue('Mensagem local')
  await submit.click()
  await expect(page.locator('#contato').getByRole('status')).toContainText('Mensagem enviada')
  await expect(message).toHaveValue('')
})

test('idioma persiste e o formulário acompanha a escolha', async ({ page }) => {
  await page.getByRole('button', { name: 'Switch to English' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await page.reload()
  await expect(page.locator('#home').getByText('Full Stack Developer')).toBeVisible()
  await expect(page.getByRole('contentinfo').getByText('Full Stack Developer')).toBeVisible()
  await expect(page.getByLabel('Message', { exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'View projects' }).click()
  await page.getByRole('button', { name: 'Inventory Manager' }).click()
  await expect(page.getByRole('dialog')).toContainText('The challenge')
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Mudar para português' }).click()
  await expect(page.getByRole('button', { name: 'Controle de Estoque' })).toBeVisible()
})

test('zoom, navegação entre projetos e link compartilhável', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.getByRole('button', { name: 'Controle de Estoque' }).click()
  await page.getByRole('button', { name: 'Ampliar imagem' }).click()
  await expect(page.getByRole('button', { name: 'Reduzir imagem' })).toBeVisible()
  await page.keyboard.press('Escape')
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('dialog')).toHaveAccessibleName('JARVIS')
  await page.getByText('Copiar link').click()
  await expect(page.getByText('Copiado')).toBeVisible()
  const url = await page.evaluate(() => navigator.clipboard.readText())
  expect(url).toContain('#projetos/jarvis')
  await page.goto('/')
  await page.goto(url)
  await page.reload()
  await expect(page.getByRole('dialog')).toHaveAccessibleName('JARVIS')
  await page.getByRole('button', { name: 'Projeto anterior' }).click()
  await expect(page.getByRole('dialog')).toHaveAccessibleName('Controle de Estoque')
  await page.getByRole('button', { name: 'Fechar projeto' }).click()
  await expect(page).toHaveURL(/#projetos$/)
})

test('destaque dos cartões segue o mouse e respeita a redução de movimento', async ({ page }) => {
  const card = page.locator('article').first()
  const light = card.locator('.spotlight-card__light')
  await card.hover()
  await expect(light).toHaveCSS('opacity', '0')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.reload()
  await card.locator('h3').hover()
  await expect(light).not.toHaveCSS('opacity', '0')
})

test('contato copia o mesmo endereço que o link de e-mail', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.getByRole('button', { name: 'Copiar endereço' }).click()
  await expect(page.getByText('Copiado')).toBeVisible()
  const value = await page.evaluate(() => navigator.clipboard.readText())
  await expect(page.locator('.email-line a')).toHaveAttribute('href', 'mailto:' + value)
})

test('estoque permite simular reposição, zerar o saldo e reiniciar', async ({ page }) => {
  await page.getByRole('button', { name: 'Mostrar simulações' }).click()
  const panel = page.locator('.sample-estoque')
  const increase = panel.getByRole('button', { name: 'Aumentar Mouse' })
  const decrease = panel.getByRole('button', { name: 'Diminuir Mouse' })
  await expect(panel).toContainText('Repor')
  await increase.click()
  await expect(panel).toContainText('Estoque em dia')
  await expect(panel).toContainText('16 un.')
  for (let i = 0; i < 3; i++) await decrease.click()
  await expect(decrease).toBeDisabled()
  await panel.getByRole('button', { name: 'Reiniciar simulação' }).click()
  await expect(panel).toContainText('15 un.')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('o carrinho mantém as quantidades na revisão e impede pedidos vazios', async ({ page }) => {
  await page.getByRole('button', { name: 'Mostrar simulações' }).click()
  const panel = page.locator('.sample-pavplas')
  await panel.getByRole('button', { name: 'Diminuir Placa' }).click()
  await panel.getByText('Revisar orçamento').click()
  await expect(panel.locator('li')).toHaveCount(2)
  await expect(panel).toContainText('2 un.')
  await panel.getByText('Editar itens').click()
  await panel.getByRole('button', { name: 'Diminuir Placa' }).click()
  await panel.getByRole('button', { name: 'Diminuir Bandeja' }).click()
  await expect(panel.getByText('Adicione um item')).toBeDisabled()
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('simulação de ofertas respeita disponibilidade, idioma e não faz envios reais', async ({
  page,
}) => {
  await page.getByRole('button', { name: 'Mostrar simulações' }).click()
  const panel = page.locator('.sample-ofertas')
  const posts: string[] = []
  page.on('request', (request) => {
    if (request.method() === 'POST') posts.push(request.url())
  })
  await panel.getByText('Simular envio').click()
  await expect(panel).toContainText('Prévia da oferta')
  await panel.getByRole('switch').click()
  await panel.getByText('Simular envio').click()
  await expect(panel).toContainText('Envio bloqueado')
  await page.getByLabel('Switch to English').click()
  await expect(panel).toContainText('Delivery blocked')
  await panel.getByLabel('Reset simulation').click()
  await expect(panel.getByRole('switch')).toBeChecked()
  expect(posts).toEqual([])
})

test('Voltar e Avançar preservam a categoria e o último projeto aberto', async ({ page }) => {
  await page.goto('/#projetos')
  await page.getByRole('button', { name: 'Web', exact: true }).click()
  await page.getByRole('button', { name: 'Controle de Estoque' }).click()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('dialog')).toHaveAccessibleName('Motherboard')
  await page.goBack()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.getByRole('article')).toHaveCount(3)
  await page.goForward()
  await expect(page.getByRole('dialog')).toHaveAccessibleName('Motherboard')
  await expect(page.getByRole('article')).toHaveCount(3)
})

test('a galeria expõe os cinco repositórios públicos, o app e o contato do TCC', async ({ page }) => {
  await expect(page.locator('article a[href^="https://github.com/stanleyva71/"]')).toHaveCount(5)
  await expect(page.getByRole('link', { name: 'Abrir app' })).toHaveAttribute(
    'href',
    'https://controle-estoque-react-roan.vercel.app/',
  )
  await page.getByRole('button', { name: 'PavPlas' }).click()
  await page.getByRole('dialog').getByRole('link', { name: 'Conversar sobre o projeto' }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page).toHaveURL(/#contato$/)
  await expect(page.locator('#contato')).toBeInViewport()
})

test('grade compacta, contador e preferência por simulações', async ({ page }) => {
  const grid = page.getByRole('button', { name: 'Mostrar grade' })
  const demos = page.getByRole('button', { name: 'Mostrar simulações' })
  await expect(grid).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.filter-count')).toHaveText('6 projetos')
  await expect(page.locator('.grid.compact .cover')).toHaveCount(6)
  const cols = await page
    .locator('.grid')
    .evaluate((node) => getComputedStyle(node).gridTemplateColumns.split(' ').length)
  expect(cols).toBe(page.viewportSize()!.width > 1060 ? 3 : 1)
  await page.getByRole('button', { name: 'Java', exact: true }).click()
  await expect(page.locator('.filter-count')).toHaveText('1 projeto')
  await page.getByText('Explorar projeto').click()
  await expect(page.getByRole('dialog')).toHaveAccessibleName('Password Game')
  await page.keyboard.press('Escape')
  await demos.click()
  await expect(page.getByRole('article')).toHaveCount(1)
  await page.reload()
  await expect(demos).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.sandbox')).toHaveCount(3)
  await grid.click()
  await expect(page.locator('.sandbox')).toHaveCount(0)
})

test('menu de certificados, navegação entre modelos e retorno do foco', async ({ page }) => {
  const menu = page.getByRole('button', { name: 'Abrir menu' })
  if (await menu.isVisible()) await menu.click()
  await page.getByRole('link', { name: 'Certificados' }).click()
  await expect(page).toHaveURL(/#certificados$/)
  const list = page.locator('.certificate-list')
  await expect(list).toBeInViewport()
  await expect(list.getByText('Exemplo')).toHaveCount(3)
  const open = list.getByRole('button', { name: /Sololearn/ })
  await open.click()
  const modal = page.getByRole('dialog')
  await expect(modal).toHaveAccessibleName('Desenvolvimento Web')
  await expect(modal).toContainText('Imagem de exemplo')
  await page.keyboard.press('ArrowLeft')
  await expect(modal).toHaveAccessibleName('Inglês intermediário')
  await modal.getByLabel('Próximo certificado').click()
  await expect(modal).toHaveAccessibleName('Desenvolvimento Web')
  await page.keyboard.press('ArrowRight')
  await expect(modal).toHaveAccessibleName('Formação Profissional')
  await page.keyboard.press('Escape')
  await expect(open).toBeFocused()
  await page.getByLabel('Switch to English').click()
  await expect(list.getByText('Sample')).toHaveCount(3)
  await list.getByRole('button', { name: /Web Development/ }).click()
  await expect(modal).toHaveAccessibleName('Web Development')
  await modal.getByLabel('Close certificate').click()
  await expect(modal).toHaveCount(0)
  for (const img of await list.locator('img').all()) {
    await img.scrollIntoViewIfNeeded()
    await expect
      .poll(() => img.evaluate((el) => (el as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0)
  }
})

test('modo código funciona com toque, teclado, troca de idioma e movimento reduzido', async ({
  page,
}) => {
  const toggle = page.locator('.portrait-switch')
  await expect(toggle).toBeEnabled()
  await expect(toggle).toHaveAccessibleName('Ver código')
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await toggle.hover()
  await expect(toggle).not.toHaveAttribute('data-lens', 'true')
  await expect(page.locator('.orbit, .sketch > path, .decode')).toHaveCount(0)
  if (test.info().project.use.hasTouch) await toggle.tap()
  else await toggle.press('Enter')
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  const canvas = page.locator('.code-layer canvas')
  await expect(canvas).toHaveCSS('opacity', '1')
  expect(
    await canvas.evaluate(
      (node: HTMLCanvasElement) =>
        node.getContext('2d')!.getImageData(node.width / 2, node.height / 2, 1, 1).data[3],
    ),
  ).toBeGreaterThan(0)
  await page.getByLabel('Switch to English').click()
  await expect(toggle).toHaveAccessibleName('Show portrait')
  await toggle.press('Space')
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await expect(canvas).toHaveCSS('opacity', '0')
})

test('retrato sem lente, movimento da galeria e transição do tema', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.reload()
  const toggle = page.locator('.portrait-switch')
  const photo = page.locator('.portrait img')
  await photo.hover()
  await expect(page.locator('.code-layer canvas')).toHaveCSS('opacity', '0')
  await photo.click()
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await expect(page.locator('.code-layer canvas')).toHaveCSS('opacity', '0')
  await page.getByLabel('Ativar tema claro').click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await expect(page.getByLabel('Ativar tema escuro')).toBeVisible()
  const cover = page.locator('article').filter({ hasText: 'JARVIS' })
  await cover.locator('h3').hover()
  await expect(cover.locator('.core i')).toHaveCSS('animation-name', 'pulse-core')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(cover.locator('.core i')).toHaveCSS('animation-name', 'none')
})

test('trajetória e habilidades preservam o conteúdo e reagem ao mouse e ao toque', async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.reload()
  await expect(page.locator('.about-copy > div')).toHaveCount(3)
  await expect(page.locator('.journey .panel')).toHaveCount(2)
  await page.locator('.training summary').click()
  await expect(page.locator('.training li').first()).toBeVisible()
  await expect(page.locator('.tool-row')).toHaveCount(4)
  await expect(page.locator('.tools li')).toHaveCount(19)
  const tool = page.locator('.tools li').filter({ hasText: 'Tailwind' })
  await tool.scrollIntoViewIfNeeded()
  await expect(page.locator('#habilidades .light-wave')).toBeVisible()
  if (testInfo.project.use.hasTouch) await tool.tap()
  else await tool.hover()
  await expect(tool).toHaveClass(/energized/)
  await expect(page.locator('.skill-trace')).toBeVisible()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.skill-trace')).toBeHidden()
  const react = page.locator('.tools li').filter({ hasText: 'React' })
  if (testInfo.project.use.hasTouch) await react.tap()
  else await react.hover()
  await expect(react).not.toHaveClass(/energized/)
})

test('filtros alinhados e modo código sobre o retrato em telas estreitas', async ({ page }) => {
  await page.evaluate(() => document.fonts.ready)
  for (const width of [320, 360, 396, 430]) {
    await page.setViewportSize({ width, height: 844 })
    const layout = await page.evaluate(() => {
      const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
      const filters = Array.from(document.querySelectorAll('.filters button'), (el) =>
        el.getBoundingClientRect(),
      )
      const photo = box('.portrait img')
      const code = box('.code-layer canvas')
      const count = box('.filter-count')
      const controls = box('.view-tools')
      return {
        aligned:
          filters.length === 4 &&
          filters.every((f) => f.top === filters[0].top && f.left >= 0 && f.right <= innerWidth),
        singleRow:
          count.right < controls.left && count.top >= controls.top && count.bottom <= controls.bottom,
        fits: document.documentElement.scrollWidth <= innerWidth,
        sameFrame: ['x', 'y', 'width', 'height'].every(
          (key) => Math.abs(photo.toJSON()[key] - code.toJSON()[key]) < 1,
        ),
      }
    })
    expect(layout, String(width)).toEqual({
      aligned: true,
      singleRow: true,
      fits: true,
      sameFrame: true,
    })
  }
})

test('chuva da capa acompanha o modo código e pausa com movimento reduzido', async ({ page }) => {
  const rain = page.locator('.terminal-rain canvas')
  const toggle = page.locator('.portrait-switch')
  await expect(toggle).toBeEnabled()
  await expect(rain).toHaveCSS('pointer-events', 'none')
  const changed = () =>
    rain.evaluate(async (el: HTMLCanvasElement) => {
      const snapshot = el.toDataURL()
      await new Promise((resolve) => setTimeout(resolve, 180))
      return snapshot !== el.toDataURL()
    })
  await expect
    .poll(() =>
      rain.evaluate((el: HTMLCanvasElement) => {
        const { data } = el.getContext('2d')!.getImageData(0, 0, el.width, el.height)
        return data.some((value, i) => i % 4 === 3 && value > 80)
      }),
    )
    .toBe(true)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  // Guard against the old 4.8-second preview timeout in portrait mode.
  await page.waitForTimeout(5500)
  await expect.poll(changed).toBe(true)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.locator('.code-label').click()
  await expect(rain).toHaveCSS('opacity', '1')
  expect(await changed()).toBe(false)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect.poll(changed).toBe(true)
  await page.evaluate(() => document.querySelector('#contato')!.scrollIntoView({ behavior: 'instant' }))
  await expect(rain).not.toBeInViewport()
  await expect.poll(changed).toBe(false)
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await expect.poll(changed).toBe(true)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect.poll(changed).toBe(false)
  await toggle.press('Enter')
  await expect(rain).not.toHaveCSS('opacity', '1')
})

test('DEV respeita formulários, fecha com Escape e preserva o tema e a posição', async ({ page }) => {
  const name = page.getByLabel('Nome', { exact: true })
  await name.pressSequentially('dev')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await name.blur()
  const scroll = await page.evaluate(() => scrollY)
  await page.keyboard.type('dev')
  const consoleView = page.getByRole('dialog', { name: 'Modo desenvolvedor' })
  await expect(consoleView).toBeVisible()
  await expect(consoleView.locator('canvas')).toBeVisible()
  const cmd = consoleView.getByLabel('Comando')
  await expect(cmd).toHaveValue('')
  await cmd.fill('stack')
  await cmd.press('Enter')
  await expect(consoleView.getByRole('log')).toContainText('Canvas 2D')
  await consoleView.getByRole('button', { name: 'projects', exact: true }).click()
  await expect(consoleView.locator('ol li')).toHaveCount(6)
  await consoleView.getByText('Ocultar chuva').click()
  await expect(consoleView.locator('canvas')).toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(consoleView).toHaveCount(0)
  expect(await page.evaluate(() => scrollY)).toBe(scroll)
  await expect(name).toHaveValue('dev')
  await page.getByRole('button', { name: 'Modo desenvolvedor' }).click()
  await consoleView.getByText('Voltar ao site').click()
  await expect(page.getByRole('button', { name: 'Modo desenvolvedor' })).toBeFocused()
})

test('GitHub atualiza os dados públicos, mantém o cache quando a API falha e aceita teclado', async ({
  page,
}) => {
  let failed = false
  let calls = 0
  const now = new Date().toISOString()
  await page.route('https://api.github.com/**', (route) => {
    const url = new URL(route.request().url())
    const headers = { 'Access-Control-Allow-Origin': '*' }
    if (failed) return route.fulfill({ status: 403, headers })
    if (url.pathname === '/users/stanleyva71/repos')
      return route.fulfill({
        headers,
        json: [
          { name: 'exemplo', size: 42, language: 'Java', private: false, pushed_at: now },
          { name: 'oculto', size: 5, language: 'Python', private: true, pushed_at: now },
        ],
      })
    expect(url.pathname).toBe('/repos/stanleyva71/exemplo/commits')
    expect(url.searchParams.get('author')).toBe('stanleyva71')
    calls++
    return route.fulfill({
      headers,
      json: [
        {
          sha: 'abcdef0123456789',
          commit: { message: 'Nova versão\n\nDescrição', author: { date: now } },
        },
      ],
    })
  })
  const panel = page.locator('#github')
  await panel.scrollIntoViewIfNeeded()
  await expect(panel).toContainText('Nova versão')
  await expect(panel).not.toContainText('oculto')
  await expect(panel.locator('.language-key')).toContainText('Java')
  await expect(panel.locator('.heat i').last()).toHaveAttribute('data-level', '1')
  await panel.locator('.heat').press('ArrowLeft')
  await expect(panel.locator('.heat .chosen')).toHaveCount(1)
  await page.reload()
  await panel.scrollIntoViewIfNeeded()
  await expect(panel).toContainText('Nova versão')
  expect(calls).toBe(1)
  failed = true
  await panel.getByLabel('Atualizar dados do GitHub').click()
  await expect(panel.getByRole('status')).toContainText('Cópia de')
  await expect(panel).toContainText('Nova versão')
})

test('efeitos visuais respeitam as preferências de movimento', async ({ page }, info) => {
  const title = page.locator('#projects-title')
  await title.scrollIntoViewIfNeeded()
  await expect(title).toHaveText('Projetos.')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/?motion=on')
  await expect(title).not.toBeInViewport()
  const primary = page.locator('.intro .primary')
  if (!info.project.use.hasTouch) {
    await primary.hover({ position: { x: 18, y: 20 } })
    await expect(primary).not.toHaveCSS('translate', 'none')
    await page.mouse.move(1, 1)
    await expect(primary).toHaveCSS('translate', 'none')
  }
  await page.evaluate(() => document.querySelector('#projetos')!.scrollIntoView({ behavior: 'instant' }))
  await expect(title).toHaveText('Projetos.')
  await expect(page.locator('h2 i, .decode')).toHaveCount(0)
  await expect(page.locator('#certificates-title')).toHaveText('Certificados.')
  await expect(page.locator('#contato h2')).toHaveText('Vamos conversar?')
  await page.locator('article h3 button').first().click()
  await expect(page.locator('dialog.from-cover')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('nome aparece uma letra por vez sem deslocar a capa e respeita movimento reduzido', async ({
  page,
}) => {
  const title = page.locator('#name')
  await expect(title).not.toHaveClass(/typing/)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(title).toHaveClass(/typing/)
  await expect(title).toHaveAccessibleName('Stanley Vale')
  await page.evaluate(() => document.fonts.ready)
  const width = await title.evaluate((el) => el.clientWidth)
  await expect
    .poll(() => title.evaluate((el) => parseFloat(getComputedStyle(el).getPropertyValue('--typed'))))
    .toBeGreaterThan(0)
  await expect(title).not.toHaveClass(/typing/)
  expect(await title.evaluate((el) => el.clientWidth)).toEqual(width)
  await expect(title).toHaveCSS('clip-path', 'none')
})

test('habilidades e campos do contato acompanham o idioma', async ({ page }) => {
  const skills = page.locator('#habilidades .tools')
  await expect(skills.getByText('Trello', { exact: true })).toHaveCount(1)
  await expect(skills.getByText('IA', { exact: true })).toHaveCount(1)
  await expect(skills.getByText(/Gemini|Redis/)).toHaveCount(0)
  await expect(page.getByPlaceholder('Seu nome completo')).toBeVisible()
  await expect(page.getByPlaceholder('voce@exemplo.com')).toBeVisible()
  await expect(page.getByPlaceholder(/Conte um pouco/)).toBeVisible()
  await page.getByLabel('Switch to English').click()
  await expect(skills.getByText('AI', { exact: true })).toHaveCount(1)
  await expect(page.getByPlaceholder('Your full name')).toBeVisible()
  await expect(page.getByPlaceholder('you@example.com')).toBeVisible()
  await expect(page.getByPlaceholder(/Tell me about/)).toBeVisible()
})

test('carrossel se ajusta à tela, navega e abre o cartão escolhido', async ({ page }) => {
  const track = page.locator('#course-track')
  const controls = page.locator('.course-controls')
  await page.setViewportSize({ width: 1360, height: 850 })
  await expect(controls).toHaveCount(0)
  await page.setViewportSize({ width: 860, height: 850 })
  await expect(controls).toHaveText('1–2 / 3')
  await page.setViewportSize({ width: 390, height: 850 })
  await expect(controls).toHaveText('1 / 3')
  await controls.getByLabel('Avançar na galeria').click()
  await expect(controls).toHaveText('2 / 3')
  const card = track.locator('button').nth(1)
  await expect(card).toBeInViewport({ ratio: 0.95 })
  await card.click()
  await expect(page.getByRole('dialog')).toHaveAccessibleName('Formação Profissional')
  await page.keyboard.press('Escape')
  await card.press('End')
  await expect(controls).toHaveText('3 / 3')
  await page.keyboard.press('ArrowRight')
  await expect(controls).toHaveText('1 / 3')
  await controls.getByLabel('Voltar na galeria').click()
  await expect(controls).toHaveText('3 / 3')
})

test('rodapé abre e baixa o currículo, fecha com Escape e volta ao topo', async ({ page }) => {
  const footer = page.getByRole('contentinfo')
  await expect(footer.locator('.footer-socials a')).toHaveCount(4)
  const button = footer.getByRole('button', { name: 'Currículo' })
  await button.click()
  await expect(footer.getByText('Abrir PDF')).toHaveAttribute('target', '_blank')
  await page.keyboard.press('Escape')
  await expect(button).toHaveAttribute('aria-expanded', 'false')
  await button.click()
  const file = page.waitForEvent('download')
  await footer.getByText('Baixar PDF').click()
  expect((await file).suggestedFilename()).toBe('CV-STANLEY.pdf')
  await footer.getByText('Voltar ao topo').click()
  await expect(page.locator('#name')).toBeInViewport()
})
