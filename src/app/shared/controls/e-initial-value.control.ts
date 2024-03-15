import { FormControl, Validators } from '@angular/forms';

export class EInitialValueControl extends FormControl {
  constructor() {
    super(undefined, {
      validators: [Validators.required, Validators.maxLength(4)],
    });
  }
}
