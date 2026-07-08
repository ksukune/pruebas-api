import { Actor } from '../actors/Actor';

export class LastResponse {
  /**
   * Pregunta por el código de estado HTTP real (ej. 200).
   */
  static statusCode() {
    return {
      async answeredBy(actor: Actor): Promise<number> {
        return actor.getLastResponse().status();
      }
    };
  }

  /**
   * Pregunta por el campo interno 'responseCode' retornado en el cuerpo del JSON (ej. 200 o 405).
   */
  static responseCode() {
    return {
      async answeredBy(actor: Actor): Promise<number> {
        const body = await actor.getLastResponseBody();
        if (body && typeof body === 'object' && 'responseCode' in body) {
          return body.responseCode;
        }
        throw new Error('El cuerpo de la respuesta no contiene la propiedad "responseCode".');
      }
    };
  }

  /**
   * Pregunta por el cuerpo completo de la respuesta HTTP parseada.
   */
  static body() {
    return {
      async answeredBy(actor: Actor): Promise<any> {
        return await actor.getLastResponseBody();
      }
    };
  }

  /**
   * Pregunta por el tiempo transcurrido en procesar la petición HTTP (en milisegundos).
   */
  static responseTime() {
    return {
      async answeredBy(actor: Actor): Promise<number> {
        return actor.getResponseTime();
      }
    };
  }

  /**
   * Valida si el esquema de productos devuelto cumple con la estructura esperada:
   * {
   *   responseCode: number,
   *   products: Array<{
   *     id: number,
   *     name: string,
   *     price: string,
   *     brand: string,
   *     category: {
   *       usertype: { usertype: string },
   *       category: string
   *     }
   *   }>
   * }
   */
  static hasValidProductsSchema() {
    return {
      async answeredBy(actor: Actor): Promise<boolean> {
        const body = await actor.getLastResponseBody();
        if (!body || typeof body !== 'object') {
          return false;
        }
        if (body.responseCode !== 200) {
          return false;
        }
        if (!Array.isArray(body.products)) {
          return false;
        }

        for (const product of body.products) {
          const hasBaseFields =
            typeof product.id === 'number' &&
            typeof product.name === 'string' &&
            typeof product.price === 'string' &&
            typeof product.brand === 'string';

          if (!hasBaseFields) {
            return false;
          }

          // Validación de categoría anidada
          const category = product.category;
          if (!category || typeof category !== 'object') {
            return false;
          }

          const hasCategoryFields =
            typeof category.category === 'string' &&
            category.usertype &&
            typeof category.usertype === 'object' &&
            typeof category.usertype.usertype === 'string';

          if (!hasCategoryFields) {
            return false;
          }
        }

        return true;
      }
    };
  }
}
