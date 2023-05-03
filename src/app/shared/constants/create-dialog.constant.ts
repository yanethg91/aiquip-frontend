import { CreateDialogType } from '@shared/enums/create-dialog-type.enum';
import { addLabel, editLabel } from './labels.constant';

export const getLabelCreateDialog = (type: CreateDialogType): string =>
  type === CreateDialogType.CREATE ? addLabel : editLabel;
