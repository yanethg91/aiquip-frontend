import { FormControl, Validators } from '@angular/forms';

export class EUseLifeControl extends FormControl {
  constructor() {
    super('', {
      validators: [Validators.maxLength(3)],
    });
  }
}
