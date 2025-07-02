import { FormControl } from '@angular/forms';

export interface ICreateFormApprovalOfTransfer {
  deliverAttendantName: FormControl<string | null>;
  receiveAttendantName: FormControl<string | null>;
  backedBy: FormControl<string | null>;
}
