import { FormControl } from '@angular/forms';

export interface ICreateFormDigitalExpediente {
  entityCode: FormControl<string>;
  year: FormControl<string>;
  documentType: FormControl<string>;
  documentNumber: FormControl<string>;
  filePath: FormControl<string | null>;
}
