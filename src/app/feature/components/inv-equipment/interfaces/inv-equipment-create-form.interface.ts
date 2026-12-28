import { FormControl } from '@angular/forms';

export interface ICreateFormInvEquipment {
  entityCode: FormControl<string>;
  sigla: FormControl<string>;
  inventoryNumber: FormControl<string>;
  uaNumber: FormControl<string | null>;
  serialNumber: FormControl<string | null>;
  motorSerial: FormControl<string | null>;
  chassisNumber: FormControl<string | null>;
  gpsNumber: FormControl<string | null>;
}
