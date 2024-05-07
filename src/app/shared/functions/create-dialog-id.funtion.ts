import { inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';

export const createDialogIdFn = () => {
  const data: CreateDialogData = inject<CreateDialogData>(MAT_DIALOG_DATA);
  if (data.createType === CrudDialogTypeEnum.CREATE) {
    return () => data.id;
  }
  return () => data.obj.id;
};
