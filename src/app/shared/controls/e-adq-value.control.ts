import { FormControl, Validators } from '@angular/forms';

export class EAdqValueControl extends FormControl {
  constructor() {
    super(0, {
      validators: [Validators.required, Validators.maxLength(10)],
    });
  }
}
