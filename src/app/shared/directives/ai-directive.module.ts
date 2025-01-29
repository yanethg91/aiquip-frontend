import { NgModule } from '@angular/core';
import { InputAcronymDirective } from './input-acronym.directive';
import { InputFourDecimalDirective } from './input-four-decimal.directive';
import { InputNoEmojiDirective } from './input-no-emoji.directive';
import { InputNoSpecialCharacterDirective } from './input-no-special-character.directive';
import { InputNoInitialZeroDirective } from './input-not-initial-zero.directive';
import { InputNumberDirective } from './input-number.directive';
import { InputOnlyLettersWithSpaceDirective } from './input-only-letters.directivev2';
import { InputSpecialCharactersLimitedDirective } from '@shared/directives/input-special-character-limited.directive';

const directives = [
  InputNumberDirective,
  InputAcronymDirective,
  InputOnlyLettersWithSpaceDirective,
  InputNoEmojiDirective,
  InputNoSpecialCharacterDirective,
  InputNoInitialZeroDirective,
  InputFourDecimalDirective,
  InputSpecialCharactersLimitedDirective,
];

@NgModule({
  declarations: directives,
  exports: directives,
})
export class AiDirectiveModule {}
