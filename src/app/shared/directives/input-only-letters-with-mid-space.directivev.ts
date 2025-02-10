import { Directive, HostListener, Optional } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appInputOnlyLettersWithMidSpace]',
})
export class InputOnlyLettersWithMidSpaceDirective {
  timeoutId: number | undefined;
  lastValue = '';

  constructor(@Optional() private ngControl: NgControl) {}

  @HostListener('input', ['$event'])
  handleInput(event: Event) {
    const eventTarget = event.target as HTMLInputElement;
    let newValue = eventTarget.value.replace(/[^a-zA-ZñÑáéíóúÁÉÍÓÚ\s]/g, ''); // Elimina caracteres no permitidos

    // Reemplaza múltiples espacios con un solo espacio
    newValue = newValue.replace(/\s+/g, ' ');

    // Elimina espacios al inicio
    newValue = newValue.replace(/^\s+/, '');

    // Actualiza el valor del control del formulario
    if (newValue !== eventTarget.value) {
      this.ngControl.control?.setValue(newValue);
    }

    // Guarda el valor actual para comparar después
    this.lastValue = newValue;

    // Si el último carácter es un espacio, configura un temporizador para eliminarlo después de 2 segundos
    if (newValue.endsWith(' ')) {
      if (this.timeoutId !== undefined) {
        clearTimeout(this.timeoutId); // Cancela cualquier temporizador previo
      }
      this.timeoutId = window.setTimeout(() => {
        // Solo elimina el espacio final si el valor no ha cambiado en 2 segundos
        if (newValue === this.lastValue) {
          const trimmedValue = newValue.trimEnd(); // Elimina el espacio final
          if (trimmedValue !== this.ngControl.control?.value) {
            this.ngControl.control?.setValue(trimmedValue);
          }
        }
      }, 2000); // Espera de 2 segundos
    }
  }

  @HostListener('blur', ['$event'])
  handleBlur(event: Event) {
    const eventTarget = event.target as HTMLInputElement;
    const newValue = eventTarget.value.trim(); // Elimina espacios en blanco al inicio y al final al perder el enfoque
    if (newValue !== eventTarget.value) {
      this.ngControl.control?.setValue(newValue);
    }
  }
}
