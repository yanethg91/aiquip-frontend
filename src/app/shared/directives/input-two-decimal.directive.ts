import { Directive, ElementRef, HostListener, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Directive({
  selector: '[appTwoDecimal]',
})
export class InputTwoDecimalDirective {
  @Input() control?: AbstractControl | null;

  constructor(private el: ElementRef) {}

  @HostListener('input', ['$event'])
  changeValue(event: Event): void {
    const target = event.target as HTMLInputElement;
    if (target.value.split('.')[1] && target.value.split('.')[1].length > 2) {
      const numberDecimalPart = target.value.split('.')[1].slice(0, 2);
      const newNumber = +`${target.value.split('.')[0]}.${numberDecimalPart}`;
      if (this.control) {
        {
          console.log(newNumber);
          this.control.setValue(+newNumber);
        }
      }

      target.value = newNumber.toString();
    }
  }
}
