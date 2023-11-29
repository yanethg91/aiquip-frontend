import { FormControl, Validators } from '@angular/forms';
import { AiValidators } from '@shared/validators/ai-validators.class';

export class EWeigthGControl extends FormControl {
  constructor() {
    super('', {
      validators: [
        Validators.maxLength(10),
        AiValidators.noInitialSpaceValidator,
      ],
    });
  }
}
