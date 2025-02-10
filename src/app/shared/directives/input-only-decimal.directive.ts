import { Directive, HostListener, Optional } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appOnlyDecimalNumber]',
})
export class InputOnlyDecimalNumberDirective {
  timeoutId: number | undefined;
  lastValue = '';

  constructor(@Optional() private ngControl: NgControl) {}

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // Elimina caracteres que no sean dígitos numéricos o puntos
    value = value.replace(/[^0-9.]/g, '');

    // Elimina espacios en blanco al inicio y al final
    value = value.trim();

    // No permite que el número empiece con un punto
    if (value.startsWith('.')) {
      value = '';
    }

    // Permite solo un punto decimal y limita a 2 dígitos después del punto
    const parts = value.split('.');
    if (parts.length > 2) {
      value = parts[0] + '.' + parts.slice(1).join('');
    }

    // Limita el valor a un máximo de 10 dígitos antes del punto decimal y 2 dígitos después del punto
    const [integerPart, decimalPart] = value.split('.');
    if (integerPart && integerPart.length > 10) {
      value = integerPart.slice(0, 10) + (decimalPart ? '.' + decimalPart : '');
    }
    if (decimalPart && decimalPart.length > 2) {
      value = integerPart + '.' + decimalPart.slice(0, 2);
    }

    // Actualiza el valor del control del formulario si ha cambiado
    if (value !== input.value) {
      this.ngControl.control?.setValue(value);
    }

    // Guarda el valor actual para comparar después
    this.lastValue = value;

    // Si el último carácter es un punto y no hay dígitos después, configura un temporizador para eliminarlo después de 2 segundos
    if (value.endsWith('.') && (!decimalPart || decimalPart.length === 0)) {
      if (this.timeoutId !== undefined) {
        clearTimeout(this.timeoutId); // Cancela cualquier temporizador previo
      }
      this.timeoutId = window.setTimeout(() => {
        // Solo elimina el punto final si el valor no ha cambiado en 2 segundos
        if (value === this.lastValue) {
          const trimmedValue = value.slice(0, -1); // Elimina el punto final
          if (trimmedValue !== this.ngControl.control?.value) {
            this.ngControl.control?.setValue(trimmedValue);
          }
        }
      }, 2000); // Espera de 2 segundos
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent) {
    const clipboardData = event.clipboardData;
    const pastedText = clipboardData?.getData('text');
    if (pastedText) {
      let value = pastedText.replace(/[^0-9.]/g, '');

      // Elimina espacios en blanco al inicio y al final
      value = value.trim();

      // No permite que el número empiece con un punto
      if (value.startsWith('.')) {
        value = '';
      }

      // Permite solo un punto decimal y limita a 2 dígitos después del punto
      const parts = value.split('.');
      if (parts.length > 2) {
        value = parts[0] + '.' + parts.slice(1).join('');
      }

      const [integerPart, decimalPart] = value.split('.');
      if (integerPart && integerPart.length > 10) {
        value =
          integerPart.slice(0, 10) + (decimalPart ? '.' + decimalPart : '');
      }
      if (decimalPart && decimalPart.length > 2) {
        value = integerPart + '.' + decimalPart.slice(0, 2);
      }

      // Evita la entrada predeterminada y establece el valor del control manualmente
      event.preventDefault();
      this.ngControl.control?.setValue(value);
    }
  }

  @HostListener('blur', ['$event'])
  handleBlur(event: Event) {
    const eventTarget = event.target as HTMLInputElement;
    let value = eventTarget.value.trim(); // Elimina espacios en blanco al inicio y al final al perder el enfoque

    // Elimina el punto final si no hay dígitos después de él
    if (value.endsWith('.') && value.split('.')[1] === '') {
      value = value.slice(0, -1);
    }

    if (value !== eventTarget.value) {
      this.ngControl.control?.setValue(value);
    }
  }
}
