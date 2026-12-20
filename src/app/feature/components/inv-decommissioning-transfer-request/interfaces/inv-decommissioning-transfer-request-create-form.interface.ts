import { FormControl } from '@angular/forms';

export interface ICreateFormInvDecommissioningTransferRequest {
  entityCode: FormControl<string>;
  sigla: FormControl<string>;
  transferVariant: FormControl<string>;
  reason: FormControl<string | null>;
  status: FormControl<string>;
  requestDate: FormControl<Date>;
  approverName: FormControl<string | null>;
  approvalDate: FormControl<Date | null>;
}
