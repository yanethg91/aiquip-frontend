import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { Observable } from 'rxjs';
import { IFuelType } from '@feature/components/exploitation/type-fuel/interface/type-fuel.interface';

export type FindOneResourceTypeFuelType = (
  input: IPaginateDTO,
) => Observable<IFuelType | undefined>;
