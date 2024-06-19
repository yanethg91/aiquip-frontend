import { Observable } from 'rxjs';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { IStateLowComponents } from '@feature/components/state-low-components/interfaces/state-low-components.interface';

export type FindOneResourceTypeStateLowComponent = (
  input: IPaginateDTO,
) => Observable<IStateLowComponents | undefined>;
