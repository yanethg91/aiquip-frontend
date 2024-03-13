import { FormControl, Validators } from '@angular/forms';
import { InventaryEquipmentService } from '@feature/components/inventary-equipment/inventary-equipment.service';
import {
  createDialogIdFn,
  createFindOneResourceFnActSit,
} from '@shared/functions';
import { AiValidators } from '@shared/validators/ai-validators.class';

export class ETuitionControl extends FormControl {
  constructor() {
    super(null, {
      validators: [
        Validators.maxLength(7),
        AiValidators.noInitialSpaceValidator,
      ],
      asyncValidators: [
        AiValidators.uniqFieldAsyncValidator(
          'tuition',
          createFindOneResourceFnActSit(InventaryEquipmentService),
          createDialogIdFn(),
        ),
      ],
      updateOn: 'blur',
    });
  }
}
