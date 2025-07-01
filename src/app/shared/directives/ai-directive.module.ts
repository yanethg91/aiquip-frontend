import { NgModule } from '@angular/core';
import { InputAcronymDirective } from './input-acronym.directive';
import { InputFourDecimalDirective } from './input-four-decimal.directive';
import { InputNoEmojiDirective } from './input-no-emoji.directive';
import { InputNoSpecialCharacterDirective } from './input-no-special-character.directive';
import { InputNoInitialZeroDirective } from './input-not-initial-zero.directive';
import { InputNumberDirective } from './input-number.directive';
import { InputOnlyLettersWithSpaceDirective } from './input-only-letters.directivev2';
import { InputSpecialCharactersLimitedDirective } from '@shared/directives/input-special-character-limited.directive';
import { InputOnlyLettersWithMidSpaceDirective } from '@shared/directives/input-only-letters-with-mid-space.directivev';
import { InputTrimSpacesAllCharsDirective } from '@shared/directives/input-trim-spaces-all-chars.directive';
import { InputOnlyIntegerNumberDirective } from '@shared/directives/input-only-integers.directive';
import { InputOnlyDecimalNumberDirective } from '@shared/directives/input-only-decimal.directive';
import { InputEquipmentVINDirective } from '@shared/directives/input-equipment-vin.directive';
import { InputLifeIntegerNumberDirective } from '@shared/directives/input-life.directive';
import { InventoryNumberDirective } from '@shared/directives/input-inventary-number.directive';
import { InputEquipmentTuitionDirective } from '@shared/directives/input-equipment-tuition.directive';
import { InputEquipmentSnumberDirective } from '@shared/directives/input-equipment-snumber.directive';
import { InputEquipmentFundamentalParameterDirective } from '@shared/directives/input-equipment-fundamental.directive';
import { InputEquipmentYearsDirective } from '@shared/directives/input-equipment-years.directive';
import { InputEquipmentEngineBrandModelDirective } from '@shared/directives/input-equipment-engine-brandmodel.directive';
import { InputEquipmentEnginePowerDirective } from '@shared/directives/input-equipment-engine-power.directive';
import { InputEquipmentWheelMeasureDirective } from '@shared/directives/input-equipment-wheel-measure.directive';
import { InputTireSizeInputDirective } from './input-equipment-tire-measure.directive';
import { InputNumberOnlyDirective } from './input-number-only.directive';

const directives = [
  InputNumberDirective,
  InputAcronymDirective,
  InputOnlyLettersWithSpaceDirective,
  InputNoEmojiDirective,
  InputNoSpecialCharacterDirective,
  InputNoInitialZeroDirective,
  InputFourDecimalDirective,
  InputSpecialCharactersLimitedDirective,
  InputOnlyLettersWithMidSpaceDirective,
  InputTrimSpacesAllCharsDirective,
  InputOnlyIntegerNumberDirective,
  InputOnlyDecimalNumberDirective,
  InputEquipmentVINDirective,
  InputLifeIntegerNumberDirective,
  InventoryNumberDirective,
  InputEquipmentTuitionDirective,
  InputEquipmentSnumberDirective,
  InputEquipmentFundamentalParameterDirective,
  InputEquipmentYearsDirective,
  InputEquipmentEngineBrandModelDirective,
  InputEquipmentEnginePowerDirective,
  InputEquipmentWheelMeasureDirective,
  InputTireSizeInputDirective,
  InputNumberOnlyDirective,
];

@NgModule({
  declarations: directives,
  exports: directives,
})
export class AiDirectiveModule {}
