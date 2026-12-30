import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('mostra a proposta de valor, os três serviços e os botões', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1 })).toContainText('rentabilizar melhor');
  await expect(page.locator('.solucoes article')).toHaveCount(3);
  const abertura = page.locator('.abertura');
  await expect(abertura.getByRole('link', { name: 'Solicite um diagnóstico' })).toHaveAttribute('href', '#contato');
  await expect(abertura.getByRole('link', { name: 'Fale com a M.L.' })).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+\?text=/);
});

test('mostra a logomarca carregada e sem distorção', async ({ page }) => {
  const logo = page.getByRole('img', { name: 'M.L. Consultoria Empresarial' });
  await expect(logo).toBeVisible();
  const { natural, exibida } = await logo.evaluate((img: HTMLImageElement) => ({
    natural: img.naturalWidth / img.naturalHeight,
    exibida: img.clientWidth / img.clientHeight,
  }));
  expect(exibida).toBeCloseTo(natural, 1);
});

test('não tem link interno quebrado', async ({ page }) => {
  const links = await page.locator('a[href^="/"], a[href^="#"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
  for (const href of new Set(links)) {
    const url = new URL(href, page.url());
    expect((await page.request.get(url.href)).status(), href).toBe(200);
    if (url.hash) await expect(page.locator(url.hash), href).toHaveCount(1);
  }
});

test('não corta conteúdo na lateral', async ({ page }) => {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

test('atende às regras de acessibilidade WCAG 2.1 AA', async ({ page }) => {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  expect(violations).toEqual([]);
});

test('não embute código nem busca nada em outros sites', async ({ page }) => {
  const externos: string[] = [];
  page.on('request', (r) => { if (!/^(data:|http:\/\/localhost)/.test(r.url())) externos.push(r.url()); });
  await page.reload({ waitUntil: 'networkidle' });
  expect(externos).toEqual([]);
  await expect(page.locator('script:not([src]), style, [style]')).toHaveCount(0);
});

test('o menu funciona', async ({ page }, info) => {
  if (info.project.name === 'celular') {
    const menu = page.locator('.menu-celular');
    await menu.locator('summary').click();
    await page.keyboard.press('Escape');
    await expect(menu).not.toHaveAttribute('open');
    await menu.locator('summary').click();
    await menu.getByRole('link', { name: 'Contato' }).click();
    await expect(menu).not.toHaveAttribute('open');
  } else {
    await page.locator('.menu-computador').getByRole('link', { name: 'Contato' }).click();
  }
  await expect(page.locator('#contato')).toBeInViewport();
});
