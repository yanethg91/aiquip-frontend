import { AllowedOperation } from '../enum/mat-paginator.enum';

export interface ISearchFilter {
  field: string;
  operation: AllowedOperation;
  values: string[] | number[] | Date[] | string | boolean | number;
}
