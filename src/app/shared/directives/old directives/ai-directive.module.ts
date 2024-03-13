import { NgModule } from '@angular/core';
import { InputOnlyLettersWithSpaceDirective } from './input-only-letters-with-space.directive';
import { InputOnlyLettersDirective } from './input-only-letters.directive';

const directives = [
  InputOnlyLettersDirective,
  InputOnlyLettersWithSpaceDirective,
];

@NgModule({
  declarations: directives,
  exports: directives,
})
export class AiDirectiveModule {}
