import { APIRequestContext, APIResponse } from '@playwright/test';

export class Actor {
  private name: string;
  private requestContext?: APIRequestContext;
  private lastResponse?: APIResponse;
  private lastResponseBody?: any;
  private responseTimeMs?: number;

  constructor(name: string) {
    this.name = name;
  }

  /**
   * Crea una instancia del actor con un nombre descriptivo.
   */
  static named(name: string): Actor {
    return new Actor(name);
  }

  /**
   * Le otorga al actor la habilidad de hacer peticiones HTTP usando Playwright APIRequestContext.
   */
  whoCan(ability: APIRequestContext): Actor {
    this.requestContext = ability;
    return this;
  }

  /**
   * Recupera la habilidad de API del actor.
   */
  abilityToUseAPI(): APIRequestContext {
    if (!this.requestContext) {
      throw new Error(`El actor "${this.name}" no tiene asignada la habilidad para interactuar con servicios HTTP.`);
    }
    return this.requestContext;
  }

  /**
   * Ejecuta una serie de tareas o interacciones secuencialmente.
   */
  async attemptsTo(...tasks: { performAs(actor: Actor): Promise<void> }[]): Promise<void> {
    for (const task of tasks) {
      await task.performAs(this);
    }
  }

  /**
   * Resuelve una pregunta sobre el estado actual de la API o la respuesta recibida.
   */
  async asks<T>(question: { answeredBy(actor: Actor): Promise<T> }): Promise<T> {
    return await question.answeredBy(this);
  }

  /**
   * Guarda la última respuesta HTTP recibida y su tiempo de respuesta.
   */
  setLastResponse(response: APIResponse, responseTimeMs: number): void {
    this.lastResponse = response;
    this.responseTimeMs = responseTimeMs;
    this.lastResponseBody = undefined; // Limpia el cuerpo anterior para parsear el nuevo cuando se solicite
  }

  /**
   * Obtiene el objeto APIResponse de Playwright de la última petición ejecutada.
   */
  getLastResponse(): APIResponse {
    if (!this.lastResponse) {
      throw new Error(`El actor "${this.name}" aún no ha recibido ninguna respuesta HTTP.`);
    }
    return this.lastResponse;
  }

  /**
   * Obtiene el cuerpo JSON de la última respuesta de forma asíncrona y lo almacena en caché.
   */
  async getLastResponseBody(): Promise<any> {
    if (!this.lastResponse) {
      throw new Error(`El actor "${this.name}" no tiene ninguna respuesta HTTP almacenada.`);
    }
    if (this.lastResponseBody === undefined) {
      const text = await this.lastResponse.text();
      try {
        this.lastResponseBody = JSON.parse(text);
      } catch {
        this.lastResponseBody = text;
      }
    }
    return this.lastResponseBody;
  }

  /**
   * Devuelve el tiempo de respuesta de la última petición en milisegundos.
   */
  getResponseTime(): number {
    if (this.responseTimeMs === undefined) {
      throw new Error(`El actor "${this.name}" no tiene registrado el tiempo de respuesta de la última petición.`);
    }
    return this.responseTimeMs;
  }

  getName(): string {
    return this.name;
  }
}
