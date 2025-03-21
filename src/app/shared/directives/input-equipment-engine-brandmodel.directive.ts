import { Directive, HostListener, Optional } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appEquipmentEngineBrandModelInput]',
})
export class InputEquipmentEngineBrandModelDirective {
  constructor(@Optional() private ngControl: NgControl) {}

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // Permitir solo letras, números y los caracteres permitidos (espacio, /, ., -, _)
    value = value.replace(/[^a-zA-Z0-9 /.\-_]/g, '');

    // Limitar el valor a un máximo de 50 caracteres
    if (value.length > 50) {
      value = value.slice(0, 50);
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
      // Permitir solo letras, números y los caracteres permitidos
      let value = pastedText.replace(/[^a-zA-Z0-9 /.\-_]/g, '');

      // Limitar el valor a un máximo de 50 caracteres
      if (value.length > 50) {
        value = value.slice(0, 50);
      }

      // Evitar la entrada predeterminada y establecer el valor manualmente
      event.preventDefault();
      this.ngControl.control?.setValue(value);
    }
  }
}
