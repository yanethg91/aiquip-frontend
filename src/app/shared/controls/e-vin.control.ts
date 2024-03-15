import { FormControl, Validators } from '@angular/forms';

export class EVinControl extends FormControl {
  constructor() {
    super('', {
      validators: [Validators.required, Validators.maxLength(17)],
    });
  }
}
