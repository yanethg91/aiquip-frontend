import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { Observable } from 'rxjs';
import { ITaxType } from '@feature/components/exploitation/tarifa-horaria/tax-type/interface/tax-type.interface';

export type FindOneResourceTypeTaxType = (
  input: IPaginateDTO,
) => Observable<ITaxType | undefined>;