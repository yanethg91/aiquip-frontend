import { CreateDialogType } from '@shared/enums/create-dialog-type.enum';

export interface ICreateDialogData<T> {
  data: T;
  createType: CreateDialogType;
}
