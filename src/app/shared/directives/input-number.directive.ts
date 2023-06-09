import { Directive, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appInputNumber]',
})
export class InputNumberDirective {
  @Input() floatNumber = false;
  externalKeys = [
    'Backspace',
    'Tab',
    'ArrowDown',
    'ArrowUp',
    'ArrowLeft',
    'ArrowRight',
    'Delete',
  ];

  cantOfPoint = 0;
  keyLock = 0;

  private _ultimateKey = '';

  @HostListener('keydown', ['$event'])
  keyDownShiftN(event: KeyboardEvent): void {
    const value = (event.target as HTMLInputElement).value;
    if (
      !this.isExternalKey(event.key) &&
      // (event.key === ' ' || isNaN(+event.key)) &&
      // this.isPointInvalid(event.key, value)
      !((event.ctrlKey || event.metaKey) && event.keyCode == 67) &&
      !((event.ctrlKey || event.metaKey) && event.keyCode == 86) &&
      !((event.ctrlKey || event.metaKey) && event.keyCode == 88) &&
      event.key?.length === 1 &&
      /\D/.test(event.key)
    ) {
      event.preventDefault();
    } else {
      this._ultimateKey = event.key;
    }
  }

  // preventInputs(e: any, field: string) {
  //   if (
  //     !((e.ctrlKey || e.metaKey) && e.keyCode == 67) &&
  //     !((e.ctrlKey || e.metaKey) && e.keyCode == 86) &&
  //     !((e.ctrlKey || e.metaKey) && e.keyCode == 88) &&
  //     (e.key?.length === 1 && /\D/.test(e.key))
  //   )
  //     e.preventDefault()
  // }

  isExternalKey(key: string): boolean {
    return this.externalKeys.some((exKey) => exKey === key);
  }

  isPointInvalid(key: string, value: string): boolean {
    if (key === '.' && this.floatNumber && this._ultimateKey !== '.') {
      return value.includes('.');
    }
    return true;
  }
}
