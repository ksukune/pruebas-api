import { test, expect } from '@playwright/test';
import { Actor } from '../src/actors/Actor';
import { GetProductsList } from '../src/tasks/GetProductsList';
import { PostProductsList } from '../src/tasks/PostProductsList';
import { LastResponse } from '../src/questions/LastResponse';

test.describe('Automation Exercise - API Products List', () => {
  let tester: Actor;

  test.beforeEach(async ({ request }) => {
    // Inicializar el actor con la habilidad de realizar peticiones API
    tester = Actor.named('QA Specialist').whoCan(request);
  });

  test('debería responder HTTP 200 y obtener la lista de productos con esquema válido mediante GET', async () => {
    // Ejecutar la tarea de obtener todos los productos
    await tester.attemptsTo(
      GetProductsList.toSeeAllProducts()
    );

    // 1. Validar el código de estado HTTP real de la petición en la capa de transporte
    const httpStatus = await tester.asks(LastResponse.statusCode());
    expect(httpStatus).toBe(200);

    // 2. Validar el responseCode interno que retorna el cuerpo de la respuesta de la API
    const internalCode = await tester.asks(LastResponse.responseCode());
    expect(internalCode).toBe(200);

    // 3. Validar que el cuerpo de la respuesta cumpla estrictamente con el contrato/esquema JSON de productos
    const isSchemaValid = await tester.asks(LastResponse.hasValidProductsSchema());
    expect(isSchemaValid).toBe(true);

    // 4. Validar el SLA de rendimiento (tiempo de respuesta menor a 3000ms)
    const responseTime = await tester.asks(LastResponse.responseTime());
    console.log(`[Performance SLA] GET /api/productsList tardó: ${responseTime}ms`);
    expect(responseTime).toBeLessThan(3000);
  });

  test('debería responder con error 405 en el cuerpo al intentar hacer POST al endpoint de productos', async () => {
    // Ejecutar la tarea de hacer POST inválido
    await tester.attemptsTo(
      PostProductsList.withInvalidMethod()
    );

    // 1. Validar el código de estado HTTP real en transporte (el servidor responde HTTP 200 en capa de red)
    const httpStatus = await tester.asks(LastResponse.statusCode());
    expect(httpStatus).toBe(200);

    // 2. Validar que el responseCode interno en el JSON del cuerpo sea 405 (Método no permitido)
    const internalCode = await tester.asks(LastResponse.responseCode());
    expect(internalCode).toBe(405);

    // 3. Validar que el mensaje de respuesta sea acorde con el error de método no permitido
    const body = await tester.asks(LastResponse.body());
    expect(body).toHaveProperty('message');
    expect(body.message).toBe('This request method is not supported.');
  });
});
