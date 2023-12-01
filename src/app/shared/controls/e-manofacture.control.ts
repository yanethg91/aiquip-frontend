import { FormControl, Validators } from '@angular/forms';
import { AiValidators } from '@shared/validators/ai-validators.class';

export class EManofactureControl extends FormControl {
  constructor() {
    super('', {
      validators: [
        Validators.required,
        Validators.maxLength(4),
        AiValidators.noInitialSpaceValidator,
      ],
    });
  }
}
