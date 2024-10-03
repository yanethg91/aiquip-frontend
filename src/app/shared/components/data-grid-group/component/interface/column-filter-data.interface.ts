import { AllowedOperation } from '../enum/mat-paginator.enum';

export interface IColumnFilterData {
  filterData: string;
  filterDataBetween: string;
  optionFilterData: AllowedOperation;
  typeData: string;
}
