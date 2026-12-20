import { FormControl } from '@angular/forms';

export interface ICreateFormInvDecommissioningRequest {
  entityCode: FormControl<string>;
  sigla: FormControl<string>;
  cause: FormControl<string>;
  components: FormControl<string | null>;
  attachments: FormControl<string | null>;
  status: FormControl<string>;
  requestDate: FormControl<Date>;
  approverName: FormControl<string | null>;
  approvalDate: FormControl<Date | null>;
}
