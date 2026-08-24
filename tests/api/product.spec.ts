import { test, expect } from '@playwright/test';
import { searchProducts, getProduct } from '../../helpers/api-client';

test.describe('API: productos', () => {

  test('búsqueda de productos devuelve resultados', async () => {
    const products = await searchProducts('Pliers');

    // La búsqueda debe devolver al menos un resultado
    expect(products.length).toBeGreaterThan(0);
  });

  test('cada producto tiene los campos requeridos', async () => {
    const products = await searchProducts('Pliers');
    const product = products[0];

    // Validamos estructura del producto
    expect(product.id).toBeTruthy();
    expect(product.name).toBeTruthy();
    expect(typeof product.price).toBe('number');
    expect(product.price).toBeGreaterThan(0);
    expect(typeof product.in_stock).toBe('boolean');
  });

  test('GET /products/:id devuelve el producto correcto', async () => {
    const products = await searchProducts('Pliers');
    const { id, name } = products[0];

    const detail = await getProduct(id);

    // El detalle debe corresponder al mismo producto
    expect(detail.id).toBe(id);
    expect(detail.name).toBe(name);
  });

});