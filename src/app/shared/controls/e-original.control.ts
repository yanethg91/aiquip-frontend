import { FormControl, Validators } from '@angular/forms';

export class EOriginalControl extends FormControl {
  constructor() {
    super('', {
      validators: [Validators.required],
    });
  }
}
