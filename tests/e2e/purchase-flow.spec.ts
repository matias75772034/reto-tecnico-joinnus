import { test, expect } from '@playwright/test';
import { loginViaAPI } from '../../helpers/api-client';

test.describe('Flujo de compra', () => {

  test.beforeEach(async ({ page, context }) => {
    // Login por API e inyección de sesión al browser
    const token = await loginViaAPI();

    await context.addInitScript((authToken) => {
      window.localStorage.setItem('auth-token', authToken);
    }, token);

    await page.goto('/');
  });

  test('busca un producto, lo agrega al carrito y llega al checkout', async ({ page }) => {
    // 1. Buscar producto
    await page.locator('[data-test="search-query"]').fill('Pliers');
    await page.locator('[data-test="search-submit"]').click();

    // 2. Esperar resultados y hacer clic en el primero
    await page.locator('[data-test="search_completed"]').first().click();

    // 3. Agregar al carrito
    await page.locator('[data-test="add-to-cart"]').click();

    // 4. Ir al carrito
    await page.locator('[data-test="nav-cart"]').click();

    // 5. Proceder al checkout
    await page.locator('[data-test="proceed-1"]').click();

    // 6. Verificar que llegamos al checkout
    await expect(page).toHaveURL(/checkout/);
  });

});