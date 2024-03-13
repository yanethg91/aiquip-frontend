import { FormControl, Validators } from '@angular/forms';

export class EPriceControl extends FormControl {
  constructor() {
    super(undefined, {
      validators: [Validators.maxLength(10)],
    });
  }
}
