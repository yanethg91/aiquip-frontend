import { Directive, HostListener, Optional } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appEquipmentFundamentalParameter]',
})
export class InputEquipmentFundamentalParameterDirective {
  private _timer: ReturnType<typeof setTimeout> | null = null; // Tipo seguro para el temporizador

  constructor(@Optional() private ngControl: NgControl) {}

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // Permitir solo dígitos numéricos y un punto decimal
    value = value.replace(/[^0-9.]/g, '');

    // Asegurarse de que haya como máximo un punto decimal
    const parts = value.split('.');
    if (parts.length > 2) {
      value = parts[0] + '.' + parts[1];
    }

    // Validar que el punto solo esté detrás de un dígito
    if (value.includes('.')) {
      const index = value.indexOf('.');
      if (index === 0 || !/^\d+$/.test(value[index - 1])) {
        value = value.replace('.', '');
      }
    }

    // Si el último carácter es un punto, establecer un temporizador para eliminarlo
    if (value.endsWith('.') && parts.length === 1) {
      if (this._timer) {
        clearTimeout(this._timer); // Limpiar cualquier temporizador anterior
      }
      this._timer = setTimeout(() => {
        if (input.value.endsWith('.')) {
          value = value.slice(0, -1); // Eliminar el punto
          input.value = value; // Actualizar el campo de entrada visualmente
          this.ngControl.control?.setValue(value); // Actualizar el control del formulario
        }
      }, 2000); // Esperar 2 segundos
    } else if (this._timer) {
      clearTimeout(this._timer); // Cancelar el temporizador si hay caracteres detrás
      this._timer = null; // Reiniciar el temporizador
    }

    // Si hay ceros al inicio y no es un número decimal, elimina los ceros
    if (!value.startsWith('.') && value.match(/^\d+$/)) {
      value = value.replace(/^0+(?=\d)/, '');
    }

    // Limitar el valor a un máximo de 10 caracteres después del punto decimal
    if (parts[1]?.length > 10) {
      parts[1] = parts[1].slice(0, 10);
      value = parts[0] + '.' + parts[1];
    }

    // Actualizar el valor del control del formulario
    if (value !== input.value) {
      this.ngControl.control?.setValue(value);
    }
  }

  @HostListener('blur', ['$event'])
  onBlur(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // Si el último carácter es un punto, eliminarlo
    if (value.endsWith('.')) {
      value = value.slice(0, -1); // Eliminar el punto
      input.value = value; // Actualizar el campo de entrada visualmente
      this.ngControl.control?.setValue(value); // Actualizar el control del formulario
    }
  }
}
