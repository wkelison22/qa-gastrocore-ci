import { test, expect } from '@playwright/test';

test.describe('GastroCore Lab - Fluxos E2E', () => {
  test('E2E-01: carrega a aplicação e exibe o formulário de autenticação', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));

    await page.goto('/');

    await expect(page).toHaveTitle(/GastroCore ERP/i);
    await expect(page.getByRole('heading', { name: /Ambiente de Testes/i })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Escritório', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cozinha PIN', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Novo Acesso', exact: true })).toBeVisible();
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Entrar no Sistema', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: /Helena Tavares/i })).toBeVisible();

    expect(pageErrors).toEqual([]);
  });
test('E2E-02: alterna entre os modos Escritório, Cozinha PIN e Novo Acesso', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));

    await page.goto('/');

    const emailInput = page.locator('input[type="email"]');
    await expect(emailInput).toBeVisible();

    await page.getByRole('button', { name: 'Cozinha PIN', exact: true }).click();
    await expect(emailInput).toBeHidden();

    await page.getByRole('button', { name: 'Novo Acesso', exact: true }).click();
    await expect(emailInput).toBeHidden();
    await expect(page.getByText('Política de Acesso Corporativo B2B')).toBeVisible();

    const linkSuporte = page.getByRole('link', { name: 'Falar com o Suporte CESIC' });
    await expect(linkSuporte).toBeVisible();
    await expect(linkSuporte).toHaveAttribute('href', /^https:\/\/wa\.me\//);

    await page.getByRole('button', { name: 'Escritório', exact: true }).click();
    await expect(emailInput).toBeVisible();
    await expect(page.getByRole('button', { name: 'Entrar no Sistema', exact: true })).toBeVisible();
await page.getByRole('button', { name: 'Cozinha PIN', exact: true }).click();
    await expect(emailInput).toBeHidden();
    await expect(page.getByText(/Acesso Rápido Chão de Fábrica/i)).toBeVisible();
    await expect(page.getByText(/Digite seu PIN de 4 dígitos/i)).toBeVisible();
    expect(pageErrors).toEqual([]);
  });

  test('E2E-03: alterna o tema escuro/claro e mantém layout mobile sem scroll horizontal', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));

    await page.goto('/');

    const lerEstadoTema = () =>
      page.evaluate(() =>
        JSON.stringify({
          htmlClass: document.documentElement.className,
          dataTheme: document.documentElement.getAttribute('data-theme'),
          bodyClass: document.body.className,
          bg: getComputedStyle(document.body).backgroundColor,
        })
      );

    const estadoAntes = await lerEstadoTema();
    await page.getByRole('button', { name: 'Alternar tema escuro/claro' }).click();
    await expect.poll(lerEstadoTema).not.toBe(estadoAntes);

    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Entrar no Sistema', exact: true })).toBeVisible();

    const layout = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));

    expect(layout.scrollWidth).toBeLessThanOrEqual(layout.innerWidth + 1);
    expect(pageErrors).toEqual([]);
  });
});