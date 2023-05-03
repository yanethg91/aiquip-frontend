import { AbstractControl, ValidationErrors } from '@angular/forms';

export class AiValidators {
  static noInitialSpaceValidator = (
    control: AbstractControl
  ): ValidationErrors | null => {
    return (control.value as string).trim().length === 0
      ? { noInitWhiteSpace: { value: control.value } }
      : null;
  };
}
