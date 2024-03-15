import { FormControl, Validators } from '@angular/forms';

export class EAdqValueControl extends FormControl {
  constructor() {
    super(undefined, {
      validators: [Validators.required, Validators.maxLength(10)],
    });
  }
}
