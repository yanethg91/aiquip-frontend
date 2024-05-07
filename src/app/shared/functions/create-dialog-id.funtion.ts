import { inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';

export const createDialogIdFn = () => {
  const data: CreateDialogData = inject<CreateDialogData>(MAT_DIALOG_DATA);

  console.log(data);

  if (data.createType === CrudDialogTypeEnum.CREATE) {
    return () => data.id;
  } else return () => data.obj.id;
};
