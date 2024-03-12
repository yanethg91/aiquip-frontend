import { Directive, HostListener, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

export const NO_SPECIAL_CHARACTER = /[^A-Za-z0-9]/;
@Directive({
  selector: '[appInputNoSpecialCharacters]',
  // selector: 'input',
})
export class InputNoSpecialCharacterDirective {
  @Input() formControlDirective?: AbstractControl | null;

  constructor() {}

  @HostListener('input', ['$event'])
  notEmoji(event: Event): void {
    const eventTarget = event.target as HTMLInputElement;
    if (!NO_SPECIAL_CHARACTER.test(eventTarget.value)) {
      event.preventDefault();
      event.stopPropagation();
    }
  }
}
