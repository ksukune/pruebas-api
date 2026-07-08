import { Actor } from '../actors/Actor';
import { Get } from '../interactions/HTTPInteractions';
import { AutomationExerciseEndpoints } from '../endpoints/AutomationExerciseEndpoints';

export class GetProductsList {
  /**
   * Crea una instancia de la tarea para obtener la lista de productos.
   */
  static toSeeAllProducts(): GetProductsList {
    return new GetProductsList();
  }

  async performAs(actor: Actor): Promise<void> {
    await actor.attemptsTo(
      Get.from(AutomationExerciseEndpoints.PRODUCTS_LIST)
    );
  }
}
