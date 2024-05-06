import {
  AbstractControl,
  AsyncValidatorFn,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { AllowedOperation } from '@shared/components/data-grid/component/enum/paginate-operator.enum';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';

export class AiValidators {
  static noInitialSpaceValidator = (
    control: AbstractControl,
  ): ValidationErrors | null => {
    return control.value && (control.value as string).trim().length === 0
      ? { noInitWhiteSpace: { value: control.value } }
      : null;
  };

  static isObjectValidator = (
    control: AbstractControl,
  ): ValidationErrors | null => {
    return control.value &&
      control.value != null &&
      (typeof control.value !== 'object' ||
        (typeof control.value == 'object' &&
          Object.keys(control.value as object).length == 0))
      ? { isObject: 'error' }
      : null;
  };

  static isAutoCompleteRequired = (
    control: AbstractControl,
  ): ValidationErrors | null => {
    if (control.value == null) {
      return { isObject: 'error' };
    } else {
      return null;
    }
  };

  static initialZeroNoFloat = (
    control: AbstractControl,
  ): ValidationErrors | null => {
    if (
      control.value === null ||
      control.value === undefined ||
      control.value.length < 0
    ) {
      return null;
    }

    /* eslint-disable *//* eslint-disable */console.log(...oo_oo(`1945863700_58_24_58_86_4`,...oo_oo(`1094893938_56_4_56_30_4`,control.value)));

    if (control.value.toString() === '0') {
      return null;
    }

    return control.value.toString() === '0.' ||
      (control.value[0] &&
        control.value[0].toString() === '0' &&
        control.value[1].toString() !== '.')
      ? { initialZeroNoFloat: true }
      : null;
  };

  static valueUnderZeroValidator = (
    control: AbstractControl,
  ): ValidationErrors | null => {
    return control.value && (control.value as number) < 0
      ? { valueUnderZero: { value: control.value } }
      : null;
  };

  static isNumberValidator = (
    control: AbstractControl,
  ): ValidationErrors | null => {
    return control.value && !isNaN(+control.value)
      ? { isNumberValidator: { value: control.value } }
      : null;
  };

  static isStringValidator = (
    control: AbstractControl,
  ): ValidationErrors | null => {
    return control.value && isNaN(+control.value)
      ? { isStringValidator: { value: control.value } }
      : null;
  };

  static fourDigitValidator = (
    control: AbstractControl,
  ): ValidationErrors | null => {
    const array: string[] = control.value.split('.') ?? '';
    return control.value && array.length > 1 && array[1].length > 4
      ? { fourDigitValidator: { value: control.value } }
      : null;
  };

  /** FORM GROUP LEVEL */

  static checkDatesDifference(
    initialDateFieldName: string,
    lastDateFieldName: string,
    message: string,
  ): ValidatorFn {
    return (form: AbstractControl): ValidationErrors | null => {
      if (
        !form.get(initialDateFieldName)?.value ||
        !form.get(lastDateFieldName)?.value
      ) {
        return null;
      }

      if (
        +form.get(initialDateFieldName)?.value >
        +form.get(lastDateFieldName)?.value
      ) {
        form.get(initialDateFieldName)?.setErrors({
          badDate: true,
        });
        form.get(lastDateFieldName)?.setErrors({
          badDate: true,
        });
        return {
          dateError: message,
        };
      }
      if (form.get(initialDateFieldName)?.hasError('badDate')) {
        delete form.get(initialDateFieldName)?.errors!['badDate'];
        form.get(initialDateFieldName)?.updateValueAndValidity();
      }

      if (form.get(lastDateFieldName)?.hasError('badDate')) {
        delete form.get(lastDateFieldName)?.errors!['badDate'];
        form.get(lastDateFieldName)?.updateValueAndValidity();
      }
      return null;
    };
  }

  /** ASYNC */


/*
static uniqFieldAsyncValidator(
    field: string,
    searchFn: (input: IPaginateDTO) => Observable<unknown>,
    dialogIdFn: () => string | undefined,
  ): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      if (!control.value) {
        return of(null);
      }
      const valueFinal = String(control.value).trim();
      const searchFields = [
        {
          field: field,
          values: [valueFinal],
          operation: 'EQUALS_IGNORE_CASE' as AllowedOperation,
        },
      ];
      const id = dialogIdFn();
       if (id)
         searchFields.push({
           field: 'id',
           values: [id],
           operation: 'DISTINCT' as AllowedOperation,
         });

      return searchFn({
        searchFields,
      }).pipe(
        map((data) => {
          return data ? { fieldExist: true } : null;
        }),
        catchError(() => of(null)),
      );
    };
  }
*/
  static uniqFieldAsyncValidator(
    field: string,
    searchFn: (input: IPaginateDTO) => Observable<unknown>,
    dialogIdFn: () => string | undefined,
  ): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {

      if (!control.value) {
        return of(null);
      }
    
      const valueFinal = String(control.value).trim();
      const searchFields = [
        {
          field: field,
          values: [valueFinal],
          operation: 'EQUALS_IGNORE_CASE' as AllowedOperation,
        },
      ];
      const id = dialogIdFn();
      if (control.value)
        searchFields.push({
          field: field,
          values: [control.value],
          operation: 'DISTINCT' as AllowedOperation,
        });
      return searchFn({
        searchFields,
      }).pipe(
        map((data) => {
          return data ? { fieldExist: true } : null;
        }),
        catchError(() => of(null)),
      );
    };
  }

  static uniqFieldNumberAsyncValidator(
    field: string,
    searchFn: (input: IPaginateDTO) => Observable<unknown>,
  ): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      const searchFields = [
        {
          field: field,
          values: [control.value],
          operation: 'EQUALS' as AllowedOperation,
        },
      ];
      return searchFn({
        searchFields,
      }).pipe(
        map((data) => {
          return data ? { fieldExist: true } : null;
        }),
        catchError(() => of(null)),
      );
    };
  }


  
}
