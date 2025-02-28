import { Directive, HostListener, Optional } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appLifeIntegerNumber]',
})
export class InputLifeIntegerNumberDirective {
  constructor(@Optional() private ngControl: NgControl) {}

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // Elimina caracteres que no son dígitos numéricos
    value = value.replace(/\D/g, '');

    // Elimina ceros iniciales
    value = value.replace(/^0+/, '');

    // Elimina espacios en blanco al inicio y al final
    value = value.trim();

    // Limita el valor a un máximo de 3 dígitos
    if (value.length > 3) {
      value = value.slice(0, 3);
    }

    // Actualiza el valor del control del formulario si ha cambiado
    if (value !== input.value) {
      this.ngControl.control?.setValue(value);
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent) {
    const clipboardData = event.clipboardData;
    const pastedText = clipboardData?.getData('text');
    if (pastedText) {
      let value = pastedText.replace(/\D/g, '');

      // Elimina ceros iniciales
      value = value.replace(/^0+/, '');

      // Elimina espacios en blanco al inicio y al final
      value = value.trim();

      // Limita el valor a un máximo de 3 dígitos
      if (value.length > 3) {
        value = value.slice(0, 3);
      }

      // Evita la entrada predeterminada y establece el valor del control manualmente
      event.preventDefault();
      this.ngControl.control?.setValue(value);
    }
  }
}
