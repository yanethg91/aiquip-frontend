import { FormControl } from '@angular/forms';

export interface ICreateFormInvDecommissioningDocument {
  entityCode: FormControl<string>;
  sigla: FormControl<string>;
  documentType: FormControl<string>;
  content: FormControl<string | null>;
  documentDate: FormControl<Date>;
  filePath: FormControl<string | null>;
}
