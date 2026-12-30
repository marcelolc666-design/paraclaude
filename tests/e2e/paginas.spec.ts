import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const paginas = ['/', '/quem-somos/', '/solucoes/', '/metodo/', '/segmentos/', '/programas/pac/', '/contato/', '/contato/obrigado/', '/privacidade/'];

for (const caminho of paginas) {
  test(`${caminho} cumpre as regras comuns`, async ({ page }) => {
    const externos: string[] = [];
    page.on('request', (r) => { if (!/^(data:|http:\/\/localhost)/.test(r.url())) externos.push(r.url()); });
    await page.goto(caminho, { waitUntil: 'networkidle' });

    await expect(page.locator('h1')).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'sobra lateral').toBeLessThanOrEqual(0);
    expect(externos, 'recursos externos').toEqual([]);
    await expect(page.locator('script:not([src]), style, [style]')).toHaveCount(0);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', new RegExp(`^https://[^/]+${caminho}$`));

    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(violations).toEqual([]);

    const links = await page.locator('a[href^="/"], a[href^="#"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
    for (const href of new Set(links)) {
      const resposta = await page.request.get(href);
      expect(resposta.status(), href).toBe(200);
      const ancora = new URL(href).hash.slice(1);
      if (ancora) expect(await resposta.text(), href).toContain(`id="${ancora}"`);
    }
  });
}

test('cada página tem título e descrição próprios', async ({ request }) => {
  const htmls = await Promise.all(paginas.map(async (p) => (await request.get(p)).text()));
  for (const padrao of [/<title>(.+?)<\/title>/, /name="description" content="(.+?)"/]) {
    expect(new Set(htmls.map((h) => padrao.exec(h)?.[1])).size).toBe(paginas.length);
  }
});

test('o texto não vaza dos cartões', async ({ page }) => {
  for (const [caminho, seletor] of [['/', '.cartoes > div'], ['/contato/', '.contato aside']] as const) {
    await page.goto(caminho);
    const sobras = await page.locator(seletor).evaluateAll((cs) => cs.map((c) => c.scrollWidth - c.clientWidth));
    expect(sobras.length).toBeGreaterThan(0);
    expect(Math.max(...sobras), caminho).toBeLessThanOrEqual(0);
    const linhas = await page.locator(`${seletor} .email`).evaluate((e) => new Set([...e.getClientRects()].map((r) => Math.round(r.top))).size);
    expect(linhas, 'linhas do e-mail').toBeLessThanOrEqual(2);
  }
});

test('o menu cabe em telas intermediárias', async ({ page }) => {
  for (const largura of [768, 1001]) {
    await page.setViewportSize({ width: largura, height: 800 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    expect((await page.locator('.cabecalho').boundingBox())!.height).toBeLessThan(90);
  }
});

test('conteúdo das páginas institucionais', async ({ page }) => {
  await page.goto('/quem-somos/');
  await expect(page.locator('.definicoes li')).toHaveCount(7);
  await page.goto('/solucoes/');
  await expect(page.locator('.solucoes article')).toHaveCount(3);
  await page.goto('/metodo/');
  await expect(page.locator('.etapas h3')).toHaveText(['Mapeamento', 'Rentabilidade', 'Estratégia comercial', 'Integração operacional', 'Execução', 'Governança']);
});

test('o PAC respeita as regras de comunicação', async ({ page }) => {
  await page.goto('/programas/pac/');
  const texto = await page.locator('main').innerText();
  for (const obrigatorio of ['fase piloto', '192', '188', 'não faz diagnóstico nem tratamento', 'sigilo pode ser quebrado']) {
    expect(texto).toContain(obrigatorio);
  }
  expect(texto).not.toMatch(/alcoolista|NR-1|anônim|sigilo (absoluto|total)|R\$/i);
  const botao = page.getByRole('link', { name: 'Falar sobre o PAC' });
  expect(decodeURIComponent((await botao.getAttribute('href'))!)).toContain('Vi o PAC');
});
