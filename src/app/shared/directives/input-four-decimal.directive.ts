import { Directive, ElementRef, HostListener, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Directive({
  selector: '[appFourDecimal]',
})
export class InputFourDecimalDirective {
  @Input() formControlDirective?: AbstractControl | null;

  constructor(private el: ElementRef) {}

  @HostListener('input', ['$event'])
  changeValue(event: Event): void {
    const target = event.target as HTMLInputElement;
    if (target.value.split('.')[1] && target.value.split('.')[1].length > 4) {
      const numberDecimalPart = target.value.split('.')[1].slice(0, 4);
      const newNumber = +`${target.value.split('.')[0]}.${numberDecimalPart}`;
      if (this.formControlDirective) {
        {
          console.log(newNumber);
          this.formControlDirective.setValue(+newNumber);
        }
      }

      target.value = newNumber.toString();
    }
  }
}
