import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { Observable } from 'rxjs';
import { ISalaryGroup } from '@feature/components/exploitation/tarifa-horaria/salary-group/interface/salary-group.interface';

export type FindOneResourceTypeSalaryGroup = (
  input: IPaginateDTO,
) => Observable<ISalaryGroup | undefined>;