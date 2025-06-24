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
import { InputEquipmentTuitionDirective } from '@shared/directives/input-equipment-tuition.directive';
import { InputEquipmentSnumberDirective } from '@shared/directives/input-equipment-snumber.directive';
import { InputEquipmentFundamentalParameterDirective } from '@shared/directives/input-equipment-fundamental.directive';
import { InputEquipmentYearsDirective } from '@shared/directives/input-equipment-years.directive';
import { InputEquipmentEngineBrandModelDirective } from '@shared/directives/input-equipment-engine-brandmodel.directive';
import { InputEquipmentEnginePowerDirective } from '@shared/directives/input-equipment-engine-power.directive';
import { InputTireSizeInputDirective } from './input-equipment-tire-measure.directive';
import { InputNumberOnlyDirective } from './input-number-only.directive';

export class DirectiveListDocumentation {
  static directives: { name: string; component: any; description: string }[] = [
    // Number directives
    {
      name: 'appInputNumber',
      component: InputNumberDirective,
      description: 'Permite solo números, opcionalmente punto decimal.',
    },
    {
      name: 'appInputNumberOnly',
      component: InputNumberOnlyDirective,
      description:
        'Permite únicamente números enteros, sin punto decimal, con un máximo de 100 caracteres.',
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
        'Permite solo caracteres alfanuméricos de hasta 17 dígitos, eliminando espacios y caracteres no válidos.',
    },
    {
      //Fue creado específicamente para la vida util de equipos
      name: 'appLifeIntegerNumber',
      component: InputLifeIntegerNumberDirective,
      description:
        'Permite solo números enteros, sin ceros iniciales, con un máximo de 3 dígitos.',
    },
    {
      //Fue creado específicamente para el número de inventario de equipos
      name: 'appLifeIntegerNumber',
      component: InputLifeIntegerNumberDirective,
      description:
        'Permite solo números enteros, con un máximo de 10 caracteres.',
    },

    {
      //Fue creado específicamente para la matrícula de equipos
      name: 'appEquipmentTuition',
      component: InputEquipmentTuitionDirective,
      description:
        'Permite solo caracteres alfanuméricos de hasta 7 dígitos, sin espacios al inicio ni al final.',
    },

    {
      //Fue creado específicamente para el número de series de equipos
      name: 'appEquipmentSNumber',
      component: InputEquipmentSnumberDirective,
      description:
        'Permite solo caracteres alfanuméricos de hasta 15 dígitos, sin espacios al inicio ni al final.',
    },

    {
      // Fue creado específicamente para el parámetro fundamental de equipos
      name: 'appEquipmentFundamentalParameter',
      component: InputEquipmentFundamentalParameterDirective,
      description:
        'Permite números decimales de hasta 10 dígitos, asegurando solo un punto decimal detrás de un dígito. Elimina ceros innecesarios al inicio. Si el último carácter es un punto, se elimina automáticamente después de 2 segundos si no hay caracteres detrás, o al salir del campo de texto.',
    },

    {
      //Fue creado específicamente para el año de fabricación y el de puesta en marcha de equipos
      name: 'appEquipmentYears',
      component: InputEquipmentYearsDirective,
      description:
        'Permite solo números enteros de hasta 4 dígitos, eliminando ceros a la izquierda excepto si no hay más dígitos.',
    },
    //Fue creado específicamente para la marca-modelo del motor de equipos
    {
      name: 'appEquipmentEngineBrandModelInput',
      component: InputEquipmentEngineBrandModelDirective,
      description:
        'Permite solo letras y números, separados por espacio, slash (/), punto (.), guión (-) o guión bajo (_), con un máximo de 50 caracteres.',
    },
    //Fue creado específicamente para la potencia del motor de equipos
    {
      name: 'appEquipmentEnginePowerInput',
      component: InputEquipmentEnginePowerDirective,
      description:
        'Permite solo números enteros o decimales de hasta 4 caracteres, eliminando ceros a la izquierda si hay más dígitos detrás y eliminando el punto si no tiene dígitos después.',
    },
    {
      // Fue creada específicamente para la medida de los neumáticos de los equipos
      name: 'appTireSizeInput',
      component: InputTireSizeInputDirective,
      description:
        'Permite solo una "x" correctamente posicionada entre dos partes numéricas. Admite valores enteros o decimales con hasta 3 dígitos en la primera parte y hasta 3 dígitos en la segunda, asegurando que los puntos decimales estén correctamente ubicados y eliminando caracteres inválidos.',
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
