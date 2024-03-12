import { NgModule } from '@angular/core';
import { InputAcronymDirective } from './input-acronym.directive';
import { InputNoEmojiDirective } from './input-no-emoji.directive';
import { InputNoSpecialCharacterDirective } from './input-no-special-character.directive';
import { InputNumberDirective } from './input-number.directive';
import { InputOnlyLettersWithSpaceDirective } from './input-only-letters.directivev2';

const directives = [
  InputNumberDirective,
  InputAcronymDirective,
  InputOnlyLettersWithSpaceDirective,
  InputNoEmojiDirective,
  InputNoSpecialCharacterDirective,
];

@NgModule({
  declarations: directives,
  exports: directives,
})
export class AiDirectiveModule {}
