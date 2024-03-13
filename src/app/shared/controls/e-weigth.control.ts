import { FormControl, Validators } from '@angular/forms';

export class EWeigthControl extends FormControl {
  constructor() {
    super(undefined, {
      validators: [Validators.maxLength(10)],
    });
  }
}
