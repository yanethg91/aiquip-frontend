import { Observable } from 'rxjs';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { IModel126254 } from '@feature/components/exploitation/model-126254/interface/model-126254.interface';

export type FindOneResourceTypeModel126254 = (
  input: IPaginateDTO,
) => Observable<IModel126254 | undefined>;
