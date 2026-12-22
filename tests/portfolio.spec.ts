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
  await expect(page.getByRole('status')).toContainText('Não foi possível enviar')
  await expect(message).toHaveValue('Mensagem local')
  await submit.click()
  await expect(page.getByRole('status')).toContainText('Mensagem enviada')
  await expect(message).toHaveValue('')
})

test('idioma persiste e o formulário acompanha a escolha', async ({ page }) => {
  await page.getByRole('button', { name: 'Switch to English' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await page.reload()
  await expect(page.getByText('Full Stack Developer')).toBeVisible()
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

test('perfil, trajetória e acesso aos certificados', async ({ page }) => {
  await page.goto('/#sobre-mim')
  const about = page.locator('#sobre-mim')
  await expect(about.locator('.timeline li')).toHaveCount(4)
  await expect(about.getByRole('link', { name: 'Visualizar CV' })).toHaveAttribute(
    'href',
    /CV-STANLEY.pdf$/,
  )
  await expect(about.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/stanleyvale/',
  )
  await about.getByText('Cursos e idiomas').click()
  await expect(about.locator('.courses li')).toHaveCount(3)
  await about.getByRole('link', { name: 'Ver certificados' }).click()
  await expect(page).toHaveURL(/#certificados$/)
  await expect(page.locator('#certificados')).toBeInViewport()
})

test('filtros, contador, idiomas e visualizações das habilidades', async ({ page }) => {
  await page.goto('/#habilidades')
  const skills = page.locator('#habilidades')
  for (const [name, count] of [
    ['Front-end', 7],
    ['Back-end e dados', 8],
    ['IA e ferramentas', 7],
    ['Todas', 22],
  ] as const) {
    await skills.getByRole('button', { name }).click()
    await expect(skills.locator('.tool-icons li')).toHaveCount(count)
    await expect(skills.locator('.skill-count')).toHaveText(count + ' tecnologias')
  }
  await skills.getByRole('button', { name: 'Habilidades em lista' }).click()
  await expect(skills.locator('.as-list .skill-card')).toHaveCount(6)
  await page.getByLabel('Switch to English').click()
  await expect(skills.getByRole('button', { name: 'Skills list' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await skills.getByRole('button', { name: 'AI & tools' }).click()
  await expect(skills.locator('.skill-count')).toHaveText('7 technologies')
  await skills.getByRole('button', { name: 'Skills grid' }).click()
  await expect(skills.locator('.skill-card p')).toHaveCount(2)
})

test('abrir um exemplo em habilidades preserva os dois filtros e o foco', async ({ page }) => {
  await page.locator('#projetos').getByRole('button', { name: 'Java', exact: true }).click()
  await page.goto('/#habilidades')
  const skills = page.locator('#habilidades')
  await skills.getByRole('button', { name: 'IA e ferramentas' }).click()
  const example = skills.getByRole('link', { name: 'JARVIS' })
  await example.click()
  await expect(page.getByRole('dialog')).toHaveAccessibleName('JARVIS')
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('dialog')).toHaveAccessibleName('Motherboard')
  await page.keyboard.press('Escape')
  await expect(page).toHaveURL(/#habilidades$/)
  await expect(example).toBeFocused()
  await expect(example).toBeInViewport()
  await expect(skills.locator('.skill-card')).toHaveCount(2)
  await expect(page.locator('#projetos article')).toHaveCount(1)
  await page.goForward()
  await expect(page.getByRole('dialog')).toHaveAccessibleName('Motherboard')
  await page.goBack()
  await expect(skills).toBeInViewport()
})
