import { Directive, HostListener, Optional } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appEquipmentSNumber]',
})
export class InputEquipmentSnumberDirective {
  constructor(@Optional() private ngControl: NgControl) {}

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // Permitir solo caracteres alfanuméricos
    value = value.replace(/[^a-zA-Z0-9]/g, '');

    // Limitar a un máximo de 15 caracteres
    if (value.length > 15) {
      value = value.slice(0, 15);
    }

    // Actualizar el valor del control del formulario
    if (value !== input.value) {
      this.ngControl.control?.setValue(value);
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent) {
    const clipboardData = event.clipboardData;
    const pastedText = clipboardData?.getData('text');
    if (pastedText) {
      let value = pastedText.replace(/[^a-zA-Z0-9]/g, '');

      // Limitar a un máximo de 15 caracteres
      if (value.length > 15) {
        value = value.slice(0, 15);
      }

      event.preventDefault();
      this.ngControl.control?.setValue(value);
    }
  }
}
