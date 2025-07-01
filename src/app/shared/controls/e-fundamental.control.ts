import { FormControl, Validators } from '@angular/forms';
import { InventaryEquipmentService } from '@feature/components/inventary-equipment/inventary-equipment.service';
import { createFindOneResourceFnActSit } from '@shared/functions';
import { AiValidators } from '@shared/validators/ai-validators.class';

export class EFundamentalControl extends FormControl {
  constructor() {
    super(undefined, {
      validators: [
        Validators.required,
        Validators.maxLength(10),
        AiValidators.initialZeroNoFloat,
      ],
      // asyncValidators: [
      //   AiValidators.uniqFieldNumberAsyncValidator(
      //     'fundamental_parameter',
      //     createFindOneResourceFnActSit(InventaryEquipmentService),
      //   ),
      // ],
    });
  }
}
