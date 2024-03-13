import { FormControl, Validators } from '@angular/forms';

export class EInitialValueControl extends FormControl {
  constructor() {
    super(0, {
      validators: [Validators.required, Validators.maxLength(4)],
    });
  }
}
