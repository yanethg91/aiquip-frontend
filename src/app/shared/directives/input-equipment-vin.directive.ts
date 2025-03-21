import { Directive, HostListener, Optional } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appEquipmentVIN]',
})
export class InputEquipmentVINDirective {
  constructor(@Optional() private ngControl: NgControl) {}

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // Elimina caracteres que no sean alfanuméricos
    value = value.replace(/[^a-zA-Z0-9]/g, '');

    // Limita el valor a un máximo de 17 caracteres
    if (value.length > 17) {
      value = value.slice(0, 17);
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
      let value = pastedText.replace(/[^a-zA-Z0-9]/g, '');

      // Limita el valor a un máximo de 17 caracteres
      if (value.length > 17) {
        value = value.slice(0, 17);
      }

      // Evita la entrada predeterminada y establece el valor del control manualmente
      event.preventDefault();
      this.ngControl.control?.setValue(value);
    }
  }
}
