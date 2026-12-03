import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { Observable } from 'rxjs';
import { IInsuranceRate } from '@feature/components/exploitation/tarifa-horaria/insurance-rate/interface/insurance-rate.interface';

export type FindOneResourceTypeInsuranceRate = (
  input: IPaginateDTO,
) => Observable<IInsuranceRate | undefined>;