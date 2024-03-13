import { FormControl, Validators } from '@angular/forms';
import { AiValidators } from '@shared/validators/ai-validators.class';

export class EInitialValueControl extends FormControl {
  constructor() {
    super(undefined, {
      validators: [
        Validators.required,
        Validators.maxLength(4),
        AiValidators.noInitialSpaceValidator,
      ],
    });
  }
}
