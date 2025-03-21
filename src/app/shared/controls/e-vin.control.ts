import { FormControl, Validators } from '@angular/forms';

export class EVinControl extends FormControl {
  constructor() {
    super('', {
      validators: [Validators.maxLength(17)],
    });
  }
}
