import { Directive, HostListener, Optional } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appEquipmentYears]',
})
export class InputEquipmentYearsDirective {
  constructor(@Optional() private ngControl: NgControl) {}

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // Permitir solo dígitos numéricos
    value = value.replace(/[^0-9]/g, '');

    // Eliminar ceros a la izquierda, excepto si el valor es "0"
    value = value.replace(/^0+(?=\d)/, '');

    // Limitar el valor a un máximo de 4 dígitos
    if (value.length > 4) {
      value = value.slice(0, 4);
    }

    // Actualizar el valor del control del formulario si ha cambiado
    if (value !== input.value) {
      this.ngControl.control?.setValue(value);
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent) {
    const clipboardData = event.clipboardData;
    const pastedText = clipboardData?.getData('text');
    if (pastedText) {
      let value = pastedText.replace(/[^0-9]/g, '');

      // Eliminar ceros a la izquierda, excepto si el valor es "0"
      value = value.replace(/^0+(?=\d)/, '');

      // Limitar el valor a un máximo de 4 dígitos
      if (value.length > 4) {
        value = value.slice(0, 4);
      }

      // Evitar la entrada predeterminada y establecer el valor manualmente
      event.preventDefault();
      this.ngControl.control?.setValue(value);
    }
  }
}
