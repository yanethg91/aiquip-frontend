import { Directive, HostListener, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Directive({
  selector: '[appInputNoInitialZero]',
  // selector: 'input',
})
export class InputNoInitialZeroDirective {
  @Input() formControlDirective?: AbstractControl | null;

  constructor() {}

  @HostListener('input', ['$event'])
  notInitialZero(event: Event): void {
    const eventTarget = event.target as HTMLInputElement;

    if (eventTarget.value[0] === '0') {
      console.log(eventTarget.value[0]);
      this.formControlDirective?.setValue('');
      event.preventDefault();
      event.stopPropagation();
    }
  }
}
