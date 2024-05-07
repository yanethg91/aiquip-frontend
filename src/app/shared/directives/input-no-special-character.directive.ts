/*import { Directive, HostListener, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

export const NO_SPECIAL_CHARACTER = /^[a-zA-Z0-9]*$/;
@Directive({
  selector: '[appInputNoSpecialCharacters]',
  // selector: 'input',
})
export class InputNoSpecialCharacterDirective {
  @Input() formControlDirective?: AbstractControl | null;

  constructor() {}

  @HostListener('input', ['$event'])
  notEmoji(event: KeyboardEvent): void {
    const eventTarget = event.target as HTMLInputElement;
    if (!NO_SPECIAL_CHARACTER.test(eventTarget.value)) {
      this.formControlDirective?.setValue(
        (this.formControlDirective.value as string).slice(0, -1),
      );
      event.preventDefault();
      event.stopPropagation();
    }
  }
}*/
import { Directive, HostListener, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

export const NO_SPECIAL_CHARACTER = /^[a-zA-Z0-9]*$/;

@Directive({
  selector: '[appInputNoSpecialCharacters]',
})
export class InputNoSpecialCharacterDirective {
  @Input() formControlDirective?: AbstractControl | null;

  constructor() {}

  @HostListener('input', ['$event'])
  notEmoji(event: KeyboardEvent): void {
    const eventTarget = event.target as HTMLInputElement;
    if (!NO_SPECIAL_CHARACTER.test(eventTarget.value)) {
      this.formControlDirective?.setValue(
        eventTarget.value.replace(/[^a-zA-Z0-9]/g, ''),
      );
      event.preventDefault();
      event.stopPropagation();
    }
  }
}
