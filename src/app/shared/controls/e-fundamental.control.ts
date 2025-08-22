import { FormControl, Validators } from '@angular/forms';

import { AiValidators } from '@shared/validators/ai-validators.class';

export class EFundamentalControl extends FormControl {
  constructor() {
    super(undefined, {
      validators: [
        Validators.required,
        Validators.maxLength(10),
        AiValidators.initialZeroNoFloat,
      ],
    });
  }
}
