import { FormControl, Validators } from '@angular/forms';
import { AiValidators } from '@shared/validators/ai-validators.class';

export class ETuitionControl extends FormControl {
  constructor() {
    super('', {
      validators: [
        Validators.required,
        Validators.maxLength(7),
        AiValidators.noInitialSpaceValidator,
      ],
    });
  }
}
