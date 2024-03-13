import { FormControl, Validators } from '@angular/forms';
import { InventaryEquipmentService } from '@feature/components/inventary-equipment/inventary-equipment.service';
import { createFindOneResourceFnActSit } from '@shared/functions';
import { AiValidators } from '@shared/validators/ai-validators.class';

export class ESNumberControl extends FormControl {
  constructor() {
    super(null, {
      validators: [
        Validators.required,
        Validators.maxLength(15),
        AiValidators.noInitialSpaceValidator,
      ],
      asyncValidators: [
        AiValidators.uniqFieldNumberAsyncValidator(
          'serial_number',
          createFindOneResourceFnActSit(InventaryEquipmentService),
        ),
      ],
    });
  }
}
