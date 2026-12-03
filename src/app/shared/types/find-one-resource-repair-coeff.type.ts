import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { Observable } from 'rxjs';
import { IRepairCoeff } from '@feature/components/exploitation/tarifa-horaria/repair-coeff/interface/repair-coeff.interface';

export type FindOneResourceTypeRepairCoeff = (
  input: IPaginateDTO,
) => Observable<IRepairCoeff | undefined>;