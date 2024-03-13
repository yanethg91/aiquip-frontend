import { FormControl, Validators } from '@angular/forms';

export class EWeigthGControl extends FormControl {
  constructor() {
    super('', {
      validators: [Validators.maxLength(10)],
    });
  }
}
