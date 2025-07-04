import { FormControl } from '@angular/forms';

export interface ICreateFormApprovalOfTechnicalDowngrade {
  reviewedBy: FormControl<string | null>;
  backedBy: FormControl<string | null>;
  approvedBy: FormControl<string | null>;
}
