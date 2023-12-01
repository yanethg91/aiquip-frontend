import { FormControl, Validators } from '@angular/forms';
import { AiValidators } from '@shared/validators/ai-validators.class';

export class EObservationControl extends FormControl {
  constructor() {
    super('', {
      validators: [
        Validators.maxLength(255),
        AiValidators.noInitialSpaceValidator,
      ],
    });
  }
}
