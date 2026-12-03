import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { Observable } from 'rxjs';
import { ISalaryScale } from '@feature/components/exploitation/tarifa-horaria/salary-scale/interface/salary-scale.interface';

export type FindOneResourceTypeSalaryScale = (
  input: IPaginateDTO,
) => Observable<ISalaryScale | undefined>;