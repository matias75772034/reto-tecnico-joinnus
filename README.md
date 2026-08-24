# Suite de pruebas – practicesoftwaretesting.com

Playwright + TypeScript. Un test E2E del flujo de compra y tres tests de API sobre el recurso de productos.

## Cómo levantar y correr el proyecto

**Requisitos:** Node.js instalado

```bash
# 1. Instalar dependencias y browsers
npm install
npx playwright install chromium

# 2. Configurar credenciales
# Crear archivo .env en la raíz con:
USER_EMAIL=customer@practicesoftwaretesting.com
USER_PASSWORD=welcome01

# 3. Correr toda la suite
npx playwright test

# Correr solo E2E o solo API
npx playwright test tests/e2e
npx playwright test tests/api

# Ver reporte HTML
npx playwright show-report
```

## Qué se dejo fuera y por qué

- **Confirmación de compra:** el test E2E llega hasta el checkout pero no confirma la orden. Confirmarla consumiría stock real y la segunda corrida podría fallar — que es exactamente el escenario que el punto 4 busca evitar.
- **Casos negativos de login:** credenciales inválidas, usuario bloqueado. No eran el foco del enunciado.
- **Cross-browser:** la suite corre solo en Chromium. Agregar Firefox y Safari es trivial en el config pero innecesario para validar la lógica del flujo.

## Si tuviera que llevar esto a 200 tests

- **Page Object Model:** con un test la lógica en el spec está bien. Con 20 tests los selectores dispersos se vuelven un problema de mantenimiento. Un `CartPage`, `ProductPage`, `CheckoutPage` centraliza eso.
- **Fixtures granulares:** un fixture que entregue un producto con stock garantizado, otro que entregue un carrito ya armado. Los tests describen qué prueban, no cómo arman el estado.
- **Usuarios aislados por worker:** si se habilita el paralelismo, cada worker necesita su propio usuario para no pisar el carrito del otro.
- **Tags por tipo:** `@smoke`, `@regression`, `@api`. El pipeline corre smoke en cada PR y regresión completa en merge.
- **Reporte centralizado:** Allure o similar, con historial para detectar flakiness sostenida.