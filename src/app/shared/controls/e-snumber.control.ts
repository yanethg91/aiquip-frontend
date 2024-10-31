import { FormControl, Validators } from '@angular/forms';
import { InventaryEquipmentService } from '@feature/components/inventary-equipment/inventary-equipment.service';
import {
  createDialogIdFn,
  createFindOneResourceFnActSit,
} from '@shared/functions';
import { AiValidators } from '@shared/validators/ai-validators.class';

export class ESNumberControl extends FormControl {
  constructor() {
    super(undefined, {
      validators: [Validators.maxLength(15)],
      asyncValidators: [
        AiValidators.uniqFieldNumberAsyncValidator(
          'serial_number',
          createFindOneResourceFnActSit(InventaryEquipmentService),
        ),
      ],
      updateOn: 'blur',
    });
  }
}
