import { Actor } from '../actors/Actor';

export class Get {
  private url: string;
  private options?: Parameters<Actor['abilityToUseAPI']['get']>[1];

  constructor(url: string, options?: Parameters<Actor['abilityToUseAPI']['get']>[1]) {
    this.url = url;
    this.options = options;
  }

  /**
   * Genera una interacción GET para un endpoint y opciones específicos.
   */
  static from(url: string, options?: Parameters<Actor['abilityToUseAPI']['get']>[1]): Get {
    return new Get(url, options);
  }

  async performAs(actor: Actor): Promise<void> {
    const client = actor.abilityToUseAPI();

    console.log(`\n==================================================`);
    console.log(`🚀 [PETICIÓN ENVIADA] GET -> ${this.url}`);
    if (this.options) {
      console.log(`📦 [PARÁMETROS/CABECERAS]:`, JSON.stringify(this.options, null, 2));
    }

    const startTime = Date.now();
    const response = await client.get(this.url, this.options);
    const endTime = Date.now();
    const duration = endTime - startTime;

    actor.setLastResponse(response, duration);

    const status = response.status();
    const statusText = response.statusText();
    const body = await actor.getLastResponseBody();

    console.log(`📥 [RESPUESTA RECIBIDA] HTTP ${status} ${statusText} | Duración: ${duration}ms`);
    console.log(`📋 [CUERPO JSON]:`, JSON.stringify(body, null, 2));
    console.log(`==================================================\n`);
  }
}

export class Post {
  private url: string;
  private options?: Parameters<Actor['abilityToUseAPI']['post']>[1];

  constructor(url: string, options?: Parameters<Actor['abilityToUseAPI']['post']>[1]) {
    this.url = url;
    this.options = options;
  }

  /**
   * Genera una interacción POST para un endpoint y opciones específicos.
   */
  static to(url: string, options?: Parameters<Actor['abilityToUseAPI']['post']>[1]): Post {
    return new Post(url, options);
  }

  async performAs(actor: Actor): Promise<void> {
    const client = actor.abilityToUseAPI();

    console.log(`\n==================================================`);
    console.log(`🚀 [PETICIÓN ENVIADA] POST -> ${this.url}`);
    if (this.options) {
      console.log(`📦 [PAYLOAD/CABECERAS]:`, JSON.stringify(this.options, null, 2));
    }

    const startTime = Date.now();
    const response = await client.post(this.url, this.options);
    const endTime = Date.now();
    const duration = endTime - startTime;

    actor.setLastResponse(response, duration);

    const status = response.status();
    const statusText = response.statusText();
    const body = await actor.getLastResponseBody();

    console.log(`📥 [RESPUESTA RECIBIDA] HTTP ${status} ${statusText} | Duración: ${duration}ms`);
    console.log(`📋 [CUERPO JSON]:`, JSON.stringify(body, null, 2));
    console.log(`==================================================\n`);
  }
}
