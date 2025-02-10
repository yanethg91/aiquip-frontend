import { Directive, HostListener, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

export const SPECIAL_CHARACTERS_LIMITED = /^[a-zA-Z0-9áéíóúÁÉÍÓÚüÜñÑ.,/\-_ ]*$/;

@Directive({
  selector: '[appInputSpecialCharactersLimited]',
})
export class InputSpecialCharactersLimitedDirective {
  @Input() formControlDirective?: AbstractControl | null;

  constructor() {}

  @HostListener('input', ['$event'])
  validateInput(event: KeyboardEvent): void {
    const eventTarget = event.target as HTMLInputElement;
    if (!SPECIAL_CHARACTERS_LIMITED.test(eventTarget.value)) {
      this.formControlDirective?.setValue(
        eventTarget.value.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚüÜñÑ.,/\-_ ]/g, ''),
      );
      event.preventDefault();
      event.stopPropagation();
    }
  }
}
