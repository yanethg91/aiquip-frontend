import { FormControl } from '@angular/forms';

export interface ICreateFormReportConfig {
  entityCode: FormControl<string>;
  reportName: FormControl<string>;
  reportType: FormControl<string>;
  isActive: FormControl<boolean>;
}
