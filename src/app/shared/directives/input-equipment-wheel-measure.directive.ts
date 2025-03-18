import { Directive, HostListener, Optional } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appEquipmentWheelMeasureInput]',
})
export class InputEquipmentWheelMeasureDirective {
  constructor(@Optional() private ngControl: NgControl) {}

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // Permitir solo números, letras y una "X"
    value = value.replace(/[^0-9a-zA-ZX]/g, '');

    // Asegurar que solo exista una "X" y que esté correctamente posicionada
    const parts = value.split('X');
    if (parts.length > 2) {
      value = `${parts[0]}X${parts[1]}`; // Mantener solo la primera "X"
    }

    // Reconstruir el valor asegurando la estructura correcta
    const firstPart = parts[0] || ''; // Parte numérica antes de "X"
    const secondPart = parts[1] || ''; // Parte con letras después de "X"
    value = secondPart ? `${firstPart}X${secondPart}` : firstPart;

    // Limitar a un máximo de 20 caracteres
    if (value.length > 20) {
      value = value.slice(0, 20);
    }

    // Actualizar el valor en el control del formulario si ha cambiado
    if (value !== input.value) {
      this.ngControl.control?.setValue(value);
    }
  }
}
