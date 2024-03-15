import { FormControl, Validators } from '@angular/forms';

export class EStartUpControl extends FormControl {
  constructor() {
    super('', {
      validators: [Validators.required, Validators.maxLength(4)],
    });
  }
}
