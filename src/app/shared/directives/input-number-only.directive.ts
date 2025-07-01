import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appInputNumberOnly]',
})
export class InputNumberOnlyDirective {
  allowedKeys = [
    'Backspace',
    'Tab',
    'ArrowLeft',
    'ArrowRight',
    'Delete',
    'Home',
    'End',
  ];

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    const input = event.target as HTMLInputElement;

    const isControlKey = this.allowedKeys.includes(event.key);
    const isDigit = /^[0-9]$/.test(event.key);
    const isMaxLength = input.value.length >= 100 && !this.isSelection(input);

    if ((!isDigit && !isControlKey) || isMaxLength) {
      event.preventDefault();
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent): void {
    const pastedText = event.clipboardData?.getData('text') ?? '';
    const input = event.target as HTMLInputElement;
    const currentValue = input.value;
    const totalLength =
      currentValue.length - this.selectionLength(input) + pastedText.length;

    if (!/^[0-9]*$/.test(pastedText) || totalLength > 100) {
      event.preventDefault();
    }
  }

  private isSelection(input: HTMLInputElement): boolean {
    return input.selectionStart !== input.selectionEnd;
  }

  private selectionLength(input: HTMLInputElement): number {
    return Math.abs((input.selectionEnd ?? 0) - (input.selectionStart ?? 0));
  }
}
