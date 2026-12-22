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
  await page.getByLabel('Ativar tema escuro').click()
  await page.reload()
  await expect(page.getByLabel('Ativar tema claro')).toBeVisible()
  const download = page.waitForEvent('download')
  await page.getByRole('banner').getByText('Currículo').click()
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
