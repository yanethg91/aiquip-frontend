import { FormControl, Validators } from '@angular/forms';

export class EManofactureControl extends FormControl {
  constructor() {
    super(undefined, {
      validators: [Validators.required, Validators.maxLength(4)],
    });
  }
}
