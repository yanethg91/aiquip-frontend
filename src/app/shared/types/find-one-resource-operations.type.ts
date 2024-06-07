import { Observable } from 'rxjs';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { IOps } from '@feature/components/exploitation/ops/interface/ops.interface';

export type FindOneResourceOperationsTypes = (
  input: IPaginateDTO,
) => Observable<IOps | undefined>;
