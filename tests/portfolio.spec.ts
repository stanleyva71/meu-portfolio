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
    const button = card.getByRole('button')
    await button.click()
    await expect(page.getByRole('dialog')).toHaveAccessibleName(await button.innerText())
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
