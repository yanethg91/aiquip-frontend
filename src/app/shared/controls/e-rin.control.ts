import { FormControl, Validators } from '@angular/forms';
import { AiValidators } from '@shared/validators/ai-validators.class';

export class ERinControl extends FormControl {
  constructor() {
    super('', {
      validators: [
        Validators.required,
        Validators.maxLength(8),
        AiValidators.noInitialSpaceValidator,
      ],
    });
  }
}
