import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function preencher(page: Page) {
  await page.getByLabel('Nome *').fill('Ana & Cia');
  await page.getByLabel('Empresa *', { exact: true }).fill('Alimentos X');
  await page.getByLabel('Telefone ou WhatsApp').fill('(11) 90000-0000');
  await page.getByLabel('Principal desafio').selectOption('Margem e rentabilidade');
  await page.getByRole('checkbox').check();
}

async function simularEnvio(page: Page, status: number | 'sem-rede') {
  const envios: URLSearchParams[] = [];
  await page.route('**/*', async (rota) => {
    if (rota.request().method() !== 'POST') return rota.continue();
    envios.push(new URLSearchParams(rota.request().postData() ?? ''));
    return status === 'sem-rede' ? rota.abort() : rota.fulfill({ status, body: '' });
  });
  return envios;
}

const enviar = (page: Page) => page.getByRole('button', { name: 'Enviar pedido' }).click();

test('envia um pedido válido e confirma', async ({ page }) => {
  const envios = await simularEnvio(page, 200);
  await page.goto('/contato/');
  await preencher(page);
  await enviar(page);
  await expect(page.locator('#sucesso-envio')).toBeFocused();
  await expect(page.locator('form')).toBeHidden();
  expect(envios).toHaveLength(1);
  expect(Object.fromEntries(envios[0]!)).toMatchObject({ 'form-name': 'contato', 'site-da-empresa': '', nome: 'Ana & Cia', desafio: 'Margem e rentabilidade', consentimento: 'sim' });
});

test('aponta os erros e não envia', async ({ page }) => {
  const envios = await simularEnvio(page, 200);
  await page.goto('/contato/');
  await enviar(page);
  await expect(page.locator('.erro:not(:empty)')).toHaveCount(5);
  await expect(page.getByLabel('Nome *')).toBeFocused();
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  expect(violations).toEqual([]);
  expect(envios).toHaveLength(0);
});

test('não envia sem consentimento', async ({ page }) => {
  const envios = await simularEnvio(page, 200);
  await page.goto('/contato/');
  await preencher(page);
  await page.getByRole('checkbox').uncheck();
  await enviar(page);
  await expect(page.locator('#erro-consentimento')).not.toBeEmpty();
  expect(envios).toHaveLength(0);
});

for (const problema of [500, 'sem-rede'] as const) {
  test(`mantém os dados quando o envio falha (${problema})`, async ({ page }) => {
    await simularEnvio(page, problema);
    await page.goto('/contato/');
    await preencher(page);
    await enviar(page);
    await expect(page.getByRole('alert')).toContainText('WhatsApp');
    await expect(page.getByLabel('Nome *')).toHaveValue('Ana & Cia');
    await expect(page.getByRole('button', { name: 'Enviar pedido' })).toBeEnabled();
  });
}

test('o formulário está pronto para a Netlify e não trata do PAC', async ({ page }) => {
  await page.goto('/contato/');
  const form = page.locator('form');
  await expect(form).toHaveAttribute('data-netlify', 'true');
  await expect(form).toHaveAttribute('netlify-honeypot', 'site-da-empresa');
  expect(await form.innerText()).not.toMatch(/PAC|álcool/i);
});

test('informa corretamente o que é gratuito', async ({ page }) => {
  for (const caminho of ['/', '/contato/']) {
    await page.goto(caminho);
    const texto = await page.locator('main').innerText();
    expect(texto).toContain('A primeira conversa é gratuita');
    expect(texto).not.toMatch(/diagnóstico (é )?gratuito/i);
  }
  await expect(page.locator('.condicao')).toContainText('serviço pago');
});
