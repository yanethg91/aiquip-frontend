import { Directive, HostListener, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

export const NO_SPECIAL_CHARACTER = /^[a-zA-Z0-9]*$/;
@Directive({
  selector: '[appInputNoSpecialCharacters]',
  // selector: 'input',
})
export class InputNoSpecialCharacterDirective {
  @Input() formControlDirective?: AbstractControl | null;

  constructor() {}

  @HostListener('keydown', ['$event'])
  notEmoji(event: KeyboardEvent): void {
    const eventTarget = event.target as HTMLInputElement;
    console.log(NO_SPECIAL_CHARACTER.test(eventTarget.value));
    if (!NO_SPECIAL_CHARACTER.test(eventTarget.value)) {
      event.preventDefault();
      event.stopPropagation();
    }
  }
}
