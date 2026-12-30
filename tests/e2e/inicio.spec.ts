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
