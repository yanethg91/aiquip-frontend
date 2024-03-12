import { FormControl, Validators } from '@angular/forms';

export class ENoIControl extends FormControl {
  constructor() {
    super('', {
      validators: [Validators.required, Validators.maxLength(10)],
    });
  }
}
