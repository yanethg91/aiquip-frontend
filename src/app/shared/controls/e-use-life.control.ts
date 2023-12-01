import { FormControl, Validators } from '@angular/forms';
import { AiValidators } from '@shared/validators/ai-validators.class';

export class EUseLifeControl extends FormControl {
  constructor() {
    super('', {
      validators: [
        Validators.maxLength(3),
        AiValidators.noInitialSpaceValidator,
      ],
    });
  }
}
