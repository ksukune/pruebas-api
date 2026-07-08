import { Actor } from '../actors/Actor';
import { Post } from '../interactions/HTTPInteractions';
import { AutomationExerciseEndpoints } from '../endpoints/AutomationExerciseEndpoints';

export class PostProductsList {
  /**
   * Crea una instancia de la tarea para intentar crear/modificar productos usando POST (método inválido en este endpoint).
   */
  static withInvalidMethod(): PostProductsList {
    return new PostProductsList();
  }

  async performAs(actor: Actor): Promise<void> {
    await actor.attemptsTo(
      Post.to(AutomationExerciseEndpoints.PRODUCTS_LIST)
    );
  }
}
