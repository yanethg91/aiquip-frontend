import { Directive, HostListener, Optional } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appTireSizeInput]',
})
export class InputTireSizeInputDirective {
  private _tireSizeRegex = /^\d{1,3}(\.\d{1,2})?x\d{1,3}(\.\d{1,2})?$/;

  constructor(@Optional() private ngControl: NgControl) {}

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // **Filtrar caracteres no permitidos**, permitiendo solo números, 'x' y '.'
    value = value.replace(/[^0-9.x]/g, '');

    // **Evitar que el punto decimal esté al inicio**
    value = value.replace(/^\.|x\./g, '');

    // **Eliminar el punto decimal si "x" viene después**
    value = value.replace(/\.x/g, 'x');

    // **Asegurar que solo haya una "x" correctamente ubicada**
    const xCount = (value.match(/x/g) || []).length;
    if (xCount > 1) {
      value = value.replace(/x/g, (match, index) =>
        index === value.indexOf('x') ? match : '',
      );
    }

    // **Evitar que "x" esté al inicio**
    value = value.replace(/^x+/, '');

    // **Evitar múltiples puntos decimales en cada número**
    const parts = value.split('x');
    parts.forEach((part, index) => {
      parts[index] = part.replace(/(\.\d*)\./g, '$1'); // Permitir solo un punto decimal por número
    });

    value = parts.join('x');

    // **Validar el formato correcto**
    if (!this._tireSizeRegex.test(value) && !value.endsWith('x')) {
      value = value.replace(/x$/, ''); // Remueve "x" si está al final sin segunda parte
    }

    // **Actualizar el valor en el formulario**
    if (value !== input.value) {
      this.ngControl.control?.setValue(value);
    }
  }

  @HostListener('blur', ['$event'])
  onBlur(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // **Eliminar caracteres incorrectos al final**
    value = value.replace(/[x.]$/, '');

    if (value !== input.value) {
      this.ngControl.control?.setValue(value);
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent) {
    const clipboardData = event.clipboardData;
    const pastedText = clipboardData?.getData('text');

    if (pastedText) {
      let value = pastedText.replace(/[^0-9.x]/g, ''); // **Permitir solo números, "x" y "."

      // **Evitar que el punto decimal esté al inicio**
      value = value.replace(/^\.|x\./g, '');

      // **Eliminar el punto decimal si "x" viene después**
      value = value.replace(/\.x/g, 'x');

      // **Asegurar que haya solo una "x" correctamente ubicada**
      const xCount = (value.match(/x/g) || []).length;
      if (xCount > 1) {
        value = value.replace(/x/g, (match, index) =>
          index === value.indexOf('x') ? match : '',
        );
      }

      value = value.replace(/^x+/, ''); // **Evitar "x" al inicio**
      value = value.replace(/(\.\d*)\./g, '$1'); // **Evitar múltiples puntos en una misma parte**

      event.preventDefault();
      this.ngControl.control?.setValue(value);
    }
  }
}
