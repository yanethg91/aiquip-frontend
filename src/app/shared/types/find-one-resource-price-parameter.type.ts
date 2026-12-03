import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { Observable } from 'rxjs';
import { IPriceParameter } from '@feature/components/exploitation/tarifa-horaria/price-parameter/interface/price-parameter.interface';

export type FindOneResourceTypePriceParameter = (
  input: IPaginateDTO,
) => Observable<IPriceParameter | undefined>;