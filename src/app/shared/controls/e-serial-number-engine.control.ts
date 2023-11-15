import { FormControl, Validators } from '@angular/forms';
import { AiValidators } from '@shared/validators/ai-validators.class';

export class ESNumberEControl extends FormControl {
  constructor() {
    super('', {
      validators: [
        Validators.required,
        Validators.maxLength(10),
        AiValidators.noInitialSpaceValidator,
      ],
    });
  }
}
