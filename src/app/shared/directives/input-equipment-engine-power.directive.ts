import { Directive, HostListener, Optional } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appEquipmentEnginePowerInput]',
})
export class InputEquipmentEnginePowerDirective {
  constructor(@Optional() private ngControl: NgControl) {}

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // Permitir solo dígitos y un punto para decimales
    value = value.replace(/[^0-9.]/g, '');

    // Validar que solo se permita un punto decimal
    const parts = value.split('.');
    if (parts.length > 2) {
      value = `${parts[0]}.${parts[1]}`; // Mantener solo la primera parte decimal
    }

    // Eliminar ceros a la izquierda, excepto si el valor es "0" o comienza con "0."
    value = value.replace(/^0+(?!\.|$)/, '');

    // Limitar a un máximo de 4 caracteres, pero permitir temporalmente un punto al final
    if (value.length > 4) {
      if (value.includes('.') && value.indexOf('.') <= 3) {
        value = value.slice(0, 4);
      } else {
        value = value.slice(0, 4);
      }
    }

    // Actualizar el valor del control del formulario si ha cambiado
    if (value !== input.value) {
      this.ngControl.control?.setValue(value);
    }
  }

  @HostListener('blur', ['$event'])
  onBlur(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // Eliminar el punto si está al final del valor
    if (value.endsWith('.')) {
      value = value.slice(0, -1);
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
      // Permitir solo dígitos y un punto para decimales
      let value = pastedText.replace(/[^0-9.]/g, '');

      // Validar que solo se permita un punto decimal
      const parts = value.split('.');
      if (parts.length > 2) {
        value = `${parts[0]}.${parts[1]}`;
      }

      // Eliminar ceros a la izquierda, excepto si el valor es "0" o comienza con "0."
      value = value.replace(/^0+(?!\.|$)/, '');

      // Limitar a un máximo de 4 caracteres
      if (value.length > 4) {
        value = value.slice(0, 4);
      }

      // Evitar la entrada predeterminada y establecer el valor manualmente
      event.preventDefault();
      this.ngControl.control?.setValue(value);
    }
  }
}
