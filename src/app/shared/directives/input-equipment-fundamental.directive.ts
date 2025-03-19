import { Directive, HostListener, Optional } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appEquipmentFundamentalParameter]',
})
export class InputEquipmentFundamentalParameterDirective {
  constructor(@Optional() private ngControl: NgControl) {}

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // Permitir solo dígitos numéricos
    value = value.replace(/[^0-9]/g, '');

    // Si hay ceros al inicio y hay más dígitos, elimina los ceros
    value = value.replace(/^0+(?=\d)/, '');

    // Limitar el valor a un máximo de 10 caracteres
    if (value.length > 10) {
      value = value.slice(0, 10);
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
      let value = pastedText.replace(/[^0-9]/g, '');

      // Si hay ceros al inicio y hay más dígitos, elimina los ceros
      value = value.replace(/^0+(?=\d)/, '');

      // Limitar el valor a un máximo de 10 caracteres
      if (value.length > 10) {
        value = value.slice(0, 10);
      }

      // Prevenir la entrada predeterminada y establecer el valor manualmente
      event.preventDefault();
      this.ngControl.control?.setValue(value);
    }
  }
}
