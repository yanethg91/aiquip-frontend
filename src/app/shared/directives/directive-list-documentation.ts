import { InputNumberDirective } from '@shared/directives/input-number.directive';
import { InputOnlyIntegerNumberDirective } from '@shared/directives/input-only-integers.directive';
import { InputOnlyDecimalNumberDirective } from '@shared/directives/input-only-decimal.directive';
import { InputTwoDecimalDirective } from '@shared/directives/input-two-decimal.directive';
import { InputFourDecimalDirective } from '@shared/directives/input-four-decimal.directive';
import { InputNoInitialZeroDirective } from '@shared/directives/input-not-initial-zero.directive';
import { InputOnlyLettersWithSpaceDirective } from '@shared/directives/input-only-letters.directivev2';
import { InputOnlyLettersWithMidSpaceDirective } from '@shared/directives/input-only-letters-with-mid-space.directivev';
import { InputAcronymDirective } from '@shared/directives/input-acronym.directive';
import { InputNoEmojiDirective } from '@shared/directives/input-no-emoji.directive';
import { InputNoSpecialCharacterDirective } from '@shared/directives/input-no-special-character.directive';
import { InputSpecialCharactersLimitedDirective } from '@shared/directives/input-special-character-limited.directive';
import { InputEquipmentVINDirective } from '@shared/directives/input-equipment-vin.directive';
import { InputLifeIntegerNumberDirective } from '@shared/directives/input-life.directive';

export class DirectiveListDocumentation {
  static directives: { name: string; component: any; description: string }[] = [
    // Number directives
    {
      name: 'appInputNumber',
      component: InputNumberDirective,
      description: 'Permite solo números, opcionalmente punto decimal.',
    },
    {
      name: 'appOnlyIntegerNumber',
      component: InputOnlyIntegerNumberDirective,
      description:
        'Permite solo números enteros de hasta 10 dígitos, sin espacios al inicio ni al final.',
    },
    {
      //Fue creado específicamente para el VIN de equipos
      name: 'appEquipmentVIN',
      component: InputEquipmentVINDirective,
      description:
        'Permite solo números enteros de hasta 17 dígitos, sin espacios al inicio ni al final.',
    },
    {
      //Fue creado específicamente para la vida util de equipos
      name: 'appLifeIntegerNumber',
      component: InputLifeIntegerNumberDirective,
      description:
        'Permite solo números enteros, sin ceros iniciales, con un máximo de 3 dígitos.',
    },
    {
      //Fue creado específicamente para el numero de inventario de equipos
      name: 'appLifeIntegerNumber',
      component: InputLifeIntegerNumberDirective,
      description:
        'Permite solo números enteros, con un máximo de 10 caracteres.',
    },
    {
      name: 'appOnlyDecimalNumber',
      component: InputOnlyDecimalNumberDirective,
      description:
        'Permite solo números decimales con hasta 10 dígitos antes del punto, 2 después, sin espacios iniciales o finales, y elimina puntos finales tras 2 segundos sin escritura.',
    },
    {
      name: 'appTwoDecimal',
      component: InputTwoDecimalDirective,
      description: 'Limita a dos decimales en un campo de texto.',
    },
    {
      name: 'appFourDecimal',
      component: InputFourDecimalDirective,
      description: 'Limita a cuatro decimales en un campo de texto.',
    },
    {
      name: 'appInputNoInitialZero',
      component: InputNoInitialZeroDirective,
      description: 'Elimina el valor si empieza con cero.',
    },

    // Text field directives
    {
      name: 'appInputOnlyLettersWithSpace',
      component: InputOnlyLettersWithSpaceDirective,
      description: 'Permite solo letras y espacios.',
    },
    {
      name: 'appInputOnlyLettersWithMidSpace',
      component: InputOnlyLettersWithMidSpaceDirective,
      description:
        'Permite solo letras y un espacio entre palabras, sin espacios iniciales o finales, eliminando espacios finales después de 2 segundos sin más caracteres.',
    },
    {
      name: 'appInputAcronym',
      component: InputAcronymDirective,
      description:
        'Convierte el valor a mayúsculas y filtra caracteres no letra.',
    },
    {
      name: 'appInputNoEmoji',
      component: InputNoEmojiDirective,
      description: 'Elimina emojis de un campo de texto.',
    },
    {
      name: 'appInputNoSpecialCharacters',
      component: InputNoSpecialCharacterDirective,
      description:
        'Elimina caracteres especiales, solo permite letras y números.',
    },

    {
      name: 'appInputSpecialCharactersLimited',
      component: InputSpecialCharactersLimitedDirective,
      description: 'Permite letras, números y ciertos caracteres especiales.',
    },
  ];
}
