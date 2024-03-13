import { FormControl, Validators } from '@angular/forms';
import { AiValidators } from '@shared/validators/ai-validators.class';

export class EPriceControl extends FormControl {
  constructor() {
    super(undefined, {
      validators: [
        Validators.maxLength(10),
        AiValidators.noInitialSpaceValidator,
      ],
    });
  }
}
